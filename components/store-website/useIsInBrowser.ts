import { useSyncExternalStore } from "react";

// Whether the page is running in the browser (18.9). False while the server
// builds the page and for the first moment after it arrives, so both draw the
// same thing; true from then on, when what this browser saved can be read.
//
// A React hook, used by Client Components.

// Nothing to listen to: the answer changes once, when the browser takes over
// the page from the server.
function listenToNothing() {
  return () => {};
}

export function useIsInBrowser(): boolean {
  return useSyncExternalStore(
    listenToNothing,
    () => true,
    () => false,
  );
}
