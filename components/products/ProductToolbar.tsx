import { RotateCcw } from "lucide-react";
import { ProductAvailabilityFilter } from "@/components/products/ProductAvailabilityFilter";
import { ProductCategoryFilter } from "@/components/products/ProductCategoryFilter";
import { ProductSearchInput } from "@/components/products/ProductSearchInput";
import { ProductStatusFilter } from "@/components/products/ProductStatusFilter";
import type {
  ProductAvailabilityFilterValue,
  ProductStatusFilterValue,
} from "@/lib/types";

// 8.6 ProductToolbar: Horizontal approved controls with responsive wrapping.

type ProductToolbarProps = {
  query: string;
  onQueryChange: (query: string) => void;
  category: string;
  onCategoryChange: (category: string) => void;
  status: ProductStatusFilterValue;
  onStatusChange: (status: ProductStatusFilterValue) => void;
  availability: ProductAvailabilityFilterValue;
  onAvailabilityChange: (availability: ProductAvailabilityFilterValue) => void;
  onResetFilters?: () => void;
};

export function ProductToolbar({
  query,
  onQueryChange,
  category,
  onCategoryChange,
  status,
  onStatusChange,
  availability,
  onAvailabilityChange,
  onResetFilters,
}: ProductToolbarProps) {
  const hasActiveFilters =
    query.trim() !== "" ||
    category !== "all" ||
    status !== "all" ||
    availability !== "all";

  return (
    <div className="flex flex-wrap items-center gap-3">
      <ProductSearchInput
        value={query}
        onChange={onQueryChange}
        className="w-full sm:max-w-xs sm:flex-1"
      />

      <div className="flex w-full flex-wrap items-center gap-2.5 sm:w-auto">
        <ProductCategoryFilter
          value={category}
          onChange={onCategoryChange}
          className="flex-1 sm:flex-initial"
        />
        <ProductStatusFilter
          value={status}
          onChange={onStatusChange}
          className="flex-1 sm:flex-initial"
        />
        <ProductAvailabilityFilter
          value={availability}
          onChange={onAvailabilityChange}
          className="flex-1 sm:flex-initial"
        />

        {hasActiveFilters && onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex h-11 items-center justify-center gap-1.5 rounded-control px-3 text-sm font-semibold text-primary transition-colors hover:bg-muted"
          >
            <RotateCcw aria-hidden="true" className="size-4" />
            Reset
          </button>
        )}
      </div>
    </div>
  );
}
