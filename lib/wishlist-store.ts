import {
  noWishlists,
  readSavedWishlists,
  saveWishlists,
  toggleSaved,
  wishlistStorageKey,
} from "@/lib/wishlist";
import type { WishlistsByStore } from "@/lib/types";

// Where the shopper's wishlists live while the site is open (16.26).
//
// The same pattern as the cart (lib/cart-store.ts): one copy for the whole
// browser tab, outside React, so the header's count, every heart button
// and the wishlist page always agree. React reads it through useWishlist,
// with useSyncExternalStore.
//
// The server has no browser storage, so it always shows no saved
// products; the browser then reads the saved ones and shows them.

/** The wishlists in this tab. Undefined until first read from storage. */
let currentWishlists: WishlistsByStore | undefined;

/** The parts showing the wishlists, told after every change. */
const listeners = new Set<() => void>();

/** The wishlists, read from storage the first time they are asked for. */
export function readWishlists(): WishlistsByStore {
  if (currentWishlists === undefined) {
    currentWishlists = readSavedWishlists();
  }
  return currentWishlists;
}

/** What the server shows: nothing saved. */
export function readServerWishlists(): WishlistsByStore {
  return noWishlists;
}

function tellListeners() {
  for (const listener of listeners) {
    listener();
  }
}

/** Another tab changed the wishlists: read them again. */
function handleOtherTabChange(event: StorageEvent) {
  if (event.key !== wishlistStorageKey) {
    return;
  }
  currentWishlists = readSavedWishlists();
  tellListeners();
}

/** Starts telling a part about changes, and returns how to stop. */
export function subscribeToWishlists(listener: () => void): () => void {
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

/** Saves one product or, when already saved, takes it out; then saves the
    lists and tells every part. */
export function toggleSavedProduct(storeSlug: string, productSlug: string): void {
  currentWishlists = toggleSaved(readWishlists(), storeSlug, productSlug);
  saveWishlists(currentWishlists);
  tellListeners();
}
