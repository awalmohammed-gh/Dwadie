import { ShoppingBag } from "lucide-react";
import { StoreProductCard } from "@/components/store-website/StoreProductCard";
import { EmptyState } from "@/components/ui/EmptyState";
import type { StoreLayoutStyle, StoreProductCard as CardData } from "@/lib/types";

// A store website's products in rows (16.18, 16.56), the same for every
// store:
//
//   phones       2 across
//   from 768px   3 across (tablets)
//   from 1024px  4 across (laptops)
//   from 1280px  5 across (desktops)
//
// 16px gaps, 24px from 1024px (VS18). With nothing to show, the approved
// EmptyState.
//
// oneRow (the homepage's featured products): products that would start a
// second row are hidden at that width, so the section is always one full
// row. On phones two rows of two show.
//
// Server Component: the cards themselves run in the browser.

type StoreProductGridProps = {
  cards: CardData[];
  storeSlug: string;
  layoutStyle: StoreLayoutStyle;
  /** What screen readers call the list, e.g. "Dresses". */
  label: string;
  /** Show one full row only (see the note at the top). */
  oneRow?: boolean;
  /** The empty state's words. */
  emptyTitle?: string;
  emptyDescription?: string;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// The columns (see the note at the top); 16px gaps, 24px from 1024px.
const gridStyles =
  "grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6 xl:grid-cols-5";

// How wide each photo shows, matching the columns: about a fifth of the
// 1320px page on the widest screens.
const photoSizes =
  "(min-width: 1320px) 240px, (min-width: 1280px) 20vw, (min-width: 1024px) 25vw, " +
  "(min-width: 768px) 33vw, 50vw";

// oneRow: when each product shows, by its place in the list.
//   1st to 3rd  always (phones show the 3rd on their second row)
//   4th         hidden on tablets only, where a row holds three
//   5th         only from 1280px, where a row holds five
//   6th on      never
const oneRowVisibility = ["", "", "", "md:max-lg:hidden", "hidden xl:block"];

export function StoreProductGrid({
  cards,
  storeSlug,
  layoutStyle,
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

  // With oneRow, only as many as the widest row holds.
  let shownCards = cards;
  if (oneRow) {
    shownCards = cards.slice(0, oneRowVisibility.length);
  }

  // role="list": Safari drops the list role when bullets are removed.
  return (
    <ul role="list" aria-label={label} className={gridClasses}>
      {shownCards.map((card, index) => (
        <li key={card.slug} className={oneRow ? oneRowVisibility[index] : undefined}>
          <StoreProductCard
            card={card}
            storeSlug={storeSlug}
            layoutStyle={layoutStyle}
            imageSizes={photoSizes}
          />
        </li>
      ))}
    </ul>
  );
}
