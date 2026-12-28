"use client";

// The "Sort by" choice above the product grid (4.21): a 44px outlined select
// with short options.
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
  compactOnMobile?: boolean;
  /** "Sort by:" inside the box, before the choice, for the marketplace
      (17.44). On phones only the choice shows. */
  labelInside?: boolean;
  /** For layout only (outer spacing). */
  className?: string;
};

// The choices (SC2): only orders the data supports. There is no "Newest" or
// "Best rated", because products have no dates or ratings yet.
// "Recommended" keeps the list's own order.
//
const sortOptions: { value: ProductSort; label: string }[] = [
  { value: "recommended", label: "Recommended" },
  { value: "price-low-high", label: "Lowest price" },
  { value: "price-high-low", label: "Highest price" },
  { value: "highest-discount", label: "Highest discount" },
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

// With the label inside, the box is drawn round both, and shows the focus.
const boxStyles =
  "relative flex h-11 min-w-0 items-center rounded-md border border-border bg-surface pl-3 hover:border-forest " +
  "focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-forest";
const boxSelectStyles =
  "h-full min-w-0 flex-1 cursor-pointer appearance-none text-ellipsis bg-transparent pr-9 " +
  "text-base font-semibold text-foreground sm:pl-1.5 md:text-sm focus-visible:outline-none";

// ── Component ────────────────────────────────────────────────

// The sort order for a chosen option's value, or "recommended" if unknown.
function sortFromValue(value: string): ProductSort {
  const option = sortOptions.find((choice) => choice.value === value);
  if (option === undefined) {
    return "recommended";
  }
  return option.value;
}

export function SortingControl({
  value,
  onSortChange,
  compactOnMobile = false,
  labelInside = false,
  className,
}: SortingControlProps) {
  const selectId = useId();
  const rowClasses = [rowStyles, className].filter(Boolean).join(" ");
  const options = sortOptions.map((option) => (
    <option key={option.value} value={option.value}>
      {option.label}
    </option>
  ));

  if (labelInside) {
    return (
      <div className={[boxStyles, className].filter(Boolean).join(" ")}>
        <label htmlFor={selectId} className={`${labelStyles} max-sm:sr-only`}>Sort by:</label>
        <select
          id={selectId}
          value={value}
          onChange={(event) => onSortChange(sortFromValue(event.target.value))}
          className={boxSelectStyles}
        >
          {options}
        </select>
        <ChevronDown aria-hidden="true" className={chevronStyles} />
      </div>
    );
  }

  return (
    <div className={rowClasses}>
      <label htmlFor={selectId} className={compactOnMobile ? `${labelStyles} max-sm:sr-only` : labelStyles}>
        Sort by
      </label>
      <div className={compactOnMobile ? "relative min-w-0 max-sm:w-full" : "relative"}>
        <select
          id={selectId}
          value={value}
          onChange={(event) => onSortChange(sortFromValue(event.target.value))}
          className={compactOnMobile ? `${selectStyles} max-sm:w-full max-[380px]:pr-7 max-[380px]:pl-2 max-[359px]:text-sm` : selectStyles}
        >
          {options}
        </select>
        <ChevronDown aria-hidden="true" className={compactOnMobile ? `${chevronStyles} max-[380px]:right-2` : chevronStyles} />
      </div>
    </div>
  );
}
