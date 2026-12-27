"use client";

// The marketplace filters on desktop (4.20, redrawn in 17.44): a 256px white
// panel with a "Filters" heading, "Clear all", and the groups Categories,
// Price, Location, Stores and Availability, built from the approved
// FilterSection (4.19), PriceRangeFilter (4.18) and FilterCheckbox (4.17).
//
// The groups are also exported on their own as FilterGroups, so the mobile
// filter sheet (4.23) shows exactly the same controls (FB4).
//
// Client Component (FB5): the controls report every change. The page keeps
// the filters and passes them back in, so the sidebar and the sheet always agree.

import { useId, useState, type ReactNode } from "react";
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
  /** How many products "In stock" would show. */
  availableCount: number;
  categories?: ReactNode;
  /** The towns, as FilterRadio rows. */
  locations?: ReactNode;
  offers?: ReactNode;
  /** The amounts the price slider stops at. Leave out for no slider. */
  priceStops?: readonly number[];
  /** Adds "Apply" under the prices, instead of filtering straight away. */
  applyPrice?: boolean;
};

// The stores that show before "Show all stores".
const firstStoreCount = 5;

type FilterSidebarProps = FilterGroupsProps & {
  /** How many filters are on. "Clear all" shows only when this is above 0. */
  activeCount: number;
  /** Runs when "Clear all" is pressed. */
  onClearAll: () => void;
  /** For layout and visibility, e.g. "hidden lg:block". */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// The panel (FB1): 256px wide, white, 12px corners, light border, 16px sides.
const panelStyles = "w-64 shrink-0 self-start rounded-xl border border-border bg-surface px-4";

// "Filters" and "Clear all" on one row, a line under them.
const headerStyles =
  "flex min-h-14 items-center justify-between gap-3 border-b border-border";
const showAllStyles =
  "mt-1 inline-flex min-h-9 items-center rounded-xs text-[13px] font-bold text-forest hover:underline pointer-coarse:min-h-11";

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
  locations,
  offers,
  priceStops,
  applyPrice,
}: FilterGroupsProps) {
  const [showAllStores, setShowAllStores] = useState(false);

  // A ticked store always shows, even after the first five.
  let shownStores = businessOptions;
  if (!showAllStores) {
    shownStores = businessOptions.filter(
      ({ name }, index) => index < firstStoreCount || filters.businesses.includes(name),
    );
  }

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
      {categories && <FilterSection title="Categories">{categories}</FilterSection>}

      <FilterSection title="Price (GH₵)">
        <PriceRangeFilter
          range={filters.price}
          onRangeChange={changePrice}
          sliderStops={priceStops}
          applyButton={applyPrice}
        />
      </FilterSection>

      {locations && <FilterSection title="Location">{locations}</FilterSection>}

      <FilterSection title="Stores">
        {shownStores.map((option) => (
          <FilterCheckbox
            key={option.name}
            label={option.name}
            count={option.count}
            checked={filters.businesses.includes(option.name)}
            onChange={(event) => changeBusiness(option.name, event.target.checked)}
          />
        ))}
        {businessOptions.length > firstStoreCount && (
          <button
            type="button"
            aria-expanded={showAllStores}
            onClick={() => setShowAllStores(!showAllStores)}
            className={showAllStyles}
          >
            {showAllStores ? "Show fewer stores" : `Show all ${businessOptions.length} stores`}
          </button>
        )}
      </FilterSection>

      <FilterSection title="Availability">
        <FilterCheckbox
          label="In stock"
          count={availableCount}
          checked={filters.hideOutOfStock}
          onChange={(event) => changeHideOutOfStock(event.target.checked)}
        />
        {offers}
      </FilterSection>
    </>
  );
}

// ── The sidebar ──────────────────────────────────────────────

export function FilterSidebar({
  activeCount,
  onClearAll,
  className,
  ...groupProps
}: FilterSidebarProps) {
  const headingId = useId();
  const panelClasses = [panelStyles, className].filter(Boolean).join(" ");

  return (
    <aside id="catalog-filters" aria-labelledby={headingId} className={panelClasses}>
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
