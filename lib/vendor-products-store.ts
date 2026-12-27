import { sampleVendorProducts } from "@/lib/products";
import type { VendorProduct } from "@/lib/types";

// The vendor's products while the dashboard is open (18.1).
//
// One list outside React, so the Products page and the add and edit pages
// always agree. Nothing is saved: a refresh brings the sample products back.
//
// TEMPORARY until the backend, which will keep the products and give them to
// the shop and the marketplace too.

let currentProducts = sampleVendorProducts;

/** The parts showing the products, told after every change. */
const listeners = new Set<() => void>();

export function readVendorProducts(): VendorProduct[] {
  return currentProducts;
}

/** What the server shows, and the browser until it takes over. */
export function readServerVendorProducts(): VendorProduct[] {
  return sampleVendorProducts;
}

/** Starts telling a part about changes, and returns how to stop. */
export function subscribeToVendorProducts(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Puts a new list in place and tells every part. */
export function setVendorProducts(products: VendorProduct[]): void {
  currentProducts = products;
  for (const listener of listeners) {
    listener();
  }
}
