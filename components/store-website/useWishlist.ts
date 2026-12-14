import { useSyncExternalStore } from "react";
import { savedForStore } from "@/lib/wishlist";
import {
  readServerWishlists,
  readWishlists,
  subscribeToWishlists,
  toggleSavedProduct,
} from "@/lib/wishlist-store";

// One store's wishlist, for the store website's Client Components (16.26).
// Like useCart: each part asks for its own store, so it only ever sees and
// changes that store's saved products (VS6).
//
// A React hook, used by Client Components.

type StoreWishlist = {
  /** The saved product slugs, oldest first. */
  savedSlugs: string[];
  /** How many products are saved. */
  count: number;
  /** Whether this product is saved. */
  isSaved: (productSlug: string) => boolean;
  /** Saves the product, or takes it out when it is already saved. */
  toggle: (productSlug: string) => void;
};

export function useWishlist(storeSlug: string): StoreWishlist {
  const wishlists = useSyncExternalStore(
    subscribeToWishlists,
    readWishlists,
    readServerWishlists,
  );
  const savedSlugs = savedForStore(wishlists, storeSlug);

  return {
    savedSlugs,
    count: savedSlugs.length,
    isSaved: (productSlug) => savedSlugs.includes(productSlug),
    toggle: (productSlug) => toggleSavedProduct(storeSlug, productSlug),
  };
}

// ── Whether the saved wishlists have been read ───────────────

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

/** False while the page still shows the server's version (nothing saved
    yet), true once the saved wishlists are showing. The wishlist page waits
    for true before saying "Nothing saved yet", so a full wishlist never
    flashes up as empty. The same idea as useCartRestored. */
export function useWishlistRestored(): boolean {
  return useSyncExternalStore(listenToNothing, inBrowser, onServer);
}
