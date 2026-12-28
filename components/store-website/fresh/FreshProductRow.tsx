import { StoreAskPanel } from "@/components/store-website/StoreAskPanel";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { FreshProductCard } from "@/components/store-website/fresh/FreshProductCard";
import { FreshSectionHeader } from "@/components/store-website/fresh/FreshSectionHeader";
import { freshShelvesStyles } from "@/components/store-website/fresh/freshStyles";
import { mostInProductRow } from "@/lib/store-sections";
import type { StoreProductCard } from "@/lib/types";

// One row of products on a Fresh homepage (17.61), such as "New arrivals" or one
// of the vendor's own groups. From 1024px it has as many columns as products,
// up to five, so it is always full.
//
// Beside one or two products there is an invitation to ask on WhatsApp.
//
// Server Component: the cards themselves run in the browser.

type FreshProductRowProps = {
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

const rowStyles = `${freshShelvesStyles} mt-3 md:grid-cols-3 lg:mt-5`;
const columnsByCount: Record<number, string> = {
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
};

// A product that would stand alone on a second line is left out. It is one
// press away, behind the link beside the heading.
const cardStyles = "max-md:last:odd:not-first:hidden md:max-lg:nth-[n+4]:hidden";

/** Where the invitation goes: the rest of the row. */
const askStyles = "px-1.5 sm:px-2 [&_a]:rounded-md";
const askPlaces: Record<number, string> = {
  1: "md:col-span-2",
  2: "max-md:col-span-2",
};

const photoSizes = "(min-width: 1320px) 400px, (min-width: 768px) 33vw, 50vw";

export function FreshProductRow({
  heading,
  headingId,
  cards,
  storeSlug,
  linkLabel,
  linkHref,
  whatsAppHref,
}: FreshProductRowProps) {
  if (cards.length === 0) {
    return null;
  }

  const shown = cards.slice(0, mostInProductRow.fresh);
  const askPlace = askPlaces[shown.length];

  return (
    <section aria-labelledby={headingId}>
      <StoreContainer>
        <FreshSectionHeader
          id={headingId}
          heading={heading}
          link={{ label: linkLabel, href: linkHref }}
        />
        <ul
          role="list"
          aria-labelledby={headingId}
          className={`${rowStyles} ${columnsByCount[shown.length] ?? ""}`}
        >
          {shown.map((card) => (
            <li key={card.slug} className={cardStyles}>
              <FreshProductCard card={card} storeSlug={storeSlug} imageSizes={photoSizes} />
            </li>
          ))}
          {whatsAppHref !== undefined && askPlace !== undefined && (
            <li className={`${askStyles} ${askPlace}`}>
              <StoreAskPanel whatsAppHref={whatsAppHref} colour="band" />
            </li>
          )}
        </ul>
      </StoreContainer>
    </section>
  );
}
