import { useSyncExternalStore } from "react";
import type { StoreWebsite } from "@/lib/types";
import { readServerWebsites, readWebsites, subscribeToWebsites } from "@/lib/website-store";

// The website a store shows (17.10): the one the page was built with, or
// the vendor's edited one when this browser has it. The page first shows
// the built website, exactly as the server made it, then the edited one.
//
// TEMPORARY until the backend keeps websites (see lib/website-storage.ts):
// then pages are built with the right website and can use it directly.
//
// A React hook, used by Client Components.

export function useStoreWebsite(builtWebsite: StoreWebsite): StoreWebsite {
  const websites = useSyncExternalStore(
    subscribeToWebsites,
    readWebsites,
    readServerWebsites,
  );
  return websites[builtWebsite.storeSlug] ?? builtWebsite;
}
