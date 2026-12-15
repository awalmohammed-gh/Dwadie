import { ShoppingBag } from "lucide-react";
import { StoreProductCard } from "@/components/store-website/StoreProductCard";
import { TechProductCard } from "@/components/store-website/tech/TechProductCard";
import { EmptyState } from "@/components/ui/EmptyState";
import type {
  StoreLayoutStyle,
  StoreProductCard as CardData,
  StoreTemplateId,
} from "@/lib/types";

// A store website's products in responsive rows (16.18, 16.56):
//
//   phones       2 across
//   from 768px   3 across (tablets)
//   from 1024px  4 across (laptops)
//   from 1280px  5 across (wide desktops)
//
// Dispatches each card to the active template's product card component
// (for example TechProductCard on Tech stores, StoreProductCard on Artisan
// stores) so homepage featured grids, Shop, Collections, Search and
// Wishlist pages all share one consistent visual identity.
//
// Server Component: individual product cards run as Client Components.

type StoreProductGridProps = {
  cards: CardData[];
  storeSlug: string;
  layoutStyle: StoreLayoutStyle;
  /** Active template ID so the matching product card design is rendered. */
  templateId?: StoreTemplateId;
  /** Accessible name for the product list, e.g. "Featured products". */
  label: string;
  /** Keep the grid to one full row at every breakpoint (homepage featured row). */
  oneRow?: boolean;
  /** Empty state title and description when `cards` is empty. */
  emptyTitle?: string;
  emptyDescription?: string;
  /** Layout spacing classes only. */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// Responsive 2 -> 3 -> 4 -> 5 column product grid with generous gaps.
const gridStyles =
  "grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6 xl:grid-cols-5";

// Responsive image `sizes` hint matching the column counts above.
const photoSizes =
  "(min-width: 1320px) 240px, (min-width: 1280px) 20vw, (min-width: 1024px) 25vw, " +
  "(min-width: 768px) 33vw, 50vw";

// Responsive visibility classes keeping `oneRow` strictly one full row at
// desktop/tablet breakpoints (two rows of two on mobile phones).
const oneRowVisibility = ["", "", "", "md:max-lg:hidden", "hidden xl:block"];

export function StoreProductGrid({
  cards,
  storeSlug,
  layoutStyle,
  templateId = "artisan",
  label,
  oneRow = false,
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

  const gridClasses = [gridStyles, className].filter(Boolean).join(" ");
  const shownCards = oneRow ? cards.slice(0, oneRowVisibility.length) : cards;

  return (
    <ul role="list" aria-label={label} className={gridClasses}>
      {shownCards.map((card, index) => (
        <li
          key={card.slug}
          className={oneRow ? oneRowVisibility[index] : undefined}
        >
          {templateId === "tech" ? (
            <TechProductCard
              card={card}
              storeSlug={storeSlug}
              imageSizes={photoSizes}
            />
          ) : (
            <StoreProductCard
              card={card}
              storeSlug={storeSlug}
              layoutStyle={layoutStyle}
              imageSizes={photoSizes}
            />
          )}
        </li>
      ))}
    </ul>
  );
}
