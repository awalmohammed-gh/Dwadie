// The cart's rules (Phase 11): what an item is called, what it costs, and
// every change a shopper can make to a cart (11.2, 11.3).
//
// Plain functions with no React and no browser features, so each rule can
// be read and checked on its own. They never change the carts they are
// given: each returns new carts, which is what React needs to notice a
// change. lib/cart-store.ts keeps the current carts and runs these.

import type { BusinessCart, CartItem, CartLine, CartsByStore, ShopOrder } from "@/lib/types";

// ── Items ────────────────────────────────────────────────────

/** The most of one product and option a shopper can add (SV16, CT5). */
export const largestQuantity = 10;

/** No carts at all: the starting point, and what the server always sees. */
export const noCarts: CartsByStore = {};

/** The items of a store with no cart. One shared empty list, so a page
    showing an empty cart doesn't see a "new" list on every look. */
const noItems: CartItem[] = [];

/** An item's id: the product and its option, so each size is its own
    item, e.g. "ankara-dress:M", or "adinkra-earrings:" with no option. */
export function cartItemId(productSlug: string, variantName: string): string {
  return `${productSlug}:${variantName}`;
}

/** An item's name in a message or a list: "Ankara Dress (M)", or just the
    product's name when it has no options. */
export function itemName(item: CartItem): string {
  if (item.variantName === "") {
    return item.productName;
  }
  return `${item.productName} (${item.variantName})`;
}

/** What one item costs: the price of one times the quantity. */
export function itemTotal(item: CartItem): number {
  return item.unitPrice * item.quantity;
}

/** Keeps a quantity a whole number from 1 to the largest quantity (CT5).
    Anything that isn't a number becomes 1. */
export function keepQuantityInRange(quantity: number): number {
  if (!Number.isFinite(quantity)) {
    return 1;
  }
  const wholeNumber = Math.round(quantity);
  if (wholeNumber < 1) {
    return 1;
  }
  if (wholeNumber > largestQuantity) {
    return largestQuantity;
  }
  return wholeNumber;
}

// ── Reading a cart ───────────────────────────────────────────

/** One store's items, or an empty list when it has no cart. */
export function itemsForStore(carts: CartsByStore, storeSlug: string): CartItem[] {
  const cart = carts[storeSlug];
  if (cart === undefined) {
    return noItems;
  }
  return cart.items;
}

/** Every shop's items as one list, each with the shop it comes from. */
export function orderLines(orders: ShopOrder[]): CartLine[] {
  return orders.flatMap(({ shop, items }) => items.map((item) => ({ shop, item })));
}

/** How many things are in a list of items, counting quantities: 2 dresses
    and 1 top is 3. */
export function countItems(items: CartItem[]): number {
  let count = 0;
  for (const item of items) {
    count += item.quantity;
  }
  return count;
}

/** What a list of items costs altogether. */
export function cartSubtotal(items: CartItem[]): number {
  let subtotal = 0;
  for (const item of items) {
    subtotal += itemTotal(item);
  }
  return subtotal;
}

// ── Changing a cart (11.2) ───────────────────────────────────

/** Every change a shopper can make. Each names the store whose cart it
    changes, so a change can never reach another store's cart (CA1).

      add          put an item in, or add to it when it is already there
      setQuantity  set one item's quantity (the minus and plus buttons)
      remove       take one item out
      clear        empty the store's cart                                  */
export type CartAction =
  | { type: "add"; storeSlug: string; item: CartItem }
  | { type: "setQuantity"; storeSlug: string; itemId: string; quantity: number }
  | { type: "remove"; storeSlug: string; itemId: string }
  | { type: "clear"; storeSlug: string };

/** New carts with one store's items replaced. A store left with no items
    loses its cart altogether (CT3). Every other store's cart is copied
    across untouched. */
function withStoreItems(
  carts: CartsByStore,
  storeSlug: string,
  items: CartItem[],
): CartsByStore {
  const nextCarts: CartsByStore = { ...carts };
  if (items.length === 0) {
    delete nextCarts[storeSlug];
    return nextCarts;
  }
  const storeCart: BusinessCart = { storeSlug, items };
  nextCarts[storeSlug] = storeCart;
  return nextCarts;
}

/** Adding to a cart (11.3).

    Looks only at this store's items. When the same product and option is
    already there (same id), its quantity goes up by the new quantity, and
    it keeps its place in the list. Otherwise the item goes at the end.
    Either way the quantity stays from 1 to 10, so adding 3 to 9 gives 10. */
export function addItem(
  carts: CartsByStore,
  storeSlug: string,
  newItem: CartItem,
): CartsByStore {
  const items = itemsForStore(carts, storeSlug);
  const alreadyInCart = items.some((item) => item.id === newItem.id);

  if (!alreadyInCart) {
    const addedItem: CartItem = {
      ...newItem,
      quantity: keepQuantityInRange(newItem.quantity),
    };
    return withStoreItems(carts, storeSlug, [...items, addedItem]);
  }

  const updatedItems = items.map((item) => {
    if (item.id !== newItem.id) {
      return item;
    }
    return {
      ...item,
      quantity: keepQuantityInRange(item.quantity + newItem.quantity),
    };
  });
  return withStoreItems(carts, storeSlug, updatedItems);
}

/** Sets one item's quantity, kept from 1 to 10. Taking an item out is
    "remove", not a quantity of 0. */
function setItemQuantity(
  carts: CartsByStore,
  storeSlug: string,
  itemId: string,
  quantity: number,
): CartsByStore {
  const items = itemsForStore(carts, storeSlug);
  const updatedItems = items.map((item) => {
    if (item.id !== itemId) {
      return item;
    }
    return { ...item, quantity: keepQuantityInRange(quantity) };
  });
  return withStoreItems(carts, storeSlug, updatedItems);
}

/** Takes one item out. The last item out removes the store's cart. */
function removeItem(
  carts: CartsByStore,
  storeSlug: string,
  itemId: string,
): CartsByStore {
  const items = itemsForStore(carts, storeSlug);
  const remainingItems = items.filter((item) => item.id !== itemId);
  return withStoreItems(carts, storeSlug, remainingItems);
}

/** Works out the carts after one change (11.2). The only way the carts
    change: lib/cart-store.ts sends every change through here. */
export function applyCartAction(
  carts: CartsByStore,
  action: CartAction,
): CartsByStore {
  if (action.type === "add") {
    return addItem(carts, action.storeSlug, action.item);
  }
  if (action.type === "setQuantity") {
    return setItemQuantity(carts, action.storeSlug, action.itemId, action.quantity);
  }
  if (action.type === "remove") {
    return removeItem(carts, action.storeSlug, action.itemId);
  }
  // The only one left is "clear": this store's cart is emptied.
  return withStoreItems(carts, action.storeSlug, noItems);
}
