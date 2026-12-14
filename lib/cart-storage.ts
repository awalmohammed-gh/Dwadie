// Saving the carts in the shopper's browser (11.21), so a cart survives a
// reload, closing the tab, or coming back another day on the same device.
//
// The carts are kept in the browser's localStorage under one key, as text
// (JSON). Nothing is sent to a server. Only the carts are saved: never the
// shopper's name, delivery area or notes (CT6), and never a store's phone
// number (CT2).
//
// Reading is careful, because saved text can be anything: an older shape,
// a half-written value, or something edited by hand. Anything that isn't a
// proper cart item is dropped rather than trusted, and if nothing can be
// read the shopper simply starts with no carts.
//
// These run in the browser only. lib/cart-store.ts decides when to call
// them, so the page built on the server never touches storage.

import { keepQuantityInRange, noCarts } from "@/lib/cart";
import type { BusinessCart, CartItem, CartsByStore } from "@/lib/types";

/** The storage key. Also used to notice another tab changing the carts. */
export const cartStorageKey = "dwadie-carts";

/** The saved shape's version. If the shape ever changes, raising this
    makes old saved carts be ignored instead of read wrongly. */
const savedShapeVersion = 1;

/** What is written to storage: the version, then the carts. */
type SavedCarts = {
  version: number;
  carts: CartsByStore;
};

// ── Checking saved text ──────────────────────────────────────

/** Whether a value is a plain object (not null, not a list). */
function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** A saved item, if it has everything an item needs, or undefined. The
    quantity is kept from 1 to 10 in case it was changed by hand. */
function readItem(value: unknown): CartItem | undefined {
  if (!isObject(value)) {
    return undefined;
  }

  const hasText =
    typeof value.id === "string" &&
    typeof value.productSlug === "string" &&
    typeof value.productName === "string" &&
    typeof value.variantName === "string";
  const hasNumbers =
    typeof value.unitPrice === "number" &&
    Number.isFinite(value.unitPrice) &&
    value.unitPrice >= 0 &&
    typeof value.quantity === "number";
  if (!hasText || !hasNumbers) {
    return undefined;
  }

  const item: CartItem = {
    id: value.id as string,
    productSlug: value.productSlug as string,
    productName: value.productName as string,
    variantName: value.variantName as string,
    unitPrice: value.unitPrice as number,
    quantity: keepQuantityInRange(value.quantity as number),
  };
  if (typeof value.imageSrc === "string") {
    item.imageSrc = value.imageSrc;
  }
  return item;
}

/** A saved store cart with its good items, or undefined when it has none. */
function readStoreCart(storeSlug: string, value: unknown): BusinessCart | undefined {
  if (!isObject(value) || !Array.isArray(value.items)) {
    return undefined;
  }

  const items: CartItem[] = [];
  for (const savedItem of value.items) {
    const item = readItem(savedItem);
    if (item !== undefined) {
      items.push(item);
    }
  }

  if (items.length === 0) {
    return undefined;
  }
  return { storeSlug, items };
}

// ── Reading and writing ──────────────────────────────────────

/** The saved carts, or no carts when nothing usable is saved. Never
    throws: storage can be switched off (some private browsing modes), and
    the text can be broken. */
export function readSavedCarts(): CartsByStore {
  let savedText: string | null = null;
  try {
    savedText = window.localStorage.getItem(cartStorageKey);
  } catch {
    return noCarts;
  }
  if (savedText === null) {
    return noCarts;
  }

  let saved: unknown;
  try {
    saved = JSON.parse(savedText);
  } catch {
    return noCarts;
  }
  if (!isObject(saved) || saved.version !== savedShapeVersion || !isObject(saved.carts)) {
    return noCarts;
  }

  const carts: CartsByStore = {};
  for (const [storeSlug, savedCart] of Object.entries(saved.carts)) {
    const storeCart = readStoreCart(storeSlug, savedCart);
    if (storeCart !== undefined) {
      carts[storeSlug] = storeCart;
    }
  }
  return carts;
}

/** Saves the carts. If storage is full or switched off, the carts still
    work on the open page; they just won't be there after a reload. */
export function saveCarts(carts: CartsByStore): void {
  const saved: SavedCarts = { version: savedShapeVersion, carts };
  try {
    window.localStorage.setItem(cartStorageKey, JSON.stringify(saved));
  } catch {
    // Nothing else to do: the open page keeps working without saving.
  }
}
