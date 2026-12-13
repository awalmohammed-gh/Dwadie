"use client";

// Preview only, not part of the component library.
// It's a Client Component because MarketplaceSearch needs an onSearch
// function, and the Server Component preview page can't pass functions.

import { useState } from "react";
import { MarketplaceSearch } from "@/components/marketplace/MarketplaceSearch";

export function MarketplaceSearchPreview() {
  // Shows the last search, so you can see Enter works.
  const [lastSearch, setLastSearch] = useState("nothing yet");

  return (
    <>
      <p className="mt-3 text-sm text-muted-foreground" aria-live="polite">
        Last search: <span className="font-medium text-foreground">{lastSearch}</span>
      </p>

      <h3 className="mt-6 text-sm font-semibold text-foreground">Empty</h3>
      <div className="mt-3 rounded-xl border border-border bg-surface p-6">
        <MarketplaceSearch onSearch={setLastSearch} />
      </div>

      <h3 className="mt-6 text-sm font-semibold text-foreground">
        Starting with text (shows the clear button)
      </h3>
      <div className="mt-3 rounded-xl border border-border bg-surface p-6">
        <MarketplaceSearch defaultQuery="Leather handbag" onSearch={setLastSearch} />
      </div>

      <h3 className="mt-6 text-sm font-semibold text-foreground">
        In a narrow 320px box
      </h3>
      <div className="mt-3 w-80 max-w-full rounded-xl border border-border bg-surface p-4">
        <MarketplaceSearch onSearch={setLastSearch} />
      </div>
    </>
  );
}
