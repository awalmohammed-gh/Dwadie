import { Package } from "lucide-react";
import { MobileProductRow } from "@/components/products/MobileProductRow";
import { ProductTableHeader } from "@/components/products/ProductTableHeader";
import { ProductTableRow } from "@/components/products/ProductTableRow";
import { Button } from "@/components/ui/Button";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EmptyState } from "@/components/ui/EmptyState";
import type { VendorProduct } from "@/lib/types";

// 8.13 ProductTable: White surface, rounded border, approved headers and rows.

type ProductTableProps = {
  products: VendorProduct[];
  isFiltered?: boolean;
  onResetFilters?: () => void;
  onTogglePublish?: (productId: string) => void;
  onDeleteRequest?: (productId: string) => void;
};

export function ProductTable({
  products,
  isFiltered = false,
  onResetFilters,
  onTogglePublish,
  onDeleteRequest,
}: ProductTableProps) {
  if (products.length === 0) {
    return (
      <div className="rounded-xl border border-border bg-surface p-6">
        <EmptyState
          icon={<Package />}
          title={isFiltered ? "No matching products" : "No products yet"}
          description={
            isFiltered
              ? "Try changing your search text or clearing one of the filters."
              : "Add your first product so customers can browse your storefront and order on WhatsApp."
          }
          action={
            isFiltered && onResetFilters ? (
              <Button variant="outline" onClick={onResetFilters}>
                Clear filters
              </Button>
            ) : (
              <ButtonLink href="/dashboard/products/new">
                Add your first product
              </ButtonLink>
            )
          }
        />
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface">
      {/* Desktop & tablet table */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full min-w-[680px] border-collapse">
          <ProductTableHeader />
          <tbody>
            {products.map((product) => (
              <ProductTableRow
                key={product.id}
                product={product}
                onTogglePublish={onTogglePublish}
                onDeleteRequest={onDeleteRequest}
              />
            ))}
          </tbody>
        </table>
      </div>

      {/* Compact mobile rows (8.14) */}
      <div className="divide-y divide-border md:hidden">
        {products.map((product) => (
          <MobileProductRow
            key={product.id}
            product={product}
            onTogglePublish={onTogglePublish}
            onDeleteRequest={onDeleteRequest}
          />
        ))}
      </div>
    </div>
  );
}
