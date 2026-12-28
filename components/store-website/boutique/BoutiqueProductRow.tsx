import { StoreAskPanel } from "@/components/store-website/StoreAskPanel";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { BoutiqueProductCard } from "@/components/store-website/boutique/BoutiqueProductCard";
import { BoutiqueSectionHeader } from "@/components/store-website/boutique/BoutiqueSectionHeader";
import { boutiqueSectionSpacing } from "@/components/store-website/boutique/boutiqueStyles";
import { mostInProductRow } from "@/lib/store-sections";
import type { StoreProductCard } from "@/lib/types";

// One row of products on a Boutique homepage, such as "New arrivals". From
// 1024px it has as many columns as products, up to six, so it is always full.
//
// Beside one or two products there is an invitation to ask on WhatsApp.
//
// Server Component: the cards themselves run in the browser.

type BoutiqueProductRowProps = {
  heading: string;
  headingId: string;
  cards: StoreProductCard[];
  storeSlug: string;
  linkLabel: string;
  linkHref: string;
  /** Opens a WhatsApp chat with the store, if its number can be used. */
  whatsAppHref?: string;
};

// ── Styles ───────────────────────────────────────────────────

const rowStyles = "grid grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-4 md:grid-cols-3 xl:gap-x-5";

const columnsByCount: Record<number, string> = {
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
  6: "lg:grid-cols-6",
};

// Two across, a last product alone on its row is left out. It is one press
// away, behind the link beside the heading.
const loneCardStyles = "max-md:last:odd:not-first:hidden";

/** Where the invitation goes: the rest of the row. */
const askPlaces: Record<number, string> = {
  1: "md:col-span-2",
  2: "max-md:col-span-2",
};

// Six across, the photos are nearly square. In a shorter row they are wide, so
// the row stays as tall.
const squarePhotosFrom = 6;

export function BoutiqueProductRow({
  heading,
  headingId,
  cards,
  storeSlug,
  linkLabel,
  linkHref,
  whatsAppHref,
}: BoutiqueProductRowProps) {
  if (cards.length === 0) {
    return null;
  }

  const shown = cards.slice(0, mostInProductRow.boutique);
  const askPlace = askPlaces[shown.length];

  return (
    <section aria-labelledby={headingId} className={boutiqueSectionSpacing}>
      <StoreContainer>
        <BoutiqueSectionHeader
          heading={heading}
          headingId={headingId}
          linkLabel={linkLabel}
          linkHref={linkHref}
        />

        <ul role="list" className={`${rowStyles} ${columnsByCount[shown.length] ?? ""}`}>
          {shown.map((card) => (
            <li key={card.slug} className={askPlace === undefined ? loneCardStyles : undefined}>
              <BoutiqueProductCard
                card={card}
                storeSlug={storeSlug}
                photoShape={shown.length < squarePhotosFrom ? "wide" : "square"}
                imageSizes={`(min-width: 1024px) ${Math.round(100 / Math.max(shown.length, 3))}vw, (min-width: 768px) 33vw, 50vw`}
              />
            </li>
          ))}
          {whatsAppHref !== undefined && askPlace !== undefined && (
            <li className={askPlace}>
              <StoreAskPanel whatsAppHref={whatsAppHref} />
            </li>
          )}
        </ul>
      </StoreContainer>
    </section>
  );
}
