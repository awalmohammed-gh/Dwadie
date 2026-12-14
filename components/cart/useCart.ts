import { useSyncExternalStore } from "react";
import { countItems, cartSubtotal, itemsForStore } from "@/lib/cart";
import {
  dispatchCartAction,
  readCarts,
  readServerCarts,
  subscribeToCarts,
} from "@/lib/cart-store";
import type { CartItem } from "@/lib/types";

// One store's cart, for the store's Client Components (11.2).
//
// Each part asks for the store it belongs to, so it only ever sees and
// changes that store's cart (CA1). The carts themselves live in
// lib/cart-store.ts; this hook reads them with React's useSyncExternalStore
// and gives the part plain values and actions to call.
//
// A React hook, used by Client Components.

export type StoreCart = {
  /** This store's items, in the order they were first added. */
  items: CartItem[];
  /** All items, counting quantities: 2 dresses and 1 top is 3. */
  itemCount: number;
  /** What the items cost altogether, in cedis. */
  subtotal: number;
  /** Puts an item in, or adds to it when it is already there (11.3). */
  addItem: (item: CartItem) => void;
  /** Sets one item's quantity, kept from 1 to 10. */
  setQuantity: (itemId: string, quantity: number) => void;
  /** Takes one item out. */
  removeItem: (itemId: string) => void;
  /** Empties this store's cart. Other stores' carts stay. */
  clearCart: () => void;
};

export function useCart(storeSlug: string): StoreCart {
  const carts = useSyncExternalStore(subscribeToCarts, readCarts, readServerCarts);
  const items = itemsForStore(carts, storeSlug);

  return {
    items,
    itemCount: countItems(items),
    subtotal: cartSubtotal(items),
    addItem: (item) => dispatchCartAction({ type: "add", storeSlug, item }),
    setQuantity: (itemId, quantity) =>
      dispatchCartAction({ type: "setQuantity", storeSlug, itemId, quantity }),
    removeItem: (itemId) => dispatchCartAction({ type: "remove", storeSlug, itemId }),
    clearCart: () => dispatchCartAction({ type: "clear", storeSlug }),
  };
}

// ── Whether the saved carts have been read ───────────────────

// Nothing to listen to: the answer only changes once, from the server's
// version of the page to the browser's.
function listenToNothing() {
  return () => {};
}

function inBrowser(): boolean {
  return true;
}

function onServer(): boolean {
  return false;
}

/** False while the page still shows the server's version (no carts yet),
    true once the saved carts are showing (11.21). The cart page waits for
    true before saying "Your cart is empty", so a full cart never flashes
    up as empty. */
export function useCartRestored(): boolean {
  return useSyncExternalStore(listenToNothing, inBrowser, onServer);
}
