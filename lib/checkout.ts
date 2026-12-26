// The marketplace's checkout, /checkout/hoodhub (17.26): what the shopper
// fills in, the checks on it, and the WhatsApp message it becomes.
//
// Plain functions with no React. Dwadie takes no payment and keeps none of
// these details: they only go into the message the shopper sends (CA5, CT6).

import { cartItemId, keepQuantityInRange } from "@/lib/cart";
import {
  checkCity,
  checkRegion,
  checkWhatsAppNumber,
  formatWhatsAppNumber,
  ghanaDialCode,
} from "@/lib/onboarding";
import { checkoutHref, productPhotos, productPrice } from "@/lib/storefront";
import { composeOrderMessage } from "@/lib/whatsapp";
import type { CartItem, VendorProduct } from "@/lib/types";

// ── Addresses ────────────────────────────────────────────────

/** "Buy now": the shop's checkout with one product only. The bag stays as
    it is. The price is never in the address: the page looks it up. */
export function buyNowHref(storeSlug: string, item: CartItem): string {
  const choices = new URLSearchParams({ product: item.productSlug });
  if (item.variantName !== "") {
    choices.set("option", item.variantName);
  }
  choices.set("quantity", String(item.quantity));
  return `${checkoutHref(storeSlug)}?${choices}`;
}

/** The product a "Buy now" address asks for, at today's price. Undefined
    when it can't be bought: out of stock, or no such option. */
export function buyNowItem(
  product: VendorProduct,
  optionName: string,
  quantity: number,
): CartItem | undefined {
  const variant = product.variants.find(({ name }) => name === optionName);
  const needsOption = product.optionGroups.length > 0;

  if (product.availability === "out_of_stock") {
    return undefined;
  }
  if (needsOption && !variant?.available) {
    return undefined;
  }

  const variantName = needsOption ? optionName : "";
  return {
    id: cartItemId(product.slug, variantName),
    productSlug: product.slug,
    productName: product.name,
    variantName,
    unitPrice: productPrice(product, variant).current,
    quantity: keepQuantityInRange(quantity),
    imageSrc: productPhotos(product)[0],
  };
}

/** The chosen option in few words: "White/Burgundy • EU 42", "Size M". The
    space in "EU 42" keeps the two on one line. */
export function shortOptionText(
  product: VendorProduct | undefined,
  variantName: string,
): string {
  // The option's name is its values in group order, joined with " / ".
  const values = variantName.split(" / ");
  const words = values.map((value, index) => {
    const groupName = product?.optionGroups[index]?.name ?? "";
    const sizeSystem = groupName.match(/^(EU|UK|US)\b/)?.[0];
    if (sizeSystem !== undefined) {
      return `${sizeSystem}\u00a0${value}`;
    }
    if (groupName === "Size") {
      return `Size\u00a0${value}`;
    }
    return value;
  });
  return words.join(" • ");
}

// ── What the shopper fills in ────────────────────────────────

export type DeliveryMethod = "delivery" | "pickup";

export type CheckoutValues = {
  fullName: string;
  /** The country code, e.g. "+233". */
  dialCode: string;
  whatsAppNumber: string;
  deliveryMethod: DeliveryMethod;
  // The delivery address. Not asked for, checked or sent with "pickup".
  region: string;
  city: string;
  streetAddress: string;
  gpsAddress: string;
  landmark: string;
};

export const emptyCheckout: CheckoutValues = {
  fullName: "",
  dialCode: ghanaDialCode,
  whatsAppNumber: "",
  deliveryMethod: "delivery",
  region: "",
  city: "",
  streetAddress: "",
  gpsAddress: "",
  landmark: "",
};

// ── Checks ───────────────────────────────────────────────────

/** One message per box, in the order the boxes appear. undefined: fine. */
export type CheckoutErrors = Partial<Record<keyof CheckoutValues, string>>;

/** A GhanaPost GPS address: two characters for the district, then the
    area's 3 to 5 digits, then 4 more: GA-123-4567. */
const gpsAddressShape = /^([A-Z][A-Z0-9])(\d{3,5})(\d{4})$/;

/** "ga 123 4567" as "GA-123-4567". Undefined when it isn't one. */
export function formatGpsAddress(address: string): string | undefined {
  const characters = address.toUpperCase().replace(/[\s-]/g, "");
  const parts = characters.match(gpsAddressShape);
  if (parts === null) {
    return undefined;
  }
  return parts.slice(1).join("-");
}

function checkGpsAddress(address: string): string | undefined {
  if (address.trim() === "" || formatGpsAddress(address) !== undefined) {
    return undefined;
  }
  return "Use an address like GA-123-4567, or leave this empty.";
}

function checkFilledIn(value: string, message: string): string | undefined {
  return value.trim() === "" ? message : undefined;
}

export function checkCheckout(values: CheckoutValues): CheckoutErrors {
  const contactErrors: CheckoutErrors = {
    fullName: checkFilledIn(values.fullName, "Enter your full name."),
    whatsAppNumber: checkWhatsAppNumber(values.dialCode, values.whatsAppNumber),
  };
  if (values.deliveryMethod === "pickup") {
    return contactErrors;
  }
  return {
    ...contactErrors,
    region: checkRegion(values.region),
    city: checkCity(values.city),
    streetAddress: checkFilledIn(values.streetAddress, "Enter your area or street address."),
    gpsAddress: checkGpsAddress(values.gpsAddress),
  };
}

export function hasErrors(errors: CheckoutErrors): boolean {
  return Object.values(errors).some((message) => message !== undefined);
}

// ── The WhatsApp message ─────────────────────────────────────

/** Where the order goes, as lines of the message. */
function deliveryLines(values: CheckoutValues): string[] {
  if (values.deliveryMethod === "pickup") {
    return ["Self pickup: I will collect it from you."];
  }

  const address = [values.streetAddress, values.city, values.region].map((part) => part.trim());
  const lines = ["Doorstep delivery to:", address.join(", ")];

  const gpsAddress = formatGpsAddress(values.gpsAddress);
  if (gpsAddress !== undefined) {
    lines.push(`GhanaPost GPS: ${gpsAddress}`);
  }
  if (values.landmark.trim() !== "") {
    lines.push(`Directions: ${values.landmark.trim()}`);
  }
  return lines;
}

/** The whole order, for a filled-in checkout:

      Hello Hood Hub! I'd like to order from your store on Dwadie:

      • 1 x Classic Leather Sneakers (White/Burgundy / 42): GH₵320.00

      Items total: GH₵320.00

      Name: Kwame Mensah
      WhatsApp: +233 54 123 4567

      Doorstep delivery to:
      Spintex, Accra, Greater Accra
      GhanaPost GPS: GA-123-4567

      Please confirm the items are available, the delivery fee, and how I
      can pay. */
export function buildCheckoutMessage(
  storeName: string,
  items: CartItem[],
  values: CheckoutValues,
): string {
  const contactLines = [
    `Name: ${values.fullName.trim()}`,
    `WhatsApp: ${formatWhatsAppNumber(values.dialCode, values.whatsAppNumber)}`,
  ];

  let closing = "Please confirm the items are available, the delivery fee, and how I can pay.";
  if (values.deliveryMethod === "pickup") {
    closing =
      "Please confirm the items are available, how I can pay, and where and when to collect them.";
  }

  return composeOrderMessage({
    storeName,
    items,
    totalLabel: "Items total",
    details: [contactLines, deliveryLines(values)],
    closing,
  });
}
