"use client";

// The white panel of suggestions under the marketplace search (4.3).
// Products and businesses in two named groups, 48px rows.
//
// This file only draws the panel. MarketplaceSearch decides when it shows,
// what matched and which row is highlighted, because typing never leaves
// the search field (the "combobox" pattern, SG4).
//
// Client Component: it scrolls the highlighted row into view, and is used
// inside MarketplaceSearch, which is one too.

import { useEffect, type MouseEvent } from "react";
import { ShoppingBag, Store } from "lucide-react";
import type {
  BusinessSuggestion,
  ProductSuggestion,
  SearchSuggestion,
} from "@/lib/types";

type SearchSuggestionsProps = {
  /** The list's id. The search field points to it (aria-controls). */
  id: string;
  /** What was typed, for the "No suggestions for …" line. */
  query: string;
  products: ProductSuggestion[];
  businesses: BusinessSuggestion[];
  /** Which row is highlighted, counting products first, then businesses.
      -1 means none. */
  highlightedIndex: number;
  /** Runs when a row is clicked. */
  onChoose: (suggestion: SearchSuggestion) => void;
  /** For placement only (MarketplaceSearch puts it under the field). */
  className?: string;
};

/** The id of row number `index`. MarketplaceSearch uses it to tell screen
    readers which row is highlighted (aria-activedescendant). */
export function suggestionOptionId(listId: string, index: number): string {
  return `${listId}-option-${index}`;
}

// The grey detail line: "Fashion" for a product, "Food & Drinks, Kumasi"
// for a business (SG2).
function detailFor(suggestion: SearchSuggestion): string {
  if (suggestion.kind === "business") {
    return `${suggestion.category}, ${suggestion.town}`;
  }
  return suggestion.category;
}

// ── Panel styles (SG1) ───────────────────────────────────────

// White, 1px edge, 12px corners, the Dropdown's soft shadow. Scrolls if it
// is taller than 60% of the screen.
const panelStyles =
  "max-h-[60dvh] overflow-y-auto overscroll-contain rounded-xl border border-border bg-surface p-1 " +
  "text-foreground shadow-[0_8px_24px_rgb(23_34_30/0.12)]";

// "Products" and "Businesses": 12px semibold grey.
const headingStyles = "px-3 pb-1 pt-2 text-xs font-semibold leading-4 text-muted-foreground";

// "No suggestions for …": 14px grey.
const noMatchStyles = "px-3 py-3 text-sm wrap-anywhere text-muted-foreground";

// ── Row styles (SG2) ─────────────────────────────────────────

// 48px rows with 8px corners, grey on hover. `group` lets the icon square
// change with the row.
const rowStyles =
  "group flex h-12 w-full cursor-pointer items-center gap-3 rounded-lg px-3 hover:bg-muted";
// The arrow-key highlight: grey plus a 2px dark green edge inside the row,
// as clear as keyboard focus.
const highlightedRowStyles = `${rowStyles} bg-muted outline-2 -outline-offset-2 outline-primary`;

// 32px grey square with a 16px dark green icon. It turns white when the row
// is grey, so it never disappears into the row.
const iconBoxBase =
  "flex size-8 shrink-0 items-center justify-center rounded-lg text-primary";
const iconBoxStyles = `${iconBoxBase} bg-muted group-hover:bg-surface`;
const highlightedIconBoxStyles = `${iconBoxBase} bg-surface`;
const iconStyles = "size-4";

// The two lines of text. min-w-0 lets long names shorten with "…".
const textStyles = "flex min-w-0 flex-col";
const nameStyles = "truncate text-sm font-medium leading-5 text-foreground";
// 12px grey: 5.57:1 on white, 4.93:1 on the grey row.
const detailStyles = "truncate text-xs leading-4 text-muted-foreground";

export function SearchSuggestions({
  id,
  query,
  products,
  businesses,
  highlightedIndex,
  onChoose,
  className,
}: SearchSuggestionsProps) {
  const productsHeadingId = `${id}-products`;
  const businessesHeadingId = `${id}-businesses`;
  const hasMatches = products.length > 0 || businesses.length > 0;

  // When the arrow keys move the highlight, keep that row in view if the
  // panel is scrolling.
  useEffect(() => {
    if (highlightedIndex < 0) {
      return;
    }
    const row = document.getElementById(suggestionOptionId(id, highlightedIndex));
    row?.scrollIntoView({ block: "nearest" });
  }, [id, highlightedIndex]);

  // A press anywhere in the panel (a row, a heading, the scroll bar) must not
  // take focus from the search field, or the panel would close (SG4).
  function keepFocusInField(event: MouseEvent<HTMLDivElement>) {
    event.preventDefault();
  }

  // One row. `index` counts products first, then businesses.
  function renderRow(suggestion: SearchSuggestion, index: number) {
    const isHighlighted = index === highlightedIndex;
    const detail = detailFor(suggestion);

    let rowClasses = rowStyles;
    let iconBoxClasses = iconBoxStyles;
    if (isHighlighted) {
      rowClasses = highlightedRowStyles;
      iconBoxClasses = highlightedIconBoxStyles;
    }

    let icon = <ShoppingBag className={iconStyles} />;
    if (suggestion.kind === "business") {
      icon = <Store className={iconStyles} />;
    }

    // aria-label gives screen readers "Ankara Dress, Fashion". Without it the
    // two lines run together ("Ankara DressFashion").
    return (
      <div
        key={`${suggestion.kind}-${suggestion.name}`}
        id={suggestionOptionId(id, index)}
        role="option"
        aria-selected={isHighlighted}
        aria-label={`${suggestion.name}, ${detail}`}
        onClick={() => onChoose(suggestion)}
        className={rowClasses}
      >
        <span aria-hidden="true" className={iconBoxClasses}>
          {icon}
        </span>
        <span className={textStyles}>
          <span className={nameStyles}>{suggestion.name}</span>
          <span className={detailStyles}>{detail}</span>
        </span>
      </div>
    );
  }

  return (
    <div
      onMouseDown={keepFocusInField}
      className={[panelStyles, className].filter(Boolean).join(" ")}
    >
      {!hasMatches && (
        <p className={noMatchStyles}>No suggestions for “{query.trim()}”</p>
      )}

      {/* The list is always there, even when empty, so the search field's
          aria-controls always points at it. */}
      <div id={id} role="listbox" aria-label="Search suggestions">
        {products.length > 0 && (
          <div role="group" aria-labelledby={productsHeadingId}>
            <p id={productsHeadingId} className={headingStyles}>
              Products
            </p>
            {products.map((product, index) => renderRow(product, index))}
          </div>
        )}

        {businesses.length > 0 && (
          <div role="group" aria-labelledby={businessesHeadingId}>
            <p id={businessesHeadingId} className={headingStyles}>
              Businesses
            </p>
            {businesses.map((business, index) =>
              renderRow(business, products.length + index),
            )}
          </div>
        )}
      </div>
    </div>
  );
}
