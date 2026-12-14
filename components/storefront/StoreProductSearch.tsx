"use client";

import { Search, X } from "lucide-react";

// Searching one store's products (10.13, SV8): a 46px search box that
// filters the products below as the shopper types. It only searches this
// store, and says so: "Search Ama's Fashion".
//
// The page owns the text: this shows it and reports changes.
// Client Component: it runs code as the shopper types.

type StoreProductSearchProps = {
  /** The store's name, for the placeholder and the label. */
  storeName: string;
  /** The text in the box. */
  value: string;
  /** Called on every change, including clearing. */
  onChange: (query: string) => void;
  /** For layout only (outer spacing, width). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// The box and its two icons are placed against this.
const wrapperStyles = "relative flex items-center";

// 46px tall (SV8), white, 10px corners, a grey edge. The focus ring is the
// site's own outline, sitting on the edge like the approved Input (IN2).
// Room on the left for the search icon and on the right for the clear
// button. The browser's own clear cross is hidden: ours replaces it.
const inputStyles =
  "h-11.5 w-full rounded-control border border-input bg-surface pr-11 pl-10 " +
  "text-[15px] text-foreground placeholder:text-muted-foreground " +
  "focus-visible:outline-offset-0 [&::-webkit-search-cancel-button]:appearance-none";

// The 18px search icon inside the box, 14px from its left edge.
const searchIconStyles =
  "pointer-events-none absolute left-3.5 size-4.5 text-muted-foreground";

// The clear button: a 36px round tap area inside the box's right end,
// grey cross, darker on hover.
const clearButtonStyles =
  "absolute right-1 inline-flex size-9 items-center justify-center rounded-full " +
  "text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground";

export function StoreProductSearch({
  storeName,
  value,
  onChange,
  className,
}: StoreProductSearchProps) {
  let wrapperClasses = wrapperStyles;
  if (className) {
    wrapperClasses = `${wrapperStyles} ${className}`;
  }

  // A role="search" area, so screen reader users can jump straight to it.
  // The label is for screen readers; the placeholder shows the same words.
  return (
    <div role="search" className={wrapperClasses}>
      <label htmlFor="store-product-search" className="sr-only">
        {`Search ${storeName}`}
      </label>
      <Search aria-hidden="true" className={searchIconStyles} />
      <input
        id="store-product-search"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={`Search ${storeName}`}
        autoComplete="off"
        className={inputStyles}
      />
      {value !== "" && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => onChange("")}
          className={clearButtonStyles}
        >
          <X aria-hidden="true" className="size-4" />
        </button>
      )}
    </div>
  );
}
