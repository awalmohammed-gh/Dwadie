"use client";

// The marketplace filters on desktop (4.20): a 256px white panel with a
// "Filters" heading, "Clear all", and three groups: Price, Availability and
// Business, built from the approved FilterSection (4.19), PriceRangeFilter
// (4.18) and FilterCheckbox (4.17).
//
// The groups are also exported on their own as FilterGroups, so the mobile
// filter sheet (4.23) shows exactly the same controls (FB4).
//
// Client Component (FB5): the controls report every change. The page keeps
// the filters and passes them back in, so the sidebar and the sheet always agree.
//
// No category group (FB2): the category pills above the grid (4.8) already
// choose the category, and two places for one choice could disagree.

import { useId, type ReactNode } from "react";
import { FilterCheckbox } from "@/components/marketplace/FilterCheckbox";
import { FilterSection } from "@/components/marketplace/FilterSection";
import { PriceRangeFilter } from "@/components/marketplace/PriceRangeFilter";
import type { BusinessOption } from "@/lib/marketplace-filters";
import type { MarketplaceFilters, PriceRange } from "@/lib/types";

type FilterGroupsProps = {
  /** The filters in use now. */
  filters: MarketplaceFilters;
  /** Runs with the whole new set of filters after any change. */
  onFiltersChange: (filters: MarketplaceFilters) => void;
  /** Every business, with how many of its products would show. */
  businessOptions: BusinessOption[];
  /** How many products "Hide out of stock" would show. */
  availableCount: number;
  categories?: ReactNode;
  offers?: ReactNode;
};

type FilterSidebarProps = FilterGroupsProps & {
  /** How many filters are on. "Clear all" shows only when this is above 0. */
  activeCount: number;
  /** Runs when "Clear all" is pressed. */
  onClearAll: () => void;
  /** For layout and visibility, e.g. "hidden lg:block". */
  className?: string;
  compact?: boolean;
};

// ── Styles ───────────────────────────────────────────────────

// The panel (FB1): 256px wide, white, 12px corners, light border, 16px sides.
const panelStyles = "w-64 shrink-0 rounded-xl border border-border bg-surface px-4";

// "Filters" and "Clear all" on one row, a line under them.
const headerStyles =
  "flex min-h-14 items-center justify-between gap-3 border-b border-border";

// "Filters" (FB1): 16px semibold heading font.
const headingStyles = "font-heading text-base font-semibold text-foreground";

// "Clear all" (FB3): a 14px dark green text button, underlined on hover.
// The 44px tall tap area keeps it easy to hit.
const clearButtonStyles =
  "-mr-2 inline-flex min-h-11 items-center rounded-control px-2 text-sm font-medium " +
  "text-primary hover:underline";

// ── The groups ───────────────────────────────────────────────

export function FilterGroups({
  filters,
  onFiltersChange,
  businessOptions,
  availableCount,
  categories,
  offers,
}: FilterGroupsProps) {
  function changePrice(price: PriceRange) {
    onFiltersChange({ ...filters, price });
  }

  function changeHideOutOfStock(hideOutOfStock: boolean) {
    onFiltersChange({ ...filters, hideOutOfStock });
  }

  // Ticking adds the business to the list; unticking takes it out.
  function changeBusiness(name: string, ticked: boolean) {
    const others = filters.businesses.filter((business) => business !== name);
    let businesses = others;
    if (ticked) {
      businesses = [...others, name];
    }
    onFiltersChange({ ...filters, businesses });
  }

  return (
    <>
      <FilterSection title="Price">
        <PriceRangeFilter range={filters.price} onRangeChange={changePrice} />
      </FilterSection>

      {categories && <FilterSection title="Categories">{categories}</FilterSection>}

      <FilterSection title="Availability">
        <FilterCheckbox
          label="Hide out of stock"
          count={availableCount}
          checked={filters.hideOutOfStock}
          onChange={(event) => changeHideOutOfStock(event.target.checked)}
        />
      </FilterSection>

      {offers && <FilterSection title="Offers">{offers}</FilterSection>}

      <FilterSection title="Business">
        {businessOptions.map((option) => (
          <FilterCheckbox
            key={option.name}
            label={option.name}
            count={option.count}
            checked={filters.businesses.includes(option.name)}
            onChange={(event) => changeBusiness(option.name, event.target.checked)}
          />
        ))}
      </FilterSection>
    </>
  );
}

// ── The sidebar ──────────────────────────────────────────────

export function FilterSidebar({
  activeCount,
  onClearAll,
  className,
  compact = false,
  ...groupProps
}: FilterSidebarProps) {
  const headingId = useId();
  const panelClasses = [panelStyles, compact && "w-60!", className].filter(Boolean).join(" ");

  return (
    <aside aria-labelledby={headingId} className={panelClasses}>
      <div className={headerStyles}>
        <h2 id={headingId} className={headingStyles}>
          Filters
        </h2>
        {activeCount > 0 && (
          <button type="button" onClick={onClearAll} className={clearButtonStyles}>
            Clear all
          </button>
        )}
      </div>

      <FilterGroups {...groupProps} />
    </aside>
  );
}
