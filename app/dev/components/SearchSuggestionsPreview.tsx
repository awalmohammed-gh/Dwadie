"use client";

// Preview only, not part of the component library.
// It's a Client Component because MarketplaceSearch and SearchSuggestions
// need functions (onSuggestionSelect, onSearch, onChoose), and the Server
// Component preview page can't pass functions.

import { useState } from "react";
import { MarketplaceSearch } from "@/components/marketplace/MarketplaceSearch";
import { SearchSuggestions } from "@/components/marketplace/SearchSuggestions";
import { findSuggestions, sampleSuggestionSource } from "@/lib/search-suggestions";
import type { SearchSuggestion } from "@/lib/types";

// What "o" matches in the sample data: 4 products and 3 businesses, the most
// the panel shows, so the open example below has both groups full.
const fullExample = findSuggestions("o", sampleSuggestionSource);

export function SearchSuggestionsPreview() {
  // Shows what was chosen or searched, so you can see both work.
  const [lastChosen, setLastChosen] = useState("nothing yet");
  const [lastSearch, setLastSearch] = useState("nothing yet");

  function showChosen(suggestion: SearchSuggestion) {
    setLastChosen(`${suggestion.name} (${suggestion.kind})`);
  }

  return (
    <>
      <p className="mt-3 text-sm text-muted-foreground" aria-live="polite">
        Last chosen: <span className="font-medium text-foreground">{lastChosen}</span>
        {". "}Last search: <span className="font-medium text-foreground">{lastSearch}</span>
      </p>

      <h3 className="mt-6 text-sm font-semibold text-foreground">
        Working search (try “o”, “kente” or “xyz”)
      </h3>
      {/* min-h leaves room for the open panel inside the white box. */}
      <div className="mt-3 min-h-[30rem] rounded-xl border border-border bg-surface p-6">
        <div className="max-w-xl">
          <MarketplaceSearch
            suggestionSource={sampleSuggestionSource}
            onSuggestionSelect={showChosen}
            onSearch={setLastSearch}
          />
        </div>
      </div>

      <h3 className="mt-6 text-sm font-semibold text-foreground">
        Panel on its own, for “o”, second row highlighted
      </h3>
      <div className="mt-3 rounded-xl border border-border bg-surface p-6">
        <SearchSuggestions
          id="preview-suggestions-full"
          query="o"
          products={fullExample.products}
          businesses={fullExample.businesses}
          highlightedIndex={1}
          onChoose={showChosen}
          className="max-w-xl"
        />
      </div>

      <h3 className="mt-6 text-sm font-semibold text-foreground">
        Panel on its own, no matches
      </h3>
      <div className="mt-3 rounded-xl border border-border bg-surface p-6">
        <SearchSuggestions
          id="preview-suggestions-none"
          query="xyz"
          products={[]}
          businesses={[]}
          highlightedIndex={-1}
          onChoose={showChosen}
          className="max-w-xl"
        />
      </div>
    </>
  );
}
