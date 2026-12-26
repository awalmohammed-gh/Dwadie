import { useSyncExternalStore } from "react";
import type { StorePictures } from "@/lib/types";
import { readServerWebsites, readWebsites, subscribeToWebsites } from "@/lib/website-store";

// A store's logo and cover (17.18): the ones the page was built with, or
// the ones the vendor saved in the Branding tab when this browser has them.
// For the parts that show a store without its whole website: the
// marketplace, the carts and the dashboard.
//
// TEMPORARY until the backend keeps websites (see lib/website-storage.ts).
//
// A React hook, used by Client Components.

export function useStorePictures(
  storeSlug: string,
  builtPictures: StorePictures,
): StorePictures {
  const websites = useSyncExternalStore(
    subscribeToWebsites,
    readWebsites,
    readServerWebsites,
  );
  return websites[storeSlug]?.pictures ?? builtPictures;
}
