import Link from "next/link";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { BoutiqueProductCard } from "@/components/store-website/boutique/BoutiqueProductCard";
import {
  boutiqueHeaderRow,
  boutiqueHeadingStyles,
  boutiqueSectionSpacing,
  boutiqueTextLinkStyles,
} from "@/components/store-website/boutique/boutiqueStyles";
import type { StoreProductCard } from "@/lib/types";

// The products on a Boutique homepage (17.32), laid out like the pages of a
// lookbook. From 1024px the layout depends on how many there are, so the row
// never ends in an empty space:
//
//   5      one large picture with four smaller ones beside it
//   3, 4   one row, every other picture set a little lower
//   1, 2   large pictures, and a panel that leads to the whole shop
//
// On phones they stand two across. With an odd number, the first one is large
// and takes the whole width.
//
// Server Component: the cards themselves run in the browser.

type BoutiqueLookbookProps = {
  heading: string;
  /** The chosen products, at most five. */
  cards: StoreProductCard[];
  storeSlug: string;
  shopHref: string;
};

// ── Styles ───────────────────────────────────────────────────

const gridStyles =
  "mt-6 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:mt-10 lg:gap-x-6 lg:gap-y-10";

const mostProducts = 5;

// Columns from 1024px, by how many products there are.
const columnsByCount: Record<number, string> = {
  1: "lg:grid-cols-3",
  2: "lg:grid-cols-3",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-4",
};

// The first product of an odd number: the whole width on phones.
const wideOnPhones = "max-lg:col-span-2";
// The first of five: two columns wide and two rows tall.
const largeOnDesktop = "lg:col-span-2 lg:row-span-2";
// Every other product of three or four starts 48px lower.
const setLower = "lg:pt-12";

const smallPhotoSizes = "(min-width: 1024px) 300px, 50vw";
const largePhotoSizes = "(min-width: 1024px) 620px, 100vw";

// The panel after one or two products.
const shopPanelStyles =
  "flex flex-col items-start justify-end gap-3 rounded-sm bg-store-band p-6 " +
  "max-lg:col-span-2 lg:p-9";
const shopPanelWords =
  "max-w-[14ch] font-heading text-2xl leading-tight tracking-[-0.01em] lg:text-4xl";

export function BoutiqueLookbook({ heading, cards, storeSlug, shopHref }: BoutiqueLookbookProps) {
  if (cards.length === 0) {
    return null;
  }

  const shown = cards.slice(0, mostProducts);
  const count = shown.length;
  const isOddNumber = count % 2 === 1;
  const isStaggered = count === 3 || count === 4;
  const hasShopPanel = count < 3;

  /** Where a product stands, by its place in the list. */
  function placeOf(index: number): string {
    const places: string[] = [];
    if (index === 0 && isOddNumber) {
      places.push(wideOnPhones);
    }
    if (index === 0 && count === mostProducts) {
      places.push(largeOnDesktop);
    }
    if (isStaggered && index % 2 === 1) {
      places.push(setLower);
    }
    return places.join(" ");
  }

  return (
    <section aria-labelledby="store-featured-heading" className={boutiqueSectionSpacing}>
      <StoreContainer>
        <div className={boutiqueHeaderRow}>
          <h2 id="store-featured-heading" className={boutiqueHeadingStyles}>
            {heading}
          </h2>
          <Link href={shopHref} className={boutiqueTextLinkStyles}>
            Shop all
          </Link>
        </div>

        <ul
          role="list"
          aria-label="Featured products"
          className={`${gridStyles} ${columnsByCount[count]}`}
        >
          {shown.map((card, index) => {
            const isLead = index === 0 && isOddNumber;
            return (
              <li key={card.slug} className={placeOf(index)}>
                <BoutiqueProductCard
                  card={card}
                  storeSlug={storeSlug}
                  imageSizes={isLead ? largePhotoSizes : smallPhotoSizes}
                  fillsHeight={index === 0 && count === mostProducts}
                  isWide={isLead}
                />
              </li>
            );
          })}

          {hasShopPanel && (
            <li className={`${shopPanelStyles} ${count === 1 ? "lg:col-span-2" : ""}`}>
              <p className={shopPanelWords}>See everything in the shop</p>
              <Link href={shopHref} className={boutiqueTextLinkStyles}>
                Go to the shop
              </Link>
            </li>
          )}
        </ul>
      </StoreContainer>
    </section>
  );
}
