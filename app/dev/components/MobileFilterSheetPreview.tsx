"use client";

// Preview only, not part of the component library.
// A Client Component because the button opens the sheet and the sheet's
// filters change state. Works the same as on the marketplace page, with the
// 10 sample products. Best seen at a phone width.

import { useState } from "react";
import { FilterGroups } from "@/components/marketplace/FilterSidebar";
import { MobileFilterButton } from "@/components/marketplace/MobileFilterButton";
import { MobileFilterSheet } from "@/components/marketplace/MobileFilterSheet";
import { allCategories } from "@/components/marketplace/MarketplaceCategories";
import { allOfGhana } from "@/lib/locations";
import {
  countActiveFilters,
  countAvailable,
  countBusinesses,
  emptyFilters,
  findProducts,
  type MarketplaceChoices,
} from "@/lib/marketplace-filters";
import { sampleMarketplaceProducts } from "@/lib/sample-marketplace";
import type { MarketplaceFilters } from "@/lib/types";

const noChoices: MarketplaceChoices = {
  category: allCategories,
  location: allOfGhana,
  query: "",
};

export function MobileFilterSheetPreview() {
  const [filters, setFilters] = useState<MarketplaceFilters>(emptyFilters);
  const [isOpen, setIsOpen] = useState(false);
  const products = sampleMarketplaceProducts;
  const activeCount = countActiveFilters(filters);

  return (
    <>
      <h3 className="mt-6 text-sm font-semibold text-foreground">
        Tap Filters to open the sheet. Close it with ✕, Esc, the dark overlay or
        the main button
      </h3>
      <MobileFilterButton
        activeCount={activeCount}
        expanded={isOpen}
        onClick={() => setIsOpen(true)}
        className="mt-3"
      />

      <MobileFilterSheet
        open={isOpen}
        onClose={() => setIsOpen(false)}
        resultCount={findProducts(products, noChoices, filters, "recommended").length}
        activeCount={activeCount}
        onClearAll={() => setFilters(emptyFilters)}
      >
        <FilterGroups
          filters={filters}
          onFiltersChange={setFilters}
          businessOptions={countBusinesses(products, noChoices, filters)}
          availableCount={countAvailable(products, noChoices, filters)}
        />
      </MobileFilterSheet>
    </>
  );
}
