import { expect, test } from "@playwright/test";
import {
  applyCartAction,
  cartItemId,
  cartSubtotal,
  countItems,
  itemsForStore,
  keepQuantityInRange,
  noCarts,
} from "@/lib/cart";
import type { CartItem, CartsByStore } from "@/lib/types";

// The cart's rules (lib/cart.ts).

function dress(size: string, quantity = 1): CartItem {
  return {
    id: cartItemId("ankara-dress", size),
    productSlug: "ankara-dress",
    productName: "Ankara Dress",
    variantName: size,
    unitPrice: 248,
    quantity,
  };
}

function add(carts: CartsByStore, storeSlug: string, item: CartItem): CartsByStore {
  return applyCartAction(carts, { type: "add", storeSlug, item });
}

test("adding the same size again raises its quantity", () => {
  let carts = add(noCarts, "amasfashion", dress("M", 2));
  carts = add(carts, "amasfashion", dress("L"));
  carts = add(carts, "amasfashion", dress("M"));

  const items = itemsForStore(carts, "amasfashion");
  expect(items.map((item) => [item.variantName, item.quantity])).toEqual([
    ["M", 3],
    ["L", 1],
  ]);
  expect(countItems(items)).toBe(4);
  expect(cartSubtotal(items)).toBe(4 * 248);
});

test("no more than 10 of one size", () => {
  let carts = add(noCarts, "amasfashion", dress("M", 9));
  carts = add(carts, "amasfashion", dress("M", 3));
  expect(itemsForStore(carts, "amasfashion")[0]?.quantity).toBe(10);
});

test("quantities stay whole numbers from 1 to 10", () => {
  const kept = [-1, 0, 2.6, 11, Number.NaN, Number.POSITIVE_INFINITY].map(keepQuantityInRange);
  expect(kept).toEqual([1, 1, 3, 10, 1, 1]);
});

test("each shop has its own cart", () => {
  let carts = add(noCarts, "amasfashion", dress("M"));
  carts = add(carts, "bolgaweavers", dress("M"));
  carts = applyCartAction(carts, { type: "clear", storeSlug: "amasfashion" });

  expect(itemsForStore(carts, "amasfashion")).toEqual([]);
  expect(itemsForStore(carts, "bolgaweavers")).toHaveLength(1);
});

test("changing and removing touch only that item", () => {
  let carts = add(noCarts, "amasfashion", dress("M"));
  carts = add(carts, "amasfashion", dress("L"));
  carts = applyCartAction(carts, {
    type: "setQuantity",
    storeSlug: "amasfashion",
    itemId: dress("M").id,
    quantity: 5,
  });
  expect(itemsForStore(carts, "amasfashion").map((item) => item.quantity)).toEqual([5, 1]);

  carts = applyCartAction(carts, {
    type: "remove",
    storeSlug: "amasfashion",
    itemId: dress("M").id,
  });
  expect(itemsForStore(carts, "amasfashion")).toEqual([dress("L")]);
});

test("the last item out removes the shop's cart", () => {
  const carts = add(noCarts, "amasfashion", dress("M"));
  const emptied = applyCartAction(carts, {
    type: "remove",
    storeSlug: "amasfashion",
    itemId: dress("M").id,
  });
  expect(emptied).toEqual({});
  // The carts given are never changed, or React would miss the change.
  expect(itemsForStore(carts, "amasfashion")).toHaveLength(1);
});
