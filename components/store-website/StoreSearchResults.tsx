"use client";

import Form from "next/form";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { StoreProductListing } from "@/components/store-website/StoreProductListing";
import { matchingCards } from "@/lib/store-listing";
import type {
  SearchableStoreProduct,
  StoreLayoutStyle,
  StoreTemplateId,
} from "@/lib/types";

// The search box and results on a store's search page (16.24).
//
// The words live in the address (?q=kente), so a search can be shared,
// reloaded and returned to with Back. The box is a form that sends the
// shopper to the same page with the new words (Next.js Form: no full page
// load, and it still works before the page's JavaScript arrives).
//
//   no words    a short prompt to type something
//   words       how many matched, the order, and the products
//   no matches  the grid's empty state, with a hint
//
// Client Component: it reads the words from the address. The page wraps it
// in Suspense, which Next.js needs for reading the address on a page built
// ahead of time.

type StoreSearchResultsProps = {
  storeName: string;
  storeSlug: string;
  /** This page's own address, for the form. */
  searchHref: string;
  products: SearchableStoreProduct[];
  layoutStyle: StoreLayoutStyle;
  templateId?: StoreTemplateId;
};

// ── Styles ───────────────────────────────────────────────────

// The box and its button in one row, at most 560px wide.
const formStyles = "flex max-w-140 gap-2";

// The box: 48px tall, 16px text (no zoom on phones), a search icon inside
// on the left, the store's colour as its focus outline.
const inputWrapStyles = "relative min-w-0 flex-1";
const inputIconStyles =
  "pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-muted-foreground";
const inputStyles =
  "h-12 w-full rounded-control border border-input bg-surface pr-3 pl-11 text-base " +
  "text-foreground placeholder:text-muted-foreground focus-visible:outline-2 " +
  "focus-visible:outline-offset-2 focus-visible:outline-store-primary";

// The button: the store's colour, white words, 48px tall.
const buttonStyles =
  "inline-flex h-12 shrink-0 items-center rounded-control bg-store-primary px-5 " +
  "text-sm font-semibold text-surface transition-colors duration-150 " +
  "hover:bg-store-primary-hover";

// Under the box: the "you searched for" line, then the results.
const summaryStyles = "mt-8 mb-4 text-base wrap-anywhere text-foreground";
const promptStyles = "mt-8 text-base text-muted-foreground";

export function StoreSearchResults({
  storeName,
  storeSlug,
  searchHref,
  products,
  layoutStyle,
  templateId,
}: StoreSearchResultsProps) {
  const searchParams = useSearchParams();
  const query = (searchParams.get("q") ?? "").trim();
  const results = matchingCards(products, query);

  return (
    <>
      <Form action={searchHref} role="search" className={formStyles}>
        <label htmlFor="store-search-input" className="sr-only">
          Search {storeName}
        </label>
        <div className={inputWrapStyles}>
          <Search aria-hidden="true" className={inputIconStyles} />
          {/* key: when Back changes the words, the box shows them again. */}
          <input
            key={query}
            id="store-search-input"
            type="search"
            name="q"
            defaultValue={query}
            placeholder="Search products"
            autoComplete="off"
            className={inputStyles}
          />
        </div>
        <button type="submit" className={buttonStyles}>
          Search
        </button>
      </Form>

      {query === "" && (
        <p className={promptStyles}>Type a product, a colour or a category to search {storeName}.</p>
      )}

      {query !== "" && (
        <>
          {/* Read out when the words change, so screen reader users hear
              the result of their search. */}
          <p role="status" className={summaryStyles}>
            Results for <span className="font-semibold">“{query}”</span>
          </p>
          <StoreProductListing
            cards={results}
            storeSlug={storeSlug}
            layoutStyle={layoutStyle}
            templateId={templateId}
            label={`Results for ${query}`}
            emptyTitle="No products match"
            emptyDescription="Check the spelling, or try a shorter word."
          />
        </>
      )}
    </>
  );
}
