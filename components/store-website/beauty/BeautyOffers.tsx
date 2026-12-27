import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { discountPercentage } from "@/components/marketplace/DiscountBadge";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { BeautyProductRow } from "@/components/store-website/beauty/BeautyProductRow";
import {
  beautyArrowStyles,
  beautyBlushButtonStyles,
} from "@/components/store-website/beauty/beautyStyles";
import type { StoreProductCard } from "@/lib/types";

// The offers on a Beauty homepage (17.35): a panel in the store's colour with
// up to five discounted products on white. The percentage comes from the
// vendor's own prices. Two or three products stand beside the heading, so the
// panel is always full; one alone has no panel.
//
// Server Component: the cards themselves run in the browser.

type BeautyOffersProps = {
  /** The largest discount first (storeDeals). */
  offers: StoreProductCard[];
  /** The panel's heading (beautyWords). */
  heading: string;
  storeSlug: string;
  offersHref: string;
};

const mostOffers = 5;
const fewestInFullRow = 4;

// ── Styles ───────────────────────────────────────────────────

const panelStyles =
  "rounded-xl bg-store-primary px-4 pt-7 pb-6 text-surface sm:px-6 lg:px-8 lg:pt-9 lg:pb-8";
const panelWithFew =
  "lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:items-center lg:gap-10 lg:py-10";

const introStyles = "flex flex-wrap items-center justify-between gap-x-8 gap-y-4";
const introWithFew = "flex flex-col items-start gap-6";
const headingStyles =
  "font-heading text-[1.75rem] leading-tight font-semibold tracking-[-0.02em] lg:text-[2.125rem]";
const textStyles = "mt-1.5 text-base leading-6 text-surface/85";

export function BeautyOffers({ offers, heading, storeSlug, offersHref }: BeautyOffersProps) {
  const [largest] = offers;
  if (largest === undefined || offers.length < 2) {
    return null;
  }

  const shown = offers.slice(0, mostOffers);
  const isFew = shown.length < fewestInFullRow;
  const discount = discountPercentage(largest.originalPrice, largest.price);

  return (
    <section aria-labelledby="beauty-offers-heading">
      <StoreContainer>
        <div className={isFew ? `${panelStyles} ${panelWithFew}` : panelStyles}>
          <div className={isFew ? introWithFew : introStyles}>
            <div>
              <h2 id="beauty-offers-heading" className={headingStyles}>
                {heading}
              </h2>
              <p className={textStyles}>Up to {discount}% off selected products.</p>
            </div>
            <Link href={offersHref} className={`${beautyBlushButtonStyles} min-h-11! px-5!`}>
              View all offers
              <ArrowRight aria-hidden="true" className={beautyArrowStyles} />
            </Link>
          </div>

          <BeautyProductRow
            label={heading}
            cards={shown}
            storeSlug={storeSlug}
            look="framed"
            className={isFew ? "max-lg:mt-6" : "mt-6 lg:mt-7"}
          />
        </div>
      </StoreContainer>
    </section>
  );
}
