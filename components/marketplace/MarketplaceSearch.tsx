"use client";

// The marketplace header's search field (4.2). A 48px grey field with a
// search icon on the left and a clear button on the right while there is text.
//
// Client Component (MS6): it keeps the text as you type and clears it.
// Pressing Enter (or the phone keyboard's search key) calls onSearch.
// There is no results page yet, so nothing navigates; onSearch is there for
// a later component (MS7).
//
// No separate "Search" button (MS5): Enter and the phone's search key run the
// search, which keeps the header compact on phones.

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Search, X } from "lucide-react";
import { IconButton } from "@/components/ui/IconButton";

type MarketplaceSearchProps = {
  /** Text already in the field at first. Defaults to empty. */
  defaultQuery?: string;
  /** Runs on Enter with the text, spaces trimmed. Not called for an empty search. */
  onSearch?: (query: string) => void;
  /** Runs on every change to the text, including clearing. For suggestions (4.3). */
  onQueryChange?: (query: string) => void;
  /** For layout only (outer spacing and width). */
  className?: string;
};

// The words shown in the empty field. Also the field's name for screen
// readers, so what they hear matches what is on screen (MS4).
const placeholderText = "Search products or businesses";

// ── Form styles ──────────────────────────────────────────────

// relative → the icon and clear button are placed inside the field.
// w-full   → fills whatever space the header gives it (MS3).
const formStyles = "relative w-full";

// ── Field styles (MS1, MS2) ──────────────────────────────────

// 48px tall, 12px corners, grey (muted) background, 16px text.
// 16px also stops iPhones zooming in when the field is tapped.
// pl-12 leaves room for the search icon on the left.
// text-ellipsis: in a narrow header the placeholder (and long text, when the
// field isn't focused) ends with "…" instead of being cut mid-word.
const fieldBox =
  "h-12 w-full rounded-xl border border-transparent bg-muted pl-12 text-ellipsis " +
  "text-base text-foreground placeholder:text-muted-foreground transition-colors";

// Hover shows the form fields' grey border. Focus turns the field white with
// a dark green border and the global green outline sitting on that border,
// the same way the approved Input does it.
const fieldStates =
  "hover:border-input focus-visible:border-primary focus-visible:bg-surface " +
  "focus-visible:outline-offset-0";

// Hides the X that Chrome and Safari add to search fields, so there is only
// one clear button (MS6).
const hideBrowserClear =
  "[&::-webkit-search-cancel-button]:appearance-none " +
  "[&::-webkit-search-decoration]:appearance-none";

const fieldBase = [fieldBox, fieldStates, hideBrowserClear].join(" ");

// Right padding: 16px when empty; 48px while the clear button shows, so
// long text never runs under it.
const fieldEmptyStyles = `${fieldBase} pr-4`;
const fieldWithTextStyles = `${fieldBase} pr-12`;

// ── Icon and clear button styles ─────────────────────────────

// 20px grey search icon, 16px from the left, centred top to bottom.
// pointer-events-none → a click on the icon still reaches the field.
const searchIconStyles =
  "pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground";

// The approved 44px IconButton, 2px in from the field's right edge and centred.
// The keyboard outline is drawn inside the button (-2px) so it stays
// within the field.
const clearButtonStyles =
  "absolute right-0.5 top-1/2 -translate-y-1/2 focus-visible:-outline-offset-2";

export function MarketplaceSearch({
  defaultQuery = "",
  onSearch,
  onQueryChange,
  className,
}: MarketplaceSearchProps) {
  const [query, setQuery] = useState(defaultQuery);
  const inputRef = useRef<HTMLInputElement>(null);

  const hasText = query !== "";

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const nextQuery = event.target.value;
    setQuery(nextQuery);
    onQueryChange?.(nextQuery);
  }

  // Enter or the phone's search key. The page doesn't reload; an empty
  // search (only spaces) does nothing.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = query.trim();
    if (trimmed === "") {
      return;
    }
    onSearch?.(trimmed);
  }

  // Empties the field and puts focus back in it, ready to type again.
  function clearQuery() {
    setQuery("");
    onQueryChange?.("");
    inputRef.current?.focus();
  }

  let fieldStyles = fieldEmptyStyles;
  if (hasText) {
    fieldStyles = fieldWithTextStyles;
  }

  return (
    // role="search" marks this as the search area, so screen reader users
    // can jump straight to it (MS4).
    <form
      role="search"
      onSubmit={handleSubmit}
      className={[formStyles, className].filter(Boolean).join(" ")}
    >
      <Search aria-hidden="true" className={searchIconStyles} />

      {/* type="search" gives phones a search keyboard. enterKeyHint shows a
          "Search" key on it. autoComplete is off because 4.3 will show its
          own suggestions. */}
      <input
        ref={inputRef}
        type="search"
        name="q"
        value={query}
        onChange={handleChange}
        placeholder={placeholderText}
        aria-label={placeholderText}
        enterKeyHint="search"
        autoComplete="off"
        className={fieldStyles}
      />

      {hasText && (
        <IconButton
          label="Clear search"
          icon={<X />}
          onClick={clearQuery}
          className={clearButtonStyles}
        />
      )}
    </form>
  );
}
