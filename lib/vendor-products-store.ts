import type { VendorProduct } from "@/lib/types";

// Each shop's products while its dashboard is open (18.1, 18.5).
//
// One list per shop, outside React, so a shop's Products page and its add and
// edit pages always agree, and a change in one shop never reaches another.
// Nothing is saved: a refresh brings the sample products back.
//
// TEMPORARY until the backend, which will keep the products and give them to
// the shop and the marketplace too.

/** The shops' lists by store link, from the first time each is read. */
const productsByShop = new Map<string, VendorProduct[]>();

/** The parts showing the products, told after every change. */
const listeners = new Set<() => void>();

/** A shop's products now. `startingProducts` are the ones its page came with. */
export function readVendorProducts(
  storeSlug: string,
  startingProducts: VendorProduct[],
): VendorProduct[] {
  const products = productsByShop.get(storeSlug);
  if (products === undefined) {
    productsByShop.set(storeSlug, startingProducts);
    return startingProducts;
  }
  return products;
}

/** Starts telling a part about changes, and returns how to stop. */
export function subscribeToVendorProducts(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Puts a shop's new list in place and tells every part. */
export function setVendorProducts(storeSlug: string, products: VendorProduct[]): void {
  productsByShop.set(storeSlug, products);
  for (const listener of listeners) {
    listener();
  }
}
