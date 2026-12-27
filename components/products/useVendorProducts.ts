import { useSyncExternalStore } from "react";
import {
  readServerVendorProducts,
  readVendorProducts,
  subscribeToVendorProducts,
} from "@/lib/vendor-products-store";
import type { VendorProduct } from "@/lib/types";

/** The vendor's products as they are now (lib/vendor-products-store.ts). */
export function useVendorProducts(): VendorProduct[] {
  return useSyncExternalStore(
    subscribeToVendorProducts,
    readVendorProducts,
    readServerVendorProducts,
  );
}
