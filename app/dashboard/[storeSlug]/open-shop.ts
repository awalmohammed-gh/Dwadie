import { notFound } from "next/navigation";
import { findStorefront } from "@/lib/storefront";
import type { StorefrontStore } from "@/lib/types";

export type ShopParams = { params: Promise<{ storeSlug: string }> };

/** The shop whose dashboard address was opened, e.g. /dashboard/kojosgadgets.
    Any other name shows the not found page. */
export async function openShop(params: ShopParams["params"]): Promise<StorefrontStore> {
  const { storeSlug } = await params;
  const store = findStorefront(storeSlug);
  if (store === undefined) {
    notFound();
  }
  return store;
}
