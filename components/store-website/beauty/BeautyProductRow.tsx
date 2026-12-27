import { StoreAskPanel } from "@/components/store-website/StoreAskPanel";
import { BeautyProductCard } from "@/components/store-website/beauty/BeautyProductCard";
import type { StoreProductCard } from "@/lib/types";

// One row of products in a Beauty store (17.35), used by the homepage, the
// product page and the shopping bag. Phones and tablets swipe through it; from
// 1024px the cards share the full width, as one or two do at every size.
//
// Server Component: the cards themselves run in the browser.

type BeautyProductRowProps = {
  /** What screen readers call the row, e.g. "New arrivals". */
  label: string;
  cards: StoreProductCard[];
  storeSlug: string;
  /** "framed" cards are for the store's colour (BeautyOffers). */
  look?: "open" | "framed";
  areNew?: boolean;
  /** Opens a WhatsApp chat with the store. When given, an invitation to ask
      stands beside a product that is alone in the row (17.37). */
  askHref?: string;
  /** For layout only (outer spacing). */
  className?: string;
};

const mostAcross = 5;

/** One or two cards share the full width at every size, with no swiping. */
const mostSideBySide = 2;

// ── Styles ───────────────────────────────────────────────────

// relative keeps the prices' hidden words ("was") inside the row, so they
// can't widen the page. The row reaches both edges of a phone's screen.
const rowStyles =
  "relative -mx-4 snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-1 " +
  "[scrollbar-width:none] sm:-mx-5 sm:scroll-px-5 sm:gap-4 sm:px-5 lg:mx-0 lg:grid lg:gap-5 " +
  "lg:overflow-visible lg:px-0 lg:pb-0";
const framedEdges = "sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:gap-4";
const itemStyles =
  "w-[62%] max-w-64 min-w-44 shrink-0 snap-start sm:w-[38%] md:w-[30%] lg:w-auto lg:max-w-none lg:min-w-0";

const sideBySideStyles = "grid grid-cols-2";
const sideBySideItem = "min-w-0";

// From 1024px, by how many cards there are. One or two cards are
// wide, so their photos are lower.
const columnsByCount: Record<number, string> = {
  1: "lg:grid-cols-2 lg:[&_[data-photo]]:aspect-[8/5]",
  2: "lg:grid-cols-2 lg:[&_[data-photo]]:aspect-[8/5]",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
};

const photoSizes = "(min-width: 1024px) 300px, 256px";

export function BeautyProductRow({
  label,
  cards,
  storeSlug,
  look = "open",
  areNew = false,
  askHref,
  className = "",
}: BeautyProductRowProps) {
  const shown = cards.slice(0, mostAcross);
  const edges = look === "framed" ? framedEdges : "";
  const sideBySide = shown.length <= mostSideBySide;
  const rowLayout = sideBySide ? `${rowStyles} ${sideBySideStyles}` : `${rowStyles} flex`;
  const itemLayout = sideBySide ? sideBySideItem : itemStyles;

  return (
    <ul
      role="list"
      aria-label={label}
      className={`${rowLayout} ${edges} ${columnsByCount[shown.length] ?? ""} ${className}`}
    >
      {shown.map((card) => (
        <li key={card.slug} className={itemLayout}>
          <BeautyProductCard
            card={card}
            storeSlug={storeSlug}
            imageSizes={photoSizes}
            look={look}
            isNew={areNew}
          />
        </li>
      ))}
      {askHref !== undefined && shown.length === 1 && (
        <li className={itemLayout}>
          <StoreAskPanel whatsAppHref={askHref} />
        </li>
      )}
    </ul>
  );
}
