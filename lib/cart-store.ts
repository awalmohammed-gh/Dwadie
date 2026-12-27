// Where the shopper's carts live while the site is open (11.2, 11.21).
//
// One copy of the carts for the whole browser tab, outside React, so every
// part of every store page sees the same carts: the navbar's count, the
// product page's Add to cart and the cart page. React components read it
// through useCart (components/cart/useCart.ts), which uses React's
// useSyncExternalStore for exactly this: a value kept outside React.
//
// How a change happens:
//   1. a part calls dispatchCartAction, e.g. { type: "add", ... }
//   2. applyCartAction (lib/cart.ts) works out the new carts
//   3. they are kept here and saved in the browser (lib/cart-storage.ts)
//   4. every part showing the carts is told, and shows the new carts
//
// Restoring saved carts without a mismatch (11.21): the page is built on
// the server, where there is no browser storage, so the server always
// shows no carts (readServerCarts). In the browser, React first shows the
// same thing the server built, then reads the saved carts and shows them.
// Reading storage while the page is first built in the browser would make
// it differ from the server's version, which React reports as an error.

import { applyCartAction, itemsForStore, noCarts, type CartAction } from "@/lib/cart";
import { cartStorageKey, readSavedCarts, saveCarts } from "@/lib/cart-storage";
import type { CartsByStore, ShopOrder } from "@/lib/types";

/** The carts in this tab. Undefined until first read from storage. */
let currentCarts: CartsByStore | undefined;

/** The parts showing the carts, told after every change. */
const listeners = new Set<() => void>();

/** The carts, read from storage the first time they are asked for. */
export function readCarts(): CartsByStore {
  if (currentCarts === undefined) {
    currentCarts = readSavedCarts();
  }
  return currentCarts;
}

/** What the server shows: no carts, because the shopper's saved carts are
    only in their browser. */
export function readServerCarts(): CartsByStore {
  return noCarts;
}

function tellListeners() {
  for (const listener of listeners) {
    listener();
  }
}

/** Another tab of the same site changed the carts: read them again, so
    both tabs show the same cart. */
function handleOtherTabChange(event: StorageEvent) {
  if (event.key !== cartStorageKey) {
    return;
  }
  currentCarts = readSavedCarts();
  tellListeners();
}

/** Starts telling a part about changes, and returns how to stop. The
    other tabs are listened to while at least one part is listening. */
export function subscribeToCarts(listener: () => void): () => void {
  listeners.add(listener);
  if (listeners.size === 1) {
    window.addEventListener("storage", handleOtherTabChange);
  }

  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      window.removeEventListener("storage", handleOtherTabChange);
    }
  };
}

/** Makes one change to the carts, saves them and tells every part. */
export function dispatchCartAction(action: CartAction): void {
  currentCarts = applyCartAction(readCarts(), action);
  saveCarts(currentCarts);
  tellListeners();
}

/** Takes what was ordered out of the carts (18.4). Anything the shopper added
    since then stays. */
export function takeOutOrdered(orders: ShopOrder[]): void {
  for (const { shop, items } of orders) {
    for (const { id, quantity } of items) {
      const inCart = itemsForStore(readCarts(), shop.slug).find((item) => item.id === id);
      const quantityLeft = (inCart?.quantity ?? 0) - quantity;
      if (quantityLeft > 0) {
        dispatchCartAction({
          type: "setQuantity",
          storeSlug: shop.slug,
          itemId: id,
          quantity: quantityLeft,
        });
      } else {
        dispatchCartAction({ type: "remove", storeSlug: shop.slug, itemId: id });
      }
    }
  }
}
