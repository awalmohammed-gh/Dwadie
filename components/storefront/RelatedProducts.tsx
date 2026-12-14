import { ProductGrid } from "@/components/marketplace/ProductGrid";
import type { MarketplaceProduct } from "@/lib/types";

// "More from Ama's Fashion" under a product (10.25, SV17): other products
// from the same store in the approved ProductGrid (4.16) and ProductCard
// (4.15), unchanged. With none to show, the whole section is left out
// rather than showing an empty state.
//
// No "use client" of its own: the page that places this passes the
// function to run on add.

type RelatedProductsProps = {
  /** The other products, as the card shows them (toProductCard). */
  products: MarketplaceProduct[];
  /** The store's name, for the heading. */
  storeName: string;
  /** Called with the product when its add to cart button is tapped. */
  onAddProduct: (product: MarketplaceProduct) => void;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// 20px bold heading, 24px from 640px, 16px above the grid.
const headingStyles =
  "font-heading text-xl font-bold tracking-[-0.01em] text-foreground sm:text-2xl";
const gridSpacing = "mt-4";

export function RelatedProducts({
  products,
  storeName,
  onAddProduct,
  className,
}: RelatedProductsProps) {
  if (products.length === 0) {
    return null;
  }

  const heading = `More from ${storeName}`;

  return (
    <section aria-label={heading} className={className}>
      <h2 className={headingStyles}>{heading}</h2>
      <ProductGrid
        products={products}
        label={heading}
        onAddProduct={onAddProduct}
        className={gridSpacing}
      />
    </section>
  );
}
