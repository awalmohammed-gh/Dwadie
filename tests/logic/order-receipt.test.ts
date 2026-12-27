import { expect, test } from "@playwright/test";
import { cartItemId, itemsForStore } from "@/lib/cart";
import { dispatchCartAction, readCarts, takeOutOrdered } from "@/lib/cart-store";
import { emptyCheckout, orderChatUrl, type CheckoutValues } from "@/lib/checkout";
import { orderSteps, receiptDetails, vendorsName } from "@/lib/order-receipt";
import type { OrderRequest } from "@/lib/order-request-store";
import { cartShop, findStorefront } from "@/lib/storefront";
import type { CartItem, ShopOrder } from "@/lib/types";
import { fakeStorage } from "./fake-storage";

// The page after checkout (18.4): what happens next, the receipt's details
// (lib/order-receipt.ts) and what leaves the cart (lib/cart-store.ts).

function item(productSlug: string, quantity: number): CartItem {
  return {
    id: cartItemId(productSlug, ""),
    productSlug,
    productName: productSlug,
    variantName: "",
    unitPrice: 10,
    quantity,
  };
}

function shopOrder(storeSlug: string, items: CartItem[] = []): ShopOrder {
  const store = findStorefront(storeSlug);
  if (store === undefined) {
    throw new Error(`No sample store ${storeSlug}`);
  }
  return { shop: cartShop(store), items };
}

const delivery: CheckoutValues = {
  ...emptyCheckout,
  fullName: " Kwame Mensah ",
  whatsAppNumber: "054 123 4567",
  region: "Greater Accra",
  city: "Accra",
  streetAddress: "Spintex",
};

function request(changes: Partial<OrderRequest> = {}): OrderRequest {
  return {
    reference: "DW-7K3MQ9",
    writtenAt: "2026-12-27T12:00:00Z",
    orders: [shopOrder("amasfashion")],
    productOptions: {},
    customer: delivery,
    isFromBag: true,
    ...changes,
  };
}

test("the shopper's own step comes first, and then the shop's", () => {
  const states = (order: OrderRequest) => orderSteps(order).map(({ state }) => state);
  expect(states(request())).toEqual(["now", "later", "later"]);
  // Nothing ever says the shop has confirmed: the website can't know.
  expect(states(request({ sentAt: "2026-12-27T12:05:00Z" }))).toEqual(["done", "now", "later"]);
});

test("the steps' words fit the number of shops, and delivery or pickup", () => {
  const twoShops = [shopOrder("amasfashion"), shopOrder("kojosgadgets")];
  const pickup: CheckoutValues = { ...delivery, deliveryMethod: "pickup" };
  const words = (order: OrderRequest) =>
    orderSteps(order)
      .map(({ title, text }) => `${title}. ${text}`)
      .join(" ");

  expect(vendorsName([shopOrder("amasfashion")])).toBe("Ama's Fashion");
  expect(vendorsName(twoShops)).toBe("2 vendors");
  expect(words(request())).toContain("It replies with the delivery fee");
  expect(words(request({ orders: twoShops, customer: pickup }))).toContain("You pay each vendor directly");
  expect(words(request({ customer: pickup }))).not.toMatch(/delivery/);
});

test("the receipt only has what was filled in", () => {
  expect(receiptDetails(request())).toEqual([
    { name: "Ordered by", lines: ["Kwame Mensah", "+233 54 123 4567"] },
    { name: "Delivery to", lines: ["Spintex, Accra, Greater Accra"] },
  ]);

  // Gift answers left behind after "For me" stay out of it.
  const changedMind: CheckoutValues = { ...delivery, isGift: false, giftFor: "Adwoa" };
  expect(JSON.stringify(receiptDetails(request({ customer: changedMind })))).not.toContain("Adwoa");
});

test("the receipt of a gift, collected from two shops, with a note", () => {
  const customer: CheckoutValues = {
    ...delivery,
    deliveryMethod: "pickup",
    isGift: true,
    giftFor: "Adwoa",
    giftMessage: "Happy new home!",
    hidePrice: true,
    notes: "Not too late",
  };
  const orders = [shopOrder("amasfashion"), shopOrder("kojosgadgets")];
  const details = receiptDetails(request({ customer, orders }));

  expect(details.map(({ name }) => name)).toEqual([
    "Ordered by",
    "A gift for",
    "Self pickup",
    "Your note",
  ]);
  expect(details[1]?.lines).toEqual([
    "Adwoa",
    "Your message: Happy new home!",
    "You asked to leave the price out of the parcel",
  ]);
  expect(details[2]?.lines).toHaveLength(2);
});

test("only what was ordered leaves the cart", () => {
  fakeStorage();
  const add = (storeSlug: string, added: CartItem) =>
    dispatchCartAction({ type: "add", storeSlug, item: added });
  add("amasfashion", item("ankara-dress", 2));
  add("amasfashion", item("kente-top", 1));
  add("kojosgadgets", item("wireless-earbuds", 1));

  // The cart changed after ordering: one more dress, and earrings.
  const orders = [
    shopOrder("amasfashion", [item("ankara-dress", 2), item("kente-top", 1)]),
    shopOrder("kojosgadgets", [item("wireless-earbuds", 1)]),
  ];
  add("amasfashion", item("ankara-dress", 1));
  add("amasfashion", item("adinkra-earrings", 1));
  takeOutOrdered(orders);

  const left = itemsForStore(readCarts(), "amasfashion");
  expect(left.map(({ productSlug, quantity }) => [productSlug, quantity])).toEqual([
    ["ankara-dress", 1],
    ["adinkra-earrings", 1],
  ]);
  expect(itemsForStore(readCarts(), "kojosgadgets")).toEqual([]);
});

test("the chat link names the shop and the order", () => {
  const words = (orders: ShopOrder[]) =>
    new URL(orderChatUrl(orders, "DW-7K3MQ9") ?? "").searchParams.get("text");
  expect(words([shopOrder("amasfashion")])).toBe("Hello Ama's Fashion! This is about my order DW-7K3MQ9.");
  expect(words([shopOrder("amasfashion"), shopOrder("kojosgadgets")])).toContain("Hello Dwadie!");
});
