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
//
// Suggestions (4.3): given a suggestionSource, a white panel of matching
// products and businesses opens under the field as you type. The field
// becomes a "combobox" (SG4): typing never leaves the field, the arrow keys
// move a highlight through the panel and Enter chooses the highlighted row.
// Without a suggestionSource the field works exactly as approved in 4.2.

import {
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type ComponentProps,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { Search, X } from "lucide-react";
import { IconButton } from "@/components/ui/IconButton";
import {
  SearchSuggestions,
  suggestionOptionId,
} from "@/components/marketplace/SearchSuggestions";
import { findSuggestions } from "@/lib/search-suggestions";
import type { SearchSuggestion, SuggestionSource } from "@/lib/types";

type MarketplaceSearchProps = {
  /** Text already in the field at first. Defaults to empty. */
  defaultQuery?: string;
  /** Runs on Enter with the text, spaces trimmed. Not called for an empty search. */
  onSearch?: (query: string) => void;
  /** Runs on every change to the text, including clearing. For suggestions (4.3). */
  onQueryChange?: (query: string) => void;
  /** The products and businesses to suggest as you type (4.3). Leave it out
      for a field without suggestions. */
  suggestionSource?: SuggestionSource;
  /** Runs when a suggestion is chosen, with that suggestion (4.3). Nothing
      opens a page yet (SG7). */
  onSuggestionSelect?: (suggestion: SearchSuggestion) => void;
  /** For layout only (outer spacing and width). */
  className?: string;
};

// The words shown in the empty field. Also the field's name for screen
// readers, so what they hear matches what is on screen (MS4).
const placeholderText = "Search products or businesses";

// ── Form styles ──────────────────────────────────────────────

// relative → the icon, clear button and suggestions are placed against the field.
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

// ── Suggestions placement (SG1) ──────────────────────────────

// The field's full width, 4px below it, above the page content (z-30) and
// under the mobile navigation (z-40, z-50).
const suggestionsPlacement = "absolute inset-x-0 top-full z-30 mt-1";

// What the hidden status line tells screen readers when the panel shows (SG5).
function suggestionCountText(count: number): string {
  if (count === 0) {
    return "No suggestions";
  }
  if (count === 1) {
    return "1 suggestion";
  }
  return `${count} suggestions`;
}

export function MarketplaceSearch({
  defaultQuery = "",
  onSearch,
  onQueryChange,
  suggestionSource,
  onSuggestionSelect,
  className,
}: MarketplaceSearchProps) {
  const [query, setQuery] = useState(defaultQuery);
  const inputRef = useRef<HTMLInputElement>(null);

  // ── Suggestions state (4.3) ──
  const id = useId();
  const listId = `${id}-suggestions`;
  // Opened by typing; closed by Esc, Tab, a click outside, choosing, the
  // clear button and Enter (SG4).
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  // Which row the arrow keys have highlighted. -1 means none.
  const [highlightedIndex, setHighlightedIndex] = useState(-1);

  const hasText = query !== "";
  const offersSuggestions = suggestionSource !== undefined;

  // What matched, worked out fresh on every render (the lists are short).
  let matches: SuggestionSource = { products: [], businesses: [] };
  if (suggestionSource !== undefined) {
    matches = findSuggestions(query, suggestionSource);
  }
  // Every matching row in panel order: products first, then businesses.
  const matchingRows: SearchSuggestion[] = [...matches.products, ...matches.businesses];

  // The panel shows only while open and while the field has more than spaces.
  const showPanel = offersSuggestions && isPanelOpen && query.trim() !== "";

  function closePanel() {
    setIsPanelOpen(false);
    setHighlightedIndex(-1);
  }

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const nextQuery = event.target.value;
    setQuery(nextQuery);
    onQueryChange?.(nextQuery);
    // Typing opens the panel, with nothing highlighted.
    setIsPanelOpen(true);
    setHighlightedIndex(-1);
  }

  // Enter or the phone's search key. The page doesn't reload; an empty
  // search (only spaces) does nothing.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    closePanel();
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
    closePanel();
    inputRef.current?.focus();
  }

  // A suggestion was clicked, or chosen with Enter: its name goes in the
  // field and the panel closes (SG7).
  function chooseSuggestion(suggestion: SearchSuggestion) {
    setQuery(suggestion.name);
    onQueryChange?.(suggestion.name);
    closePanel();
    onSuggestionSelect?.(suggestion);
  }

  // The arrow keys, Enter and Esc while suggestions are on (SG4).
  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (!offersSuggestions) {
      return;
    }

    // Down arrow on a closed panel opens it again (for example after Esc).
    if (!showPanel) {
      if (event.key === "ArrowDown" && query.trim() !== "") {
        event.preventDefault();
        setIsPanelOpen(true);
      }
      return;
    }

    const lastIndex = matchingRows.length - 1;

    if (event.key === "ArrowDown") {
      // Next row; stops at the last one.
      event.preventDefault();
      if (highlightedIndex < lastIndex) {
        setHighlightedIndex(highlightedIndex + 1);
      }
    } else if (event.key === "ArrowUp") {
      // Previous row; from the first one, back to plain typing (-1).
      event.preventDefault();
      if (highlightedIndex >= 0) {
        setHighlightedIndex(highlightedIndex - 1);
      }
    } else if (event.key === "Escape") {
      // Closes the panel and keeps the text. preventDefault stops Chrome
      // from also emptying the search field.
      event.preventDefault();
      closePanel();
    } else if (event.key === "Enter") {
      // With a row highlighted, chooses it instead of searching. With none,
      // Enter searches as usual (handleSubmit).
      const highlightedRow = matchingRows[highlightedIndex];
      if (highlightedRow !== undefined) {
        event.preventDefault();
        chooseSuggestion(highlightedRow);
      }
    }
  }

  let fieldStyles = fieldEmptyStyles;
  if (hasText) {
    fieldStyles = fieldWithTextStyles;
  }

  // The combobox labels, only when suggestions are on (SG5):
  //   role="combobox"       → screen readers know a list of options goes with it
  //   aria-autocomplete     → the options are suggestions for what is typed
  //   aria-expanded         → whether the panel is showing
  //   aria-controls         → which list it is
  //   aria-activedescendant → the highlighted row, read out as the arrows move
  let comboboxProps: ComponentProps<"input"> = {};
  if (offersSuggestions) {
    let highlightedId: string | undefined;
    if (showPanel && highlightedIndex >= 0) {
      highlightedId = suggestionOptionId(listId, highlightedIndex);
    }
    comboboxProps = {
      role: "combobox",
      "aria-autocomplete": "list",
      "aria-expanded": showPanel,
      "aria-controls": listId,
      "aria-activedescendant": highlightedId,
      // Leaving the field (Tab, or a click outside) closes the panel. A press
      // inside the panel keeps focus in the field, so it doesn't close it.
      onBlur: closePanel,
    };
  }

  let statusText = "";
  if (showPanel) {
    statusText = suggestionCountText(matchingRows.length);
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
          "Search" key on it. autoComplete is off because 4.3 shows its
          own suggestions. */}
      <input
        ref={inputRef}
        type="search"
        name="q"
        value={query}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder={placeholderText}
        aria-label={placeholderText}
        enterKeyHint="search"
        autoComplete="off"
        className={fieldStyles}
        {...comboboxProps}
      />

      {hasText && (
        <IconButton
          label="Clear search"
          icon={<X />}
          onClick={clearQuery}
          className={clearButtonStyles}
        />
      )}

      {showPanel && (
        <SearchSuggestions
          id={listId}
          query={query}
          products={matches.products}
          businesses={matches.businesses}
          highlightedIndex={highlightedIndex}
          onChoose={chooseSuggestion}
          className={suggestionsPlacement}
        />
      )}

      {/* Hidden from view: tells screen readers how many suggestions there
          are as they change (SG5). Always present, so changes are announced. */}
      {offersSuggestions && (
        <p role="status" className="sr-only">
          {statusText}
        </p>
      )}
    </form>
  );
}
