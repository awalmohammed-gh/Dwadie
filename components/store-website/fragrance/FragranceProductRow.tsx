import { StoreAskPanel } from "@/components/store-website/StoreAskPanel";
import { FragranceProductCard } from "@/components/store-website/fragrance/FragranceProductCard";
import type { StoreProductCard } from "@/lib/types";

// One row of products in a Fragrance store, used by the homepage, the product
// page and the shopping bag. Phones and tablets swipe through it; on wider
// screens the cards share the full width, up to six of them.
//
// Server Component: the cards themselves run in the browser.

type FragranceProductRowProps = {
  /** What screen readers call the row, e.g. "Bestsellers". */
  label: string;
  cards: StoreProductCard[];
  storeSlug: string;
  /** Opens a WhatsApp chat with the store. When given, an invitation to ask
      stands beside a product that is alone in the row. */
  askHref?: string;
  /** For layout only (outer spacing). */
  className?: string;
};

const mostInRow = 6;

/** Two cards, or one and the invitation, share the full width with no swiping. */
const mostSideBySide = 2;

// ── Styles ───────────────────────────────────────────────────

// relative keeps the prices' hidden words ("was") inside the row, so they
// can't widen the page. The row reaches both edges of the screen.
const swipeStyles =
  "relative -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-1 " +
  "[scrollbar-width:none] sm:-mx-5 sm:scroll-px-5 sm:gap-4 sm:px-5";
const swipeItemStyles =
  "w-[58%] max-w-60 min-w-40 shrink-0 snap-start sm:w-[36%] md:w-[27%] lg:w-52";

const sideBySideStyles =
  "grid grid-cols-2 gap-3 sm:gap-4 lg:[&_[data-photo]]:aspect-[8/5]";

// One card alone keeps the size it has in a row of four.
const aloneStyles = "grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4";

// Up to four share the row from 1024px, five and six from 1280px.
const fullFromLaptop =
  "lg:mx-0 lg:grid lg:overflow-visible lg:px-0 lg:pb-0 " +
  "lg:[&>li]:w-auto lg:[&>li]:max-w-none lg:[&>li]:min-w-0";
const fullFromDesktop =
  "lg:-mx-8 lg:scroll-px-8 lg:px-8 xl:mx-0 xl:grid xl:overflow-visible xl:px-0 xl:pb-0 " +
  "xl:[&>li]:w-auto xl:[&>li]:max-w-none xl:[&>li]:min-w-0";
const columnsByCount: Record<number, string> = {
  3: `${fullFromLaptop} lg:grid-cols-3`,
  4: `${fullFromLaptop} lg:grid-cols-4`,
  5: `${fullFromDesktop} xl:grid-cols-5`,
  6: `${fullFromDesktop} xl:grid-cols-6`,
};

const photoSizes = "(min-width: 1024px) 300px, 240px";

function layoutFor(cardCount: number, hasInvitation: boolean): string {
  if (cardCount === 1 && !hasInvitation) {
    return aloneStyles;
  }
  if (cardCount <= mostSideBySide) {
    return sideBySideStyles;
  }
  return `${swipeStyles} ${columnsByCount[cardCount] ?? ""}`;
}

export function FragranceProductRow({
  label,
  cards,
  storeSlug,
  askHref,
  className = "",
}: FragranceProductRowProps) {
  const shown = cards.slice(0, mostInRow);
  const isSideBySide = shown.length <= mostSideBySide;
  const hasInvitation = askHref !== undefined && shown.length === 1;

  return (
    <ul role="list" aria-label={label} className={`${layoutFor(shown.length, hasInvitation)} ${className}`}>
      {shown.map((card) => (
        <li key={card.slug} className={isSideBySide ? "min-w-0" : swipeItemStyles}>
          <FragranceProductCard card={card} storeSlug={storeSlug} imageSizes={photoSizes} />
        </li>
      ))}
      {hasInvitation && (
        <li className="min-w-0">
          <StoreAskPanel whatsAppHref={askHref} />
        </li>
      )}
    </ul>
  );
}
