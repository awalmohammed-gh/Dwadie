import { useSyncExternalStore } from "react";
import type { StoreTemplateId } from "@/lib/types";
import { readServerWebsites, readWebsites, subscribeToWebsites } from "@/lib/website-store";

// The template a store's product lists use: the one the page was built with,
// or the one the vendor saved in the Branding tab when this browser has it.
// For the lists that show products without the store's whole website: the
// shop, category, search and wishlist pages.
//
// TEMPORARY until the backend keeps websites (see lib/website-storage.ts).
//
// A React hook, used by Client Components.

export function useStoreTemplate(
  storeSlug: string,
  builtTemplateId: StoreTemplateId | undefined,
): StoreTemplateId | undefined {
  const websites = useSyncExternalStore(
    subscribeToWebsites,
    readWebsites,
    readServerWebsites,
  );
  return websites[storeSlug]?.templateId ?? builtTemplateId;
}
