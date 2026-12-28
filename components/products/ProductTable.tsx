"use client";

import { Package, SearchX } from "lucide-react";
import { useDashboardHref } from "@/components/dashboard/VendorDashboardProvider";
import { MobileProductRow } from "@/components/products/MobileProductRow";
import { ProductTableHeader } from "@/components/products/ProductTableHeader";
import { ProductTableRow } from "@/components/products/ProductTableRow";
import { Button } from "@/components/ui/Button";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EmptyState } from "@/components/ui/EmptyState";
import type { ProductListActions, VendorProduct } from "@/lib/types";

// The products (8.13, rebuilt in 18.1): a table when there is room for one,
// and otherwise a list. The room is measured on the panel itself (@container),
// because the dashboard's menu takes part of the screen.

type ProductTableProps = {
  products: VendorProduct[];
  selectedIds: ReadonlySet<string>;
  onSelectAll: (selected: boolean) => void;
  actions: ProductListActions;
  /** Clears the search and filters. Left out when none is on, so an empty
      list means the vendor has no products. */
  onReset?: () => void;
};

export function ProductTable({
  products,
  selectedIds,
  onSelectAll,
  actions,
  onReset,
}: ProductTableProps) {
  const dashboardHref = useDashboardHref();
  if (products.length === 0 && onReset !== undefined) {
    return (
      <EmptyState
        icon={<SearchX />}
        title="No products match"
        description="Try other words, or clear the filters to see every product."
        action={
          <Button variant="outline" onClick={onReset}>
            Clear filters
          </Button>
        }
        className="px-4 py-14"
      />
    );
  }

  if (products.length === 0) {
    return (
      <EmptyState
        icon={<Package />}
        title="No products yet"
        description="Add your first product, so customers can find it and order on WhatsApp."
        action={<ButtonLink href={dashboardHref("/products/new")}>Add a product</ButtonLink>}
        className="px-4 py-14"
      />
    );
  }

  const selectedCount = products.filter(({ id }) => selectedIds.has(id)).length;

  return (
    <div className="@container">
      <table className="hidden w-full border-collapse @2xl:table">
        <caption className="sr-only">Your products</caption>
        <ProductTableHeader
          allSelected={selectedCount === products.length}
          someSelected={selectedCount > 0 && selectedCount < products.length}
          onSelectAll={onSelectAll}
        />
        <tbody>
          {products.map((product) => (
            <ProductTableRow
              key={product.id}
              product={product}
              isSelected={selectedIds.has(product.id)}
              actions={actions}
            />
          ))}
        </tbody>
      </table>

      <ul role="list" aria-label="Your products" className="divide-y divide-border @2xl:hidden">
        {products.map((product) => (
          <MobileProductRow
            key={product.id}
            product={product}
            isSelected={selectedIds.has(product.id)}
            actions={actions}
          />
        ))}
      </ul>
    </div>
  );
}
