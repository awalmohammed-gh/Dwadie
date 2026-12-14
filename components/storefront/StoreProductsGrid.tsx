import { ProductGrid } from "@/components/marketplace/ProductGrid";
import type { MarketplaceProduct } from "@/lib/types";

// The store's products in rows (10.14, SV9): the approved ProductGrid (4.16)
// and ProductCard (4.15), unchanged. Each card opens its product page; its
// add to cart button runs onAddProduct. With nothing to show it uses the
// grid's approved empty state, worded for one store.
//
// No "use client" of its own: the page that places this passes the
// function to run on add.

type StoreProductsGridProps = {
  /** The products to show, as the card shows them (toProductCard). */
  products: MarketplaceProduct[];
  /** The store's name, for screen readers: "Ama's Fashion products". */
  storeName: string;
  /** Called with the product when its add to cart button is tapped. */
  onAddProduct: (product: MarketplaceProduct) => void;
  /** For layout only (outer spacing). */
  className?: string;
};

export function StoreProductsGrid({
  products,
  storeName,
  onAddProduct,
  className,
}: StoreProductsGridProps) {
  return (
    <ProductGrid
      products={products}
      label={`${storeName} products`}
      onAddProduct={onAddProduct}
      emptyTitle="No products match"
      emptyDescription="Try another category, or clear the search."
      className={className}
    />
  );
}
