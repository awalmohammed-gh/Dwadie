"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { useStoreWebsite } from "@/components/store-website/useStoreWebsite";
import type { StoreWebsite } from "@/lib/types";

// Gives an editor form the website as last saved in this browser (17.10).
//
// A form takes its starting values once, when it first appears. The page is
// built on the server, which cannot see what this browser saved, so the
// form starts with the built website and starts again, once, with the saved
// one. Until then it is `inert`: it shows but can't be typed in, so nothing
// typed in the first moment on a slow phone is lost when it starts again.
//
// Client Component: it reads the browser's storage.

type SavedWebsiteProps = {
  /** The website the page was built with (websiteFor). */
  builtWebsite: StoreWebsite;
  /** Draws the form for the website it is given. */
  children: (website: StoreWebsite) => ReactNode;
};

// Nothing to listen to: the answer changes once, when the browser takes
// over the page from the server.
function listenToNothing() {
  return () => {};
}

export function SavedWebsite({ builtWebsite, children }: SavedWebsiteProps) {
  const website = useStoreWebsite(builtWebsite);
  const isInBrowser = useSyncExternalStore(
    listenToNothing,
    () => true,
    () => false,
  );

  // The two different keys make React start the form again.
  if (!isInBrowser) {
    return (
      <div key="built" inert>
        {children(website)}
      </div>
    );
  }
  return <div key="saved">{children(website)}</div>;
}
