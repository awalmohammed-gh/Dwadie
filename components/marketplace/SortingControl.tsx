"use client";

// The "Sort by" choice above the product grid (4.21): a 44px outlined select
// with three short options.
//
// A new component rather than the approved Select (SC1): Select is 48px tall
// with its label above, for forms. This is a compact toolbar control with its
// label beside it. Select is unchanged.
//
// Client Component (SC4): it reports the choice to the page.

import { useId } from "react";
import { ChevronDown } from "lucide-react";
import type { ProductSort } from "@/lib/types";

type SortingControlProps = {
  /** The order in use now. */
  value: ProductSort;
  /** Runs with the new order when the shopper picks one. */
  onSortChange: (sort: ProductSort) => void;
  /** For layout only (outer spacing). */
  className?: string;
};

// The choices (SC2): only orders the data supports. There is no "Newest" or
// "Best rated", because products have no dates or ratings yet.
// "Recommended" keeps the list's own order.
//
// Short labels (SC3): "Lowest price" rather than "Price: low to high", so the
// filter button, "Sort by" and the select fit on one row at 360px.
const sortOptions: { value: ProductSort; label: string }[] = [
  { value: "recommended", label: "Recommended" },
  { value: "price-low-high", label: "Lowest price" },
  { value: "price-high-low", label: "Highest price" },
];

// ── Styles ───────────────────────────────────────────────────

// Label and select on one row, 8px apart.
const rowStyles = "flex items-center gap-2";

// "Sort by" (SC1): 14px muted, never wrapping.
const labelStyles = "shrink-0 text-sm text-muted-foreground whitespace-nowrap";

// The select (SC1): 44px tall, 10px corners, grey outline, white inside, our
// own chevron on the right. 16px text on phones (stops iPhone zoom), 14px
// from 768px. Focus is the dark green border and ring, like the approved Select.
const selectStyles =
  "h-11 cursor-pointer appearance-none rounded-control border border-input bg-surface " +
  "pr-9 pl-3 text-base font-medium text-foreground md:text-sm " +
  "transition-colors duration-150 hover:border-muted-foreground " +
  "focus-visible:border-primary focus-visible:outline-offset-0";

// The chevron, over the select's right end. pointer-events-none lets clicks
// reach the select.
const chevronStyles =
  "pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground";

// ── Component ────────────────────────────────────────────────

// The sort order for a chosen option's value, or "recommended" if unknown.
function sortFromValue(value: string): ProductSort {
  const option = sortOptions.find((choice) => choice.value === value);
  if (option === undefined) {
    return "recommended";
  }
  return option.value;
}

export function SortingControl({ value, onSortChange, className }: SortingControlProps) {
  const selectId = useId();
  const rowClasses = [rowStyles, className].filter(Boolean).join(" ");

  return (
    <div className={rowClasses}>
      <label htmlFor={selectId} className={labelStyles}>
        Sort by
      </label>
      <div className="relative">
        <select
          id={selectId}
          value={value}
          onChange={(event) => onSortChange(sortFromValue(event.target.value))}
          className={selectStyles}
        >
          {sortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown aria-hidden="true" className={chevronStyles} />
      </div>
    </div>
  );
}
