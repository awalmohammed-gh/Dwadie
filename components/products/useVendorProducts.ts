import { useSyncExternalStore } from "react";
import { useVendorDashboard } from "@/components/dashboard/VendorDashboardProvider";
import { createShopLists } from "@/lib/shop-lists";
import type { VendorProduct } from "@/lib/types";

const productLists = createShopLists<VendorProduct>();

/** The open shop's products as they are now, and how to change them
    (lib/shop-lists.ts). */
export function useVendorProducts() {
  const { business, products: startingProducts } = useVendorDashboard();
  const { storeSlug } = business;

  /** The list at this moment, for a button's own work. */
  function readProducts(): VendorProduct[] {
    return productLists.read(storeSlug, startingProducts);
  }

  function setProducts(products: VendorProduct[]): void {
    productLists.set(storeSlug, products);
  }

  const products = useSyncExternalStore(
    productLists.subscribe,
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
