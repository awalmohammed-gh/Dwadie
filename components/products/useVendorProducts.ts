import { useSyncExternalStore } from "react";
import { useVendorDashboard } from "@/components/dashboard/VendorDashboardProvider";
import {
  readVendorProducts,
  setVendorProducts,
  subscribeToVendorProducts,
} from "@/lib/vendor-products-store";
import type { VendorProduct } from "@/lib/types";

/** The open shop's products as they are now, and how to change them
    (lib/vendor-products-store.ts). */
export function useVendorProducts() {
  const { business, products: startingProducts } = useVendorDashboard();
  const { storeSlug } = business;

  /** The list at this moment, for a button's own work. */
  function readProducts(): VendorProduct[] {
    return readVendorProducts(storeSlug, startingProducts);
  }

  function setProducts(products: VendorProduct[]): void {
    setVendorProducts(storeSlug, products);
  }

  const products = useSyncExternalStore(
    subscribeToVendorProducts,
    readProducts,
    // The server, and the browser until it takes over.
    () => startingProducts,
  );
  return { products, readProducts, setProducts };
}

/** How many of the open shop's products are on sale. */
export function useLiveProductCount(): number {
  const { products } = useVendorProducts();
  return products.filter(({ status }) => status === "published").length;
}
