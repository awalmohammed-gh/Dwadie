"use client";

import { RotateCcw } from "lucide-react";
import { useVendorCategories } from "@/components/categories/useVendorCategories";
import { ProductListSelect } from "@/components/products/ProductListSelect";
import { ProductSearchInput } from "@/components/products/ProductSearchInput";
import { useVendorProducts } from "@/components/products/useVendorProducts";
import type { ProductFilters, ProductOrder } from "@/lib/product-list";

// Finding and sorting products (8.6, rebuilt in 18.1): the search, the
// category, the stock and the order. The status has its own row above
// (ProductStatusTabs).

type ProductToolbarProps = {
  filters: ProductFilters;
  onFiltersChange: (changed: Partial<ProductFilters>) => void;
  order: ProductOrder;
  onOrderChange: (order: ProductOrder) => void;
  /** Clears the search and filters. Left out when none is on. */
  onReset?: () => void;
};

const stockOptions: { value: ProductFilters["stock"]; label: string }[] = [
  { value: "all", label: "Any stock" },
  { value: "in", label: "In stock" },
  { value: "low", label: "Low stock" },
  { value: "out", label: "Out of stock" },
];

const orderOptions: { value: ProductOrder; label: string }[] = [
  { value: "newest", label: "Newest first" },
  { value: "updated", label: "Last updated" },
  { value: "name", label: "Name, A to Z" },
  { value: "lowest-price", label: "Lowest price" },
  { value: "highest-price", label: "Highest price" },
  { value: "lowest-stock", label: "Least stock first" },
];

// ── Styles ───────────────────────────────────────────────────

// The room is measured on the panel (@container), as in the table. With
// plenty, everything is in one row. With less, the search has a row of its
// own, above the three choices. On phones the category has a row too.
const panelStyles = "@container border-b border-border";
const rowStyles = "flex flex-col gap-2.5 p-3 sm:p-4 @4xl:flex-row";
const searchRowStyles = "flex min-w-0 gap-1.5 @4xl:flex-1";
const choicesStyles = "grid grid-cols-2 gap-2.5 @lg:grid-cols-3 @4xl:w-[32rem]";
const categoryStyles = "col-span-2 @lg:col-span-1";

const resetStyles =
  "inline-flex h-11 shrink-0 items-center gap-1.5 rounded-control px-3 text-sm font-semibold " +
  "text-primary transition-colors duration-150 hover:bg-muted";

export function ProductToolbar({
  filters,
  onFiltersChange,
  order,
  onOrderChange,
  onReset,
}: ProductToolbarProps) {
  const { categories } = useVendorCategories();
  const { products } = useVendorProducts();
  const categoryOptions = [
    { value: "all", label: "All categories" },
    ...categories.map(({ name }) => ({ value: name, label: name })),
  ];
  // Deleting a category leaves its products without one.
  if (filters.category === "" || products.some(({ category }) => category === "")) {
    categoryOptions.push({ value: "", label: "No category yet" });
  }

  return (
    <div className={panelStyles}>
      <div className={rowStyles}>
        <div className={searchRowStyles}>
          <ProductSearchInput
            value={filters.query}
            onChange={(query) => onFiltersChange({ query })}
            className="flex-1"
          />
          {onReset !== undefined && (
            <button type="button" onClick={onReset} className={resetStyles}>
              <RotateCcw aria-hidden="true" className="size-4" />
              Clear
              <span className="sr-only"> filters</span>
            </button>
          )}
        </div>

        <div className={choicesStyles}>
          <ProductListSelect
            label="Filter by category"
            value={filters.category}
            options={categoryOptions}
            onChange={(category) => onFiltersChange({ category })}
            className={categoryStyles}
          />
          <ProductListSelect
            label="Filter by stock"
            value={filters.stock}
            options={stockOptions}
            onChange={(stock) => onFiltersChange({ stock })}
          />
          <ProductListSelect
            label="Sort products"
            value={order}
            options={orderOptions}
            onChange={onOrderChange}
          />
        </div>
      </div>
    </div>
  );
}
