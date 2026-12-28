// Where edited store websites live while the site is open (17.10).
//
// One copy for the whole browser tab, outside React, so the dashboard's
// editor and the store's pages agree. The same idea as the carts
// (lib/cart-store.ts), where it is explained in full: React components
// read it through useStoreWebsite.
//
// TEMPORARY until the backend keeps websites (see lib/website-storage.ts).

import type { StoreWebsite } from "@/lib/types";
import {
  noWebsites,
  readSavedWebsites,
  saveWebsites,
  websiteStorageKey,
  type WebsitesByStore,
} from "@/lib/website-storage";

/** The parts of a website an editor changes. A part given as undefined is
    taken out. For `sectionVisibility`, only the switches that changed. */
export type WebsiteChanges = Partial<Omit<StoreWebsite, "storeSlug" | "businessType">>;

/** The edited websites in this tab. Undefined until first read. */
let currentWebsites: WebsitesByStore | undefined;

/** The parts showing a website, told after every change. */
const listeners = new Set<() => void>();

/** The edited websites, read from storage the first time. */
export function readWebsites(): WebsitesByStore {
  if (currentWebsites === undefined) {
    currentWebsites = readSavedWebsites();
  }
  return currentWebsites;
}

/** What the server shows: no edits, because they are only in the
    vendor's browser. */
export function readServerWebsites(): WebsitesByStore {
  return noWebsites;
}

function tellListeners() {
  for (const listener of listeners) {
    listener();
  }
}

/** Another tab saved a website: read them again. This is how an open store
    page follows the editor in the tab beside it. The key is null when all
    of the site's storage was cleared. */
function handleOtherTabChange(event: StorageEvent) {
  if (event.key !== websiteStorageKey && event.key !== null) {
    return;
  }
  currentWebsites = readSavedWebsites();
  tellListeners();
}

/** Starts telling a part about changes, and returns how to stop. */
export function subscribeToWebsites(listener: () => void): () => void {
  listeners.add(listener);
  if (listeners.size === 1) {
    window.addEventListener("storage", handleOtherTabChange);
    // A page Next.js kept hidden stops listening, so a change made in
    // another tab meanwhile is picked up here.
    currentWebsites = undefined;
  }

  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      window.removeEventListener("storage", handleOtherTabChange);
    }
  };
}

/** Saves changes to one store's website and tells every part. The parts
    not in `changes` stay as last saved, so the editor's tabs never undo
    each other. The homepage's switches are on two of them, so each switch is
    a part of its own.

    False when the browser could not save them; nothing is changed then. */
export function saveWebsiteChanges(
  builtWebsite: StoreWebsite,
  changes: WebsiteChanges,
): boolean {
  // Read afresh: another tab may have saved something a moment ago.
  const websites = readSavedWebsites();
  const current = websites[builtWebsite.storeSlug] ?? builtWebsite;
  const nextWebsite: StoreWebsite = { ...current, ...changes };
  if (changes.sectionVisibility !== undefined) {
    nextWebsite.sectionVisibility = {
      ...current.sectionVisibility,
      ...changes.sectionVisibility,
    };
  }
  const nextWebsites: WebsitesByStore = {
    ...websites,
    [builtWebsite.storeSlug]: nextWebsite,
  };

  if (!saveWebsites(nextWebsites)) {
    return false;
  }
  currentWebsites = nextWebsites;
  tellListeners();
  return true;
}
