import type { WishlistsByStore } from "@/lib/types";

// The shopper's wishlists (Phase 16, 16.26, VS6): the products they saved
// on each store's website, kept in the browser like the cart.
//
// Each store has its own list of product slugs, in the order they were
// saved, so one store's saved products never appear on another's website.
// This file has the plain rules and the browser storage; the shared copy
// React reads is in lib/wishlist-store.ts.

/** No saved products anywhere. */
export const noWishlists: WishlistsByStore = {};

/** The most products one store's wishlist keeps, so the saved data can
    never grow without limit. */
export const largestWishlist = 100;

// ── Reading and changing (plain rules, no browser needed) ────

/** One store's saved product slugs, oldest first. */
export function savedForStore(wishlists: WishlistsByStore, storeSlug: string): string[] {
  return wishlists[storeSlug] ?? [];
}

/** The wishlists with one product saved or, when already saved, taken
    out. A new object is returned; the one passed in never changes. A
    store with nothing saved has no entry at all. */
export function toggleSaved(
  wishlists: WishlistsByStore,
  storeSlug: string,
  productSlug: string,
): WishlistsByStore {
  const saved = savedForStore(wishlists, storeSlug);

  let updated: string[];
  if (saved.includes(productSlug)) {
    updated = saved.filter((slug) => slug !== productSlug);
  } else {
    updated = [...saved, productSlug].slice(-largestWishlist);
  }

  const next = { ...wishlists };
  if (updated.length === 0) {
    delete next[storeSlug];
  } else {
    next[storeSlug] = updated;
  }
  return next;
}

// ── Browser storage ──────────────────────────────────────────

/** The storage key. Also used to notice another tab changing the lists. */
export const wishlistStorageKey = "dwadie-wishlists";

/** The saved shape's version, as for the cart: raising it makes old saved
    lists be ignored instead of read wrongly. */
const savedShapeVersion = 1;

/** Whether a value is a plain object (not null, not a list). */
function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** The good part of a saved value: each store's list of text slugs, with
    repeats and anything else left out. Anything unreadable gives no
    wishlists, rather than an error. */
export function readWishlistsFrom(value: unknown): WishlistsByStore {
  if (!isObject(value) || value.version !== savedShapeVersion) {
    return noWishlists;
  }
  const stores = value.wishlists;
  if (!isObject(stores)) {
    return noWishlists;
  }

  const wishlists: WishlistsByStore = {};
  for (const [storeSlug, slugs] of Object.entries(stores)) {
    if (!Array.isArray(slugs)) {
      continue;
    }
    const textSlugs = slugs.filter((slug): slug is string => typeof slug === "string");
    const unique = [...new Set(textSlugs)].slice(-largestWishlist);
    if (unique.length > 0) {
      wishlists[storeSlug] = unique;
    }
  }
  return wishlists;
}

/** The saved wishlists, or none when nothing is saved, the storage can't
    be used (for example in private browsing) or the data is broken. */
export function readSavedWishlists(): WishlistsByStore {
  try {
    const text = window.localStorage.getItem(wishlistStorageKey);
    if (text === null) {
      return noWishlists;
    }
    return readWishlistsFrom(JSON.parse(text));
  } catch {
    return noWishlists;
  }
}

/** Saves the wishlists. If the browser refuses (storage full or turned
    off), they still work until the tab is closed. */
export function saveWishlists(wishlists: WishlistsByStore): void {
  try {
    const saved = { version: savedShapeVersion, wishlists };
    window.localStorage.setItem(wishlistStorageKey, JSON.stringify(saved));
  } catch {
    // Nothing to do: the lists stay in memory for this visit.
  }
}
