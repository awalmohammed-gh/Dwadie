import Link from "next/link";
import { ArrowRight, Tag } from "lucide-react";
import { discountPercentage } from "@/components/marketplace/DiscountBadge";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { TechSmallCard } from "@/components/store-website/tech/TechSmallCard";
import {
  techArrowStyles,
  techOutlineOnDarkStyles,
} from "@/components/store-website/tech/techStyles";
import type { StoreProductCard } from "@/lib/types";

// The deals on a Tech homepage (17.34): a panel in the store's main colour
// with up to six discounted products on white. The percentages come from the
// vendor's own prices.
//
//   phones       the heading, then one row to swipe
//   from 1024px  six in a row. Two or three stand beside the heading, so the
//                panel is full.
//
// Server Component: the cards themselves run in the browser.

type TechDealsProps = {
  /** The largest discount first (storeDeals). */
  deals: StoreProductCard[];
  heading: string;
  storeSlug: string;
  dealsHref: string;
};

const fewestDeals = 2;
const fewestAcross = 4;
const mostDeals = 6;

// ── Styles ───────────────────────────────────────────────────

const panelStyles = "rounded-xl bg-store-primary p-4 text-surface lg:p-6 lg:pt-5";
const panelWithFew =
  `${panelStyles} md:grid md:grid-cols-[14rem_minmax(0,1fr)] md:items-center md:gap-6 ` +
  "lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-10";

// On phones the link stands beside the heading and the words go under both.
const introStyles =
  "flex flex-wrap items-center gap-x-4 gap-y-1 min-[360px]:[&>a]:ml-auto max-sm:[&>p]:order-last " +
  "max-sm:[&>p]:w-full lg:gap-x-6";
const introWithFew = "flex flex-col items-start gap-3";

const headingStyles =
  "flex items-center gap-2.5 font-heading text-[1.5rem] leading-tight font-bold " +
  "tracking-[-0.025em] lg:text-[1.75rem]";
const textStyles =
  "text-sm leading-6 text-surface/90 sm:border-l sm:border-surface/35 sm:pl-4 " +
  "lg:pl-6";
const textWithFew = "text-[15px] leading-6 text-surface/90";
const linkStyles = `${techOutlineOnDarkStyles} px-4! text-sm!`;

// relative keeps the prices' hidden words ("was") inside the row, so they
// can't widen the page.
const listStyles =
  "relative mt-4 -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 " +
  "[&>li]:w-[46%] [&>li]:max-w-52 [&>li]:min-w-37 [&>li]:shrink-0 [&>li]:snap-start " +
  "md:mx-0 md:grid md:overflow-visible md:px-0 md:[&>li]:w-auto md:[&>li]:max-w-none md:[&>li]:min-w-0";
const columnsByCount: Record<number, string> = {
  2: "md:mt-0 md:grid-cols-2",
  3: "md:mt-0 md:grid-cols-3",
  4: "md:grid-cols-4",
  5: "md:grid-cols-5",
  6: "md:max-lg:grid-cols-3 lg:grid-cols-6",
};

export function TechDeals({ deals, heading, storeSlug, dealsHref }: TechDealsProps) {
  const [largest] = deals;
  if (largest === undefined || deals.length < fewestDeals) {
    return null;
  }

  const shown = deals.slice(0, mostDeals);
  const isFew = shown.length < fewestAcross;

  return (
    <section aria-labelledby="tech-deals-heading">
      <StoreContainer>
        <div className={isFew ? panelWithFew : panelStyles}>
          <div className={isFew ? introWithFew : introStyles}>
            <h2 id="tech-deals-heading" className={headingStyles}>
              <Tag aria-hidden="true" className="size-6 fill-current lg:size-7" />
              {heading}
            </h2>
            <p className={isFew ? textWithFew : textStyles}>
              Up to {discountPercentage(largest.originalPrice, largest.price)}% off in our shop.
            </p>
            <Link href={dealsHref} className={isFew ? linkStyles : linkStyles}>
              View all deals
              <ArrowRight aria-hidden="true" className={techArrowStyles} />
            </Link>
          </div>

          <ul role="list" className={`${listStyles} ${columnsByCount[shown.length]}`}>
            {shown.map((card) => (
              <li key={card.slug}>
                <TechSmallCard
                  card={card}
                  storeSlug={storeSlug}
                  look="deal"
                  imageSizes="(min-width: 1024px) 280px, (min-width: 768px) 33vw, 46vw"
                />
              </li>
            ))}
          </ul>
        </div>
      </StoreContainer>
    </section>
  );
}
