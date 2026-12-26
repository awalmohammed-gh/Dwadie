import { expect, test } from "@playwright/test";
import {
  buildCheckoutMessage,
  buyNowHref,
  buyNowItem,
  checkCheckout,
  emptyCheckout,
  formatGpsAddress,
  hasErrors,
  shortOptionText,
  type CheckoutValues,
} from "@/lib/checkout";
import { findStorefront, findStorefrontProduct } from "@/lib/storefront";
import type { VendorProduct } from "@/lib/types";

// The marketplace's checkout (lib/checkout.ts): its checks, its "Buy now"
// addresses and the message it writes.

const complete: CheckoutValues = {
  ...emptyCheckout,
  fullName: " Kwame Mensah ",
  whatsAppNumber: "054 123 4567",
  region: "Greater Accra",
  city: "Accra",
  streetAddress: "Spintex",
};

function sampleProduct(storeSlug: string, productSlug: string): VendorProduct {
  const store = findStorefront(storeSlug);
  const product = store && findStorefrontProduct(store, productSlug);
  if (product === undefined) {
    throw new Error(`No sample product ${productSlug}`);
  }
  return product;
}

const sneakers = sampleProduct("hoodhub", "classic-low-sneakers");

test("delivery needs an address and pickup doesn't", () => {
  expect(Object.keys(checkCheckout(emptyCheckout)).filter((field) => field !== "gpsAddress")).toEqual([
    "fullName",
    "whatsAppNumber",
    "region",
    "city",
    "streetAddress",
  ]);
  expect(hasErrors(checkCheckout(complete))).toBe(false);

  const pickup: CheckoutValues = {
    ...emptyCheckout,
    deliveryMethod: "pickup",
    fullName: "Kwame",
    whatsAppNumber: "541234567",
    // Left over from before pickup was chosen: not checked any more.
    gpsAddress: "nonsense",
  };
  expect(hasErrors(checkCheckout(pickup))).toBe(false);
});

test("a GhanaPost GPS address is optional, and tidied", () => {
  expect(formatGpsAddress("ga 123 4567")).toBe("GA-123-4567");
  expect(formatGpsAddress("AK-0395028")).toBe("AK-039-5028");
  expect(formatGpsAddress("Spintex")).toBeUndefined();
  expect(checkCheckout({ ...complete, gpsAddress: "Spintex" }).gpsAddress).toContain("GA-123-4567");
  expect(checkCheckout({ ...complete, gpsAddress: " " }).gpsAddress).toBeUndefined();
});

test("the message says what, who and where", () => {
  const item = buyNowItem(sneakers, "White/Burgundy / 42", 2);
  const items = item === undefined ? [] : [item];
  const values = { ...complete, gpsAddress: "ga1234567", landmark: " White gate. " };

  expect(buildCheckoutMessage("Hood Hub", items, values)).toBe(
    [
      "Hello Hood Hub! I'd like to order from your store on Dwadie:",
      "",
      "• 2 x Classic Leather Sneakers (White/Burgundy / 42): GH₵640.00",
      "",
      "Items total: GH₵640.00",
      "",
      "Name: Kwame Mensah",
      "WhatsApp: +233 54 123 4567",
      "",
      "Doorstep delivery to:",
      "Spintex, Accra, Greater Accra",
      "GhanaPost GPS: GA-123-4567",
      "Directions: White gate.",
      "",
      "Please confirm the items are available, the delivery fee, and how I can pay.",
    ].join("\n"),
  );

  // An address typed before choosing pickup is not sent.
  const pickupMessage = buildCheckoutMessage("Hood Hub", items, { ...values, deliveryMethod: "pickup" });
  expect(pickupMessage).toContain("Self pickup");
  expect(pickupMessage).not.toContain("Spintex");
});

test("a Buy now address leads back to the same item, at the shop's price", () => {
  const item = buyNowItem(sneakers, "Black/White / 43", 3);
  expect(item).toMatchObject({ unitPrice: 320, quantity: 3 });

  const address = new URL(buyNowHref("hoodhub", item!), "https://example.com");
  expect(address.pathname).toBe("/checkout/hoodhub");
  expect(Object.fromEntries(address.searchParams)).toEqual({
    product: "classic-low-sneakers",
    option: "Black/White / 43",
    quantity: "3",
  });
});

test("a Buy now address changed by hand can't order what isn't sold", () => {
  const dress = sampleProduct("amasfashion", "ankara-dress");
  expect(buyNowItem(dress, "XL", 1)).toBeUndefined();
  expect(buyNowItem(dress, "", 1)).toBeUndefined();
  expect(buyNowItem({ ...dress, availability: "out_of_stock" }, "M", 1)).toBeUndefined();
  expect(buyNowItem(dress, "M", 5000)?.quantity).toBe(10);
  expect(buyNowItem(dress, "M", Number("many"))?.quantity).toBe(1);
});

test("options in few words", () => {
  expect(shortOptionText(sneakers, "White/Burgundy / 42")).toBe("White/Burgundy • EU\u00a042");
  expect(shortOptionText(sampleProduct("amasfashion", "ankara-dress"), "M")).toBe("Size\u00a0M");
  // A product that has left the store since it was added.
  expect(shortOptionText(undefined, "M")).toBe("M");
  expect(shortOptionText(undefined, "")).toBe("");
});
