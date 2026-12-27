import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import type { StorePromotion } from "@/lib/types";

// The promotion on a Boutique homepage (17.32), such as "The Season Edit": a
// large photo with a panel in the store's colour laid across its edge. The
// panel carries the words, so they read clearly on any photo a vendor picks.
//
// Without a photo, the panel stands alone across the page.
//
// Server Component: no client state.

type BoutiqueCampaignBannerProps = {
  promotion: StorePromotion;
  actionHref: string;
};

// ── Styles ───────────────────────────────────────────────────

const sectionStyles = "pb-14 lg:pb-22";

// From 1024px, the photo and the panel share one row of twelve columns, and
// both use the fifth.
const spreadStyles = "lg:grid lg:grid-cols-12 lg:items-end";

const photoFrameStyles =
  "relative aspect-square overflow-hidden rounded-sm bg-store-band " +
  "sm:aspect-[16/10] " +
  "lg:col-span-8 lg:col-start-5 lg:row-start-1 lg:aspect-auto lg:h-[33rem]";
const photoStyles = "object-cover object-[85%_15%]";

// On phones the panel covers the photo's bottom edge.
const panelStyles =
  "relative rounded-sm bg-store-action px-6 py-8 text-surface sm:px-10 sm:py-10 " +
  "lg:row-start-1 lg:px-12 lg:py-14";
const panelOverPhoto =
  "mx-4 -mt-14 sm:mx-10 lg:mx-0 lg:mt-0 lg:mb-12 lg:col-span-5 lg:col-start-1";
const panelAlone = "lg:col-span-12";

const headingStyles =
  "font-heading text-[2rem] leading-[1.05] font-normal tracking-[-0.02em] lg:text-[3.25rem]";
const textStyles = "mt-3 max-w-md text-base leading-7 lg:mt-5";

const buttonStyles =
  "group mt-6 inline-flex min-h-12 items-center justify-center gap-2.5 rounded-sm bg-surface " +
  "px-6 py-3 text-sm font-semibold text-store-action transition-colors duration-150 " +
  "hover:bg-store-page focus-visible:outline-surface lg:mt-8";
const arrowStyles =
  "size-4 transition-transform duration-150 group-hover:translate-x-0.5";

export function BoutiqueCampaignBanner({ promotion, actionHref }: BoutiqueCampaignBannerProps) {
  let panelPlace = panelAlone;
  if (promotion.image !== undefined) {
    panelPlace = panelOverPhoto;
  }

  return (
    <section aria-labelledby="boutique-campaign-heading" className={sectionStyles}>
      <StoreContainer>
        <div className={spreadStyles}>
          {promotion.image !== undefined && (
            <div className={photoFrameStyles}>
              <Image
                src={promotion.image.src}
                alt={promotion.image.alt}
                fill
                sizes="(min-width: 1024px) 820px, 100vw"
                className={photoStyles}
              />
            </div>
          )}

          <div className={`${panelStyles} ${panelPlace}`}>
            <h2 id="boutique-campaign-heading" className={headingStyles}>
              {promotion.heading}
            </h2>
            {promotion.text !== undefined && <p className={textStyles}>{promotion.text}</p>}
            <Link href={actionHref} className={buttonStyles}>
              {promotion.action.label}
              <ArrowRight aria-hidden="true" strokeWidth={1.75} className={arrowStyles} />
            </Link>
          </div>
        </div>
      </StoreContainer>
    </section>
  );
}
