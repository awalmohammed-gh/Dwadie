"use client";

import { useId, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Checkbox } from "@/components/ui/Checkbox";
import { Input } from "@/components/ui/Input";
import type { WebsiteChoice } from "@/lib/website-editor";

// Choosing which categories or products a homepage section shows (17.11,
// 18.9). The chosen ones are listed in the order customers see them, and a
// button opens the full list with a tick box for each. Ticked ones go to the
// end. At the most allowed, the others turn off.
//
// A long list has a box for finding one by name.
//
// Client Component: it opens and closes the list. The page's form keeps the
// choice.

type FeaturedPickerProps = {
  /** e.g. "Products to show". */
  title: string;
  /** What is chosen, for the button and the search box. */
  noun: "categories" | "products";
  choices: WebsiteChoice[];
  chosenSlugs: string[];
  onChange: (slugs: string[]) => void;
  largestCount: number;
  /** Shown when there is nothing to choose from. */
  emptyText: string;
};

/** A longer list than this can be searched. */
const mostWithoutSearch = 12;

// ── Styles ───────────────────────────────────────────────────

const titleStyles = "text-sm font-medium text-foreground";
const countStyles = "mt-1 text-sm text-muted-foreground";

// The chosen ones: small grey labels with their place, wrapping.
const chosenListStyles = "mt-3 flex flex-wrap gap-2";
const chosenStyles =
  "flex min-h-8 items-center gap-2 rounded-lg bg-muted px-3 text-sm text-foreground";
const placeStyles = "font-semibold text-primary tabular-nums";

const buttonSpacing = "mt-3";

// The full list: a light edge, and it scrolls inside when long.
const panelStyles = "mt-3 rounded-xl border border-border p-4";
const listStyles = "grid max-h-80 gap-x-6 overflow-y-auto sm:grid-cols-2";
const listUnderSearch = "mt-3";

export function FeaturedPicker({
  title,
  noun,
  choices,
  chosenSlugs,
  onChange,
  largestCount,
  emptyText,
}: FeaturedPickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const panelId = useId();

  // Only those still in the store, and only as many as customers see: another
  // design may have had room for more.
  const chosen = chosenSlugs
    .flatMap((slug) => choices.find((choice) => choice.slug === slug) ?? [])
    .slice(0, largestCount);
  const chosenNow = chosen.map(({ slug }) => slug);
  const isFull = chosen.length >= largestCount;

  const canSearch = choices.length > mostWithoutSearch;
  const wanted = search.trim().toLowerCase();
  const listed = choices.filter(({ name }) => name.toLowerCase().includes(wanted));

  function toggle(slug: string) {
    if (chosenNow.includes(slug)) {
      onChange(chosenNow.filter((other) => other !== slug));
    } else {
      onChange([...chosenNow, slug]);
    }
  }

  if (choices.length === 0) {
    return (
      <div>
        <p className={titleStyles}>{title}</p>
        <p className={countStyles}>{emptyText}</p>
      </div>
    );
  }

  return (
    <fieldset>
      <legend className={titleStyles}>{title}</legend>
      <p role="status" className={countStyles}>
        {chosen.length} of {largestCount} chosen.
      </p>

      {chosen.length > 0 && (
        <ol className={chosenListStyles}>
          {chosen.map(({ slug, name }, index) => (
            <li key={slug} className={chosenStyles}>
              <span aria-hidden="true" className={placeStyles}>
                {index + 1}
              </span>
              {name}
            </li>
          ))}
        </ol>
      )}

      <Button
        variant="outline"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen(!isOpen)}
        className={buttonSpacing}
      >
        {isOpen ? "Close the list" : `Choose ${noun}`}
      </Button>

      <div id={panelId} hidden={!isOpen} className={panelStyles}>
        {canSearch && (
          <Input
            label={`Find ${noun}`}
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            // Enter would save the whole page.
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
              }
            }}
          />
        )}
        <div className={canSearch ? `${listStyles} ${listUnderSearch}` : listStyles}>
          {listed.map(({ slug, name }) => (
            <Checkbox
              key={slug}
              label={name}
              checked={chosenNow.includes(slug)}
              disabled={isFull && !chosenNow.includes(slug)}
              onChange={() => toggle(slug)}
            />
          ))}
          {listed.length === 0 && (
            <p className={countStyles}>Nothing here has &ldquo;{search.trim()}&rdquo; in its name.</p>
          )}
        </div>
      </div>
    </fieldset>
  );
}
