import { expect, test } from "@playwright/test";
import {
  buildCheckoutMessage,
  buyNowHref,
  buyNowItem,
  checkCheckout,
  checkoutOrderUrl,
  confirmChoicesFor,
  emptyCheckout,
  fashionChoicesFor,
  formatGpsAddress,
  hasErrors,
  optionsByProduct,
  orderHasSizes,
  shortOptionText,
  storeBuyNowHref,
  type CheckoutValues,
} from "@/lib/checkout";
import { cartShops, findStorefront, findStorefrontProduct } from "@/lib/storefront";
import type { CartShop, VendorProduct } from "@/lib/types";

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

function sampleShop(storeSlug: string): CartShop {
  const shop = cartShops().find(({ slug }) => slug === storeSlug);
  if (shop === undefined) {
    throw new Error(`No sample shop ${storeSlug}`);
  }
  return shop;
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
  const orders = [{ shop: sampleShop("hoodhub"), items: [item!] }];
  const values = { ...complete, gpsAddress: "ga1234567", landmark: " White gate. " };

  expect(buildCheckoutMessage(orders, values)).toBe(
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
  const pickupMessage = buildCheckoutMessage(orders, { ...values, deliveryMethod: "pickup" });
  expect(pickupMessage).toContain("Self pickup");
  expect(pickupMessage).not.toContain("Spintex");
});

test("notes and a reference are in the message when there are any", () => {
  const item = buyNowItem(sneakers, "White/Burgundy / 42", 1);
  const orders = [{ shop: sampleShop("hoodhub"), items: [item!] }];

  const withBoth = buildCheckoutMessage(orders, { ...complete, notes: " It's a gift. " }, "DW-ABC234");
  expect(withBoth).toContain("Notes: It's a gift.");
  expect(withBoth).toContain("Order reference: DW-ABC234");

  const withNeither = buildCheckoutMessage(orders, { ...complete, notes: "  " });
  expect(withNeither).not.toMatch(/notes|reference/i);
});

test("what to do if an item runs out is in the message only when it was asked", () => {
  const orders = [
    { shop: sampleShop("hoodhub"), items: [buyNowItem(sneakers, "White/Burgundy / 42", 1)!] },
  ];
  expect(buildCheckoutMessage(orders, complete)).not.toContain("runs out");

  const swap = buildCheckoutMessage(orders, { ...complete, ifRunsOut: "swap", notes: "Call first" });
  expect(swap).toContain(
    "If an item runs out: please swap it for something similar.\nNotes: Call first",
  );
});

test("the shop is asked to confirm only what was ticked", () => {
  const orders = [
    { shop: sampleShop("hoodhub"), items: [buyNowItem(sneakers, "White/Burgundy / 42", 1)!] },
  ];
  expect(buildCheckoutMessage(orders, complete)).not.toContain("also confirm");

  const asked: CheckoutValues = { ...complete, toConfirm: ["warranty", "fitsDevice"], device: " iPhone 13 " };
  expect(buildCheckoutMessage(orders, asked)).toContain(
    "Please also confirm:\n• Warranty and returns\n• It works with my device: iPhone 13\n",
  );
  expect(buildCheckoutMessage(orders, { ...asked, device: "" })).toContain("• It works with my device\n");

  // Only electronics come with questions about warranties and devices.
  expect(confirmChoicesFor(true)).toContain("fitsDevice");
  expect(confirmChoicesFor(false)).toEqual(["returns", "included"]);
});

test("a fashion store is asked about sizes only when something comes in sizes", () => {
  const shop = sampleShop("amasfashion");
  const dress = sampleProduct("amasfashion", "ankara-dress");
  const earrings = sampleProduct("amasfashion", "adinkra-earrings");
  const options = optionsByProduct("amasfashion", [dress, earrings]);
  const dressOrder = { shop, items: [buyNowItem(dress, "M", 1)!] };

  expect(orderHasSizes(dressOrder, options)).toBe(true);
  expect(orderHasSizes({ shop, items: [buyNowItem(earrings, "", 1)!] }, options)).toBe(false);
  expect(fashionChoicesFor(true)).toContain("mySize");
  expect(fashionChoicesFor(false)).toEqual(["photos", "exchanges"]);

  // The usual size is sent only with its question.
  const asked: CheckoutValues = { ...complete, toConfirm: ["mySize", "photos"], usualSize: " UK 12 " };
  expect(buildCheckoutMessage([dressOrder], asked)).toContain(
    "Before I pay, please help me with:\n" +
      "• Which size suits me best: I usually wear UK 12\n• More photos of the items\n",
  );
  expect(buildCheckoutMessage([dressOrder], { ...asked, toConfirm: [] })).not.toContain("UK 12");
});

test("a gift needs the other person's name, and only a gift says who it is for", () => {
  const basket = buyNowItem(sampleProduct("bolgaweavers", "woven-basket"), "", 1)!;
  const orders = [{ shop: sampleShop("bolgaweavers"), items: [basket] }];
  const gift: CheckoutValues = {
    ...complete,
    isGift: true,
    giftFor: " Adwoa ",
    giftPhone: "024 123 4567",
    giftMessage: "Happy new home!",
    hidePrice: true,
  };

  expect(hasErrors(checkCheckout(gift))).toBe(false);
  expect(checkCheckout({ ...gift, giftFor: " " }).giftFor).toBeDefined();
  expect(checkCheckout({ ...gift, giftPhone: "024 12" }).giftPhone).toBeDefined();
  expect(checkCheckout({ ...gift, giftPhone: "" }).giftPhone).toBeUndefined();

  expect(buildCheckoutMessage(orders, gift)).toContain(
    "This is a gift for Adwoa.\nTheir phone: 024 123 4567\nGift message: Happy new home!\n" +
      "Please leave the price out of the parcel.\n\nDoorstep delivery to:",
  );

  // Answers left over from a gift are neither checked nor sent.
  const notAGift: CheckoutValues = { ...gift, isGift: false, giftPhone: "024 12" };
  expect(hasErrors(checkCheckout(notAGift))).toBe(false);
  expect(buildCheckoutMessage(orders, notAGift)).toBe(buildCheckoutMessage(orders, complete));
});

test("an order from several shops is one message, with one total", () => {
  const dress = buyNowItem(sampleProduct("amasfashion", "ankara-dress"), "M", 1);
  const pair = buyNowItem(sneakers, "White/Burgundy / 42", 2);
  const orders = [
    { shop: sampleShop("amasfashion"), items: [dress!] },
    { shop: sampleShop("hoodhub"), items: [pair!] },
  ];

  const message = buildCheckoutMessage(orders, complete);
  expect(message).toContain(
    [
      "Hello Dwadie! I'd like to order these items:",
      "",
      "From Ama's Fashion",
      "• 1 x Ankara Dress (M): GH₵248.00",
      "",
      "From Hood Hub",
      "• 2 x Classic Leather Sneakers (White/Burgundy / 42): GH₵640.00",
      "",
      "Items total: GH₵888.00",
      "",
      "Name: Kwame Mensah",
    ].join("\n"),
  );
  expect(buildCheckoutMessage(orders, { ...complete, deliveryMethod: "pickup" })).toContain(
    "I will collect the items from each shop.",
  );
});

test("an order from one shop goes to that shop, if it has a number", () => {
  const item = buyNowItem(sneakers, "White/Burgundy / 42", 1);
  const shop = { ...sampleShop("hoodhub"), whatsAppNumber: "024 555 0000" };
  expect(checkoutOrderUrl([{ shop, items: [item!] }], complete)).toContain("https://wa.me/233245550000?text=");

  const shopWithoutNumber = { ...shop, whatsAppNumber: "" };
  expect(checkoutOrderUrl([{ shop: shopWithoutNumber, items: [item!] }], complete)).toBeUndefined();
});

test("a Buy now address leads back to the same item, at the shop's price", () => {
  const item = buyNowItem(sneakers, "Black/White / 43", 3);
  expect(item).toMatchObject({ unitPrice: 320, quantity: 3 });

  const address = new URL(buyNowHref("hoodhub", item!), "https://example.com");
  expect(address.pathname).toBe("/checkout/hoodhub");
  expect(storeBuyNowHref({ slug: "hoodhub" }, item!)).toBe(`/hoodhub/checkout${address.search}`);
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
  // From the short list of option names the checkout page is given.
  const options = optionsByProduct("hoodhub", [sneakers]);
  expect(shortOptionText(options["hoodhub/classic-low-sneakers"], "Black/White / 43")).toBe("Black/White • EU\u00a043");
  // A product that has left the store since it was added.
  expect(shortOptionText(undefined, "M")).toBe("M");
  expect(shortOptionText(undefined, "")).toBe("");
});
