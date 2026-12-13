import { ShoppingBag } from "lucide-react";
import { ProductCard } from "@/components/marketplace/ProductCard";
import { EmptyState } from "@/components/ui/EmptyState";
import type { MarketplaceProduct } from "@/lib/types";

// The product cards in rows (4.16): 2 across on phones, 3 on tablets, 4 from
// 1024px and 5 from 1280px, with 16px gaps.
//
// Server Component (PG4): no state. With no products it shows the approved
// EmptyState instead of an empty space (PG3).

type ProductGridProps = {
  products: MarketplaceProduct[];
  /** What screen readers call the list, e.g. "Fashion" or "Search results".
      Defaults to "Products". */
  label?: string;
  /** Called with the product when its add to cart button is tapped. */
  onAddProduct?: (product: MarketplaceProduct) => void;
  /** The empty state's heading. Defaults to "No products found". */
  emptyTitle?: string;
  /** The empty state's sentence. Defaults to "Try another category or search." */
  emptyDescription?: string;
  /** The empty state's heading level, to fit the page. Defaults to 2. */
  emptyHeadingLevel?: 2 | 3;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// Columns (PG1): 2 on phones, 3 from 768px, 4 from 1024px, 5 from 1280px.
// 16px gaps both ways. Grid rows stretch every card to the row's height, so
// the cards' buttons line up (PC2).
const gridStyles =
  "grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5";

// How wide each photo is shown, so a small enough file loads (PG2): half the
// screen on phones, a third from 768px, a quarter from 1024px, and at most
// 240px from 1280px. Matches the columns above.
const photoSizes =
  "(min-width: 1280px) 240px, (min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw";

// ── Component ────────────────────────────────────────────────

export function ProductGrid({
  products,
  label = "Products",
  onAddProduct,
  emptyTitle = "No products found",
  emptyDescription = "Try another category or search.",
  emptyHeadingLevel = 2,
  className,
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <EmptyState
        icon={<ShoppingBag />}
        title={emptyTitle}
        description={emptyDescription}
        headingLevel={emptyHeadingLevel}
        className={className}
      />
    );
  }

  const gridClasses = [gridStyles, className].filter(Boolean).join(" ");

  // role="list" keeps the list announced in Safari, which drops it when the
  // bullets are removed. Screen readers hear "Products, list, 10 items".
  return (
    <ul role="list" aria-label={label} className={gridClasses}>
      {products.map((product) => {
        // Only pass a function when there is one: a page on the server can't
        // hand functions to the browser parts of the card.
        let handleAdd: (() => void) | undefined;
        if (onAddProduct) {
          handleAdd = () => onAddProduct(product);
        }

        return (
          <li key={product.id}>
            <ProductCard
              product={product}
              href={product.href}
              onAdd={handleAdd}
              imageSizes={photoSizes}
            />
          </li>
        );
      })}
    </ul>
  );
}
