// The marketplace's checkout, /checkout (17.26, 17.28): what the shopper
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
import { checkoutPageHref, sharedOrderWhatsAppNumber } from "@/lib/marketplace";
import { storeCheckoutHref } from "@/lib/store-website";
import { productPhotos, productPrice } from "@/lib/storefront";
import {
  buildWhatsAppUrl,
  composeOrderMessage,
  storeOrderGreeting,
  type ItemGroup,
} from "@/lib/whatsapp";
import type { CartItem, ShopOrder, VendorProduct } from "@/lib/types";

// ── Addresses ────────────────────────────────────────────────

/** The chosen product, option and quantity as an address's last part. The
    price is never in it: the page looks it up. */
function buyNowChoices(item: CartItem): string {
  const choices = new URLSearchParams({ product: item.productSlug });
  if (item.variantName !== "") {
    choices.set("option", item.variantName);
  }
  choices.set("quantity", String(item.quantity));
  return choices.toString();
}

/** "Buy now": a checkout with one product only. The cart stays as it is. */
export function buyNowHref(storeSlug: string, item: CartItem): string {
  return `${checkoutPageHref}/${storeSlug}?${buyNowChoices(item)}`;
}

/** "Buy now" in the store's own checkout (17.35). */
export function storeBuyNowHref(store: { slug: string }, item: CartItem): string {
  return `${storeCheckoutHref(store)}?${buyNowChoices(item)}`;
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

// ── The order ────────────────────────────────────────────────

/** What a product's options are called, e.g. "Colour" and "EU Shoe Size". */
export type ProductOptions = { optionGroups: { name: string }[] };

/** The options of many products, found by shop and product:
    "hoodhub/classic-low-sneakers". */
export type OptionsByProduct = Record<string, ProductOptions>;

export function productKey(storeSlug: string, productSlug: string): string {
  return `${storeSlug}/${productSlug}`;
}

/** The option names the checkout needs, without the rest of each product.
    Products with no options are left out. */
export function optionsByProduct(storeSlug: string, products: VendorProduct[]): OptionsByProduct {
  const options: OptionsByProduct = {};
  for (const { slug, optionGroups } of products) {
    if (optionGroups.length > 0) {
      options[productKey(storeSlug, slug)] = {
        optionGroups: optionGroups.map(({ name }) => ({ name })),
      };
    }
  }
  return options;
}

/** The chosen option in few words: "White/Burgundy • EU 42", "Size M". The
    space in "EU 42" keeps the two on one line. */
export function shortOptionText(
  product: ProductOptions | undefined,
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

/** The same words for an item in the cart or on a receipt. */
export function itemOptionText(options: OptionsByProduct, storeSlug: string, item: CartItem): string {
  return shortOptionText(options[productKey(storeSlug, item.productSlug)], item.variantName);
}

// ── What the shopper fills in ────────────────────────────────

export type DeliveryMethod = "delivery" | "pickup";

/** What the shop does when something ordered has run out (17.41). */
export type RunsOutChoice = "ask" | "swap" | "leaveOut";

/** The same choices in the shopper's words, as they are picked. */
export const runsOutNames: Record<RunsOutChoice, string> = {
  ask: "Message me first",
  swap: "Swap for something similar",
  leaveOut: "Leave it out",
};

/** What a shopper can ask the shop before paying, in the words both read. Only
    Tech (17.46) and Boutique (17.54) offer these. */
export const confirmWords = {
  warranty: "Warranty and returns",
  inTheBox: "What comes in the box",
  fitsDevice: "It works with my device",
  returns: "How returns work",
  included: "What is included",
  mySize: "Which size suits me best",
  photos: "More photos of the items",
  exchanges: "How exchanges work",
};

export type ConfirmChoice = keyof typeof confirmWords;

/** The questions Tech offers: about warranties, boxes and devices only when
    something electronic is ordered. */
export function confirmChoicesFor(hasElectronics: boolean): ConfirmChoice[] {
  return hasElectronics ? ["warranty", "inTheBox", "fitsDevice"] : ["returns", "included"];
}

/** The questions Boutique offers: about sizes only when something ordered
    comes in sizes. */
export function fashionChoicesFor(hasSizes: boolean): ConfirmChoice[] {
  return hasSizes ? ["mySize", "photos", "exchanges"] : ["photos", "exchanges"];
}

/** Whether anything in the order comes in sizes, e.g. "Size" or "EU Shoe Size". */
export function orderHasSizes({ shop, items }: ShopOrder, options: OptionsByProduct): boolean {
  return items.some(({ productSlug }) =>
    options[productKey(shop.slug, productSlug)]?.optionGroups.some(({ name }) => /\bsize\b/i.test(name)),
  );
}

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
  /** Empty where the checkout doesn't ask: only Fresh does. */
  ifRunsOut: RunsOutChoice | "";
  /** Empty where the checkout doesn't ask: only Tech and Boutique do. */
  toConfirm: ConfirmChoice[];
  /** The shopper's own device, for "It works with my device". */
  device: string;
  /** The size the shopper usually wears, for "Which size suits me best". */
  usualSize: string;
  /** Anything else for the store. Only some checkouts ask. */
  notes: string;
  // A gift for someone else. Only Artisan asks (17.55). The other gift answers
  // are not checked or sent unless isGift is true.
  isGift: boolean;
  giftFor: string;
  giftPhone: string;
  giftMessage: string;
  /** Asks the shop to leave the price out of the parcel. */
  hidePrice: boolean;
};

/** The longest gift message, so it fits a small card. */
export const longestGiftMessage = 200;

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
  ifRunsOut: "",
  toConfirm: [],
  device: "",
  usualSize: "",
  notes: "",
  isGift: false,
  giftFor: "",
  giftPhone: "",
  giftMessage: "",
  hidePrice: false,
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

/** The other person's number. Any country's, so only its length is checked. */
function checkGiftPhone(phone: string): string | undefined {
  const digitCount = phone.replace(/\D/g, "").length;
  if (phone.trim() === "" || (digitCount >= 9 && digitCount <= 15)) {
    return undefined;
  }
  return "Enter the full phone number, or leave this empty.";
}

function checkGift({ isGift, giftFor, giftPhone }: CheckoutValues): CheckoutErrors {
  if (!isGift) {
    return {};
  }
  return {
    giftFor: checkFilledIn(giftFor, "Enter the name of the person it is for."),
    giftPhone: checkGiftPhone(giftPhone),
  };
}

export function checkCheckout(values: CheckoutValues): CheckoutErrors {
  const contactErrors: CheckoutErrors = {
    ...checkGift(values),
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
function deliveryLines(values: CheckoutValues, hasSeveralShops: boolean): string[] {
  if (values.deliveryMethod === "pickup") {
    return [
      hasSeveralShops
        ? "Self pickup: I will collect the items from each shop."
        : "Self pickup: I will collect it from you.",
    ];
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

/** The shopper's choice for a product that has run out, as the shop reads it. */
const runsOutWords: Record<RunsOutChoice, string> = {
  ask: "please message me first",
  swap: "please swap it for something similar",
  leaveOut: "please leave it out",
};

/** What the shopper asks before paying, with what they typed beside it. */
export function questionsAsked({ toConfirm, device, usualSize }: CheckoutValues): string[] {
  return toConfirm.map((choice) => {
    if (choice === "fitsDevice" && device.trim() !== "") {
      return `${confirmWords.fitsDevice}: ${device.trim()}`;
    }
    if (choice === "mySize" && usualSize.trim() !== "") {
      return `${confirmWords.mySize}: I usually wear ${usualSize.trim()}`;
    }
    return confirmWords[choice];
  });
}

/** The same questions as lines of the message. */
function confirmLines(values: CheckoutValues): string[] {
  const { toConfirm } = values;
  if (toConfirm.length === 0) {
    return [];
  }
  const questions = questionsAsked(values).map((question) => `• ${question}`);

  // Boutique's are things to help with, not to confirm.
  const isFashion = toConfirm.some((choice) => fashionChoicesFor(true).includes(choice));
  const opening = isFashion ? "Before I pay, please help me with:" : "Please also confirm:";
  return [opening, ...questions];
}

/** Who a gift is for and what to do with it, as lines of the message. They are
    requests: each shop decides how it wraps and what it writes. */
function giftLines(values: CheckoutValues): string[] {
  if (!values.isGift) {
    return [];
  }

  const lines = [`This is a gift for ${values.giftFor.trim()}.`];
  if (values.giftPhone.trim() !== "") {
    lines.push(`Their phone: ${values.giftPhone.trim()}`);
  }
  if (values.giftMessage.trim() !== "") {
    lines.push(`Gift message: ${values.giftMessage.trim()}`);
  }
  if (values.hidePrice) {
    lines.push("Please leave the price out of the parcel.");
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
      can pay.

    An order from several shops is one message too. It greets Dwadie, and
    lists the items under each shop's name. */
export function buildCheckoutMessage(
  orders: ShopOrder[],
  values: CheckoutValues,
  reference?: string,
): string {
  const onlyOrder = orders.length === 1 ? orders[0] : undefined;
  const hasSeveralShops = onlyOrder === undefined;

  let greeting = "Hello Dwadie! I'd like to order these items:";
  let itemGroups: ItemGroup[] = orders.map(({ shop, items }) => ({ heading: `From ${shop.name}`, items }));
  if (onlyOrder !== undefined) {
    greeting = storeOrderGreeting(onlyOrder.shop.name);
    itemGroups = [{ items: onlyOrder.items }];
  }

  const contactLines = [
    `Name: ${values.fullName.trim()}`,
    `WhatsApp: ${formatWhatsAppNumber(values.dialCode, values.whatsAppNumber)}`,
  ];

  const extraLines: string[] = [];
  if (values.ifRunsOut !== "") {
    extraLines.push(`If an item runs out: ${runsOutWords[values.ifRunsOut]}.`);
  }
  if (values.notes.trim() !== "") {
    extraLines.push(`Notes: ${values.notes.trim()}`);
  }
  if (reference !== undefined) {
    extraLines.push(`Order reference: ${reference}`);
  }

  let closing = "Please confirm the items are available, the delivery fee, and how I can pay.";
  if (values.deliveryMethod === "pickup") {
    closing =
      "Please confirm the items are available, how I can pay, and where and when to collect them.";
  }

  return composeOrderMessage({
    greeting,
    itemGroups,
    totalLabel: "Items total",
    details: [
      contactLines,
      giftLines(values),
      deliveryLines(values, hasSeveralShops),
      confirmLines(values),
      extraLines,
    ],
    closing,
  });
}

/** Where an order goes: to its shop, or to Dwadie when it is from several. */
function orderPhoneNumber(orders: ShopOrder[]): string {
  const onlyShop = orders.length === 1 ? orders[0]?.shop : undefined;
  return onlyShop?.whatsAppNumber ?? sharedOrderWhatsAppNumber;
}

/** The one place a checkout is sent from: a WhatsApp link with the whole
    order written out. Undefined when the shop has no usable number.

    One shop gets its order itself. An order from several shops goes to
    Dwadie as one message. The backend will replace this: it will take
    `orders` and `values` together and send each shop its own part. */
export function checkoutOrderUrl(
  orders: ShopOrder[],
  values: CheckoutValues,
  reference?: string,
): string | undefined {
  return buildWhatsAppUrl(orderPhoneNumber(orders), buildCheckoutMessage(orders, values, reference));
}

/** The chat about an order that was already sent (18.4). It names the order and
    doesn't write it out again, so nobody orders twice by mistake. */
export function orderChatUrl(orders: ShopOrder[], reference: string): string | undefined {
  const name = orders.length === 1 ? orders[0]?.shop.name : "Dwadie";
  return buildWhatsAppUrl(orderPhoneNumber(orders), `Hello ${name}! This is about my order ${reference}.`);
}
