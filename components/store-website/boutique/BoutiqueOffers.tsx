import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { BoutiqueProductCard } from "@/components/store-website/boutique/BoutiqueProductCard";
import {
  boutiqueArrowStyles,
  boutiqueLightButtonStyles,
} from "@/components/store-website/boutique/boutiqueStyles";
import { fewestDeals } from "@/lib/store-sections";
import type { StoreProductCard } from "@/lib/types";

// The discounted products on a Boutique homepage, on a band in the store's
// colour from edge to edge: the heading on the left, the products beside it on
// light cards. On phones and tablets the cards are one row to swipe.
//
// Hidden until there are enough of them (fewestDeals).
//
// Server Component: the cards themselves run in the browser.

type BoutiqueOffersProps = {
  heading: string;
  /** Products with a real discount, the largest first (storeDeals). */
  offers: StoreProductCard[];
  storeSlug: string;
  offersHref: string;
};

const mostShown = 5;

// ── Styles ───────────────────────────────────────────────────

const bandStyles =
  "bg-store-action py-6 text-surface lg:py-5 [&_a:focus-visible]:outline-surface";
const layoutStyles = "lg:grid lg:grid-cols-[minmax(0,13rem)_minmax(0,1fr)] lg:gap-6 xl:gap-8";

const introStyles =
  "flex items-center justify-between gap-5 lg:flex-col lg:items-start lg:justify-center " +
  "lg:gap-4 lg:border-r lg:border-surface/40 lg:pr-5";
const headingStyles =
  "font-heading text-[1.625rem] leading-tight font-medium tracking-[-0.02em] xl:text-[2.125rem]";
const textStyles = "mt-1 max-w-48 text-sm leading-5 lg:mt-3 xl:text-[15px] xl:leading-6";

// Reaches both edges of the screen below 1024px. relative keeps the cards'
// hidden words inside it.
const listStyles =
  "relative mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto [scrollbar-width:none] " +
  "max-lg:-mx-4 max-lg:scroll-px-4 max-lg:px-4 sm:max-lg:-mx-5 sm:max-lg:scroll-px-5 " +
  "sm:max-lg:px-5 lg:mt-0 lg:gap-3 lg:overflow-visible xl:gap-4";
// Up to five share the row. Two or three don't grow past 280px.
const itemStyles =
  "w-44 shrink-0 snap-start rounded-md bg-store-page p-2 text-foreground sm:w-52 " +
  "lg:w-auto lg:max-w-70 lg:min-w-0 lg:flex-1 lg:shrink [&_a:focus-visible]:outline-store-action";

export function BoutiqueOffers({ heading, offers, storeSlug, offersHref }: BoutiqueOffersProps) {
  if (offers.length < fewestDeals("boutique")) {
    return null;
  }

  return (
    <section aria-labelledby="store-deals-heading" className={bandStyles}>
      <StoreContainer>
        <div className={layoutStyles}>
          <div className={introStyles}>
            <div>
              <h2 id="store-deals-heading" className={headingStyles}>
                {heading}
              </h2>
              <p className={textStyles}>Selected styles at reduced prices.</p>
            </div>
            <Link href={offersHref} className={`group ${boutiqueLightButtonStyles}`}>
              Shop offers
              <ArrowRight aria-hidden="true" strokeWidth={1.75} className={boutiqueArrowStyles} />
            </Link>
          </div>

          <ul role="list" className={listStyles}>
            {offers.slice(0, mostShown).map((card) => (
              <li key={card.slug} className={itemStyles}>
                <BoutiqueProductCard
                  card={card}
                  storeSlug={storeSlug}
                  photoShape="wide"
                  imageSizes="(min-width: 1024px) 230px, 208px"
                />
              </li>
            ))}
          </ul>
        </div>
      </StoreContainer>
    </section>
  );
}
