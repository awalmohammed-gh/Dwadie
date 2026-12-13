"use client";

// Preview only, not part of the component library.
// A Client Component because the sidebar reports every change with a
// function. It keeps the filters here, as the marketplace page does, and
// works out the counts from the 10 sample products with the same rules
// (lib/marketplace-filters.ts).

import { useState } from "react";
import { FilterSidebar } from "@/components/marketplace/FilterSidebar";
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

// No category, location or search: every sample product counts.
const noChoices: MarketplaceChoices = {
  category: allCategories,
  location: allOfGhana,
  query: "",
};

export function FilterSidebarPreview() {
  const [filters, setFilters] = useState<MarketplaceFilters>(emptyFilters);
  const products = sampleMarketplaceProducts;
  const shownCount = findProducts(products, noChoices, filters, "recommended").length;

  return (
    <>
      <h3 className="mt-6 text-sm font-semibold text-foreground">
        Change any filter: the counts and the total update
      </h3>
      <div className="mt-3 flex flex-wrap items-start gap-6">
        <FilterSidebar
          filters={filters}
          onFiltersChange={setFilters}
          businessOptions={countBusinesses(products, noChoices, filters)}
          availableCount={countAvailable(products, noChoices, filters)}
          activeCount={countActiveFilters(filters)}
          onClearAll={() => setFilters(emptyFilters)}
        />
        <p className="text-sm text-muted-foreground">
          {shownCount} of {products.length} sample products match.
        </p>
      </div>
    </>
  );
}
