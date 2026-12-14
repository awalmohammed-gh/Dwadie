import { ShoppingBag } from "lucide-react";
import { StoreProductCard } from "@/components/store-website/StoreProductCard";
import { EmptyState } from "@/components/ui/EmptyState";
import type { StoreLayoutStyle, StoreProductCard as CardData } from "@/lib/types";

// A store website's products in rows (16.18): two across on phones,
// three from 768px, and from 1024px as many as the store's layout style
// says (three or four, 16.3). 16px gaps, 24px from 1024px (VS18). With
// nothing to show, the approved EmptyState.
//
// Server Component: the cards themselves run in the browser.

type StoreProductGridProps = {
  cards: CardData[];
  storeSlug: string;
  layoutStyle: StoreLayoutStyle;
  /** What screen readers call the list, e.g. "Dresses". */
  label: string;
  /** The empty state's words. */
  emptyTitle?: string;
  emptyDescription?: string;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// Two across, three from 768px; 16px gaps, 24px from 1024px.
const gridStyles = "grid grid-cols-2 gap-4 md:grid-cols-3 lg:gap-6";

// The desktop columns, by the layout style.
const desktopColumns: Record<StoreLayoutStyle["desktopColumns"], string> = {
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
};

// How wide each photo shows, matching the columns: about a third or a
// quarter of the 1320px page on large screens.
const photoSizes: Record<StoreLayoutStyle["desktopColumns"], string> = {
  3: "(min-width: 1320px) 400px, (min-width: 768px) 33vw, 50vw",
  4: "(min-width: 1320px) 300px, (min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw",
};

export function StoreProductGrid({
  cards,
  storeSlug,
  layoutStyle,
  label,
  emptyTitle = "No products here yet",
  emptyDescription = "Have a look at the rest of the shop.",
  className,
}: StoreProductGridProps) {
  if (cards.length === 0) {
    return (
      <EmptyState
        icon={<ShoppingBag />}
        title={emptyTitle}
        description={emptyDescription}
        className={className}
      />
    );
  }

  const gridClasses = [gridStyles, desktopColumns[layoutStyle.desktopColumns], className]
    .filter(Boolean)
    .join(" ");

  // role="list": Safari drops the list role when bullets are removed.
  return (
    <ul role="list" aria-label={label} className={gridClasses}>
      {cards.map((card) => (
        <li key={card.slug}>
          <StoreProductCard
            card={card}
            storeSlug={storeSlug}
            layoutStyle={layoutStyle}
            imageSizes={photoSizes[layoutStyle.desktopColumns]}
          />
        </li>
      ))}
    </ul>
  );
}
