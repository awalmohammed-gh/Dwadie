import { useSyncExternalStore } from "react";
import {
  newStoreStorageKey,
  readSavedNewStore,
  saveNewStore,
  type NewStore,
} from "@/lib/new-store";

// The store set up in this browser (17.37), for its empty website and the
// vendor's to-do list. The same idea as useStoreWebsite.
//
// TEMPORARY until the backend keeps stores (see lib/new-store.ts).
//
// A React hook, used by Client Components.

/** The new store in this tab. Undefined until it is read. */
let currentStore: NewStore | null | undefined;

const listeners = new Set<() => void>();

function readNewStore(): NewStore | null {
  if (currentStore === undefined) {
    currentStore = readSavedNewStore();
  }
  return currentStore;
}

function readAgain() {
  currentStore = undefined;
  for (const listener of listeners) {
    listener();
  }
}

// Another tab changed it. The key is null when all storage was cleared.
function handleOtherTabChange(event: StorageEvent) {
  if (event.key === newStoreStorageKey || event.key === null) {
    readAgain();
  }
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  if (listeners.size === 1) {
    window.addEventListener("storage", handleOtherTabChange);
    // A store may have been set up since a page last read it.
    currentStore = undefined;
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      window.removeEventListener("storage", handleOtherTabChange);
    }
  };
}

/** The new store, null when this browser has none, or undefined while the
    page is still being read: the server can't know. */
export function useNewStore(): NewStore | null | undefined {
  return useSyncExternalStore(subscribe, readNewStore, () => undefined);
}

/** Ticks "Share your store link". */
export function markLinkShared(newStore: NewStore) {
  saveNewStore({ ...newStore, linkShared: true });
  readAgain();
}
