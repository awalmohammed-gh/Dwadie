import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import {
  techArrowStyles,
  techSectionSpacing,
} from "@/components/store-website/tech/techStyles";
import type { StorePromotion } from "@/lib/types";

// The promotion on a Tech homepage (17.33): the photo on one side and the
// words beside it on the store's main colour, in one wide tile. Nothing is
// laid over the photo. On phones the photo is on top.
//
// The button is white, so it shows on any colour the vendor chooses. Without
// a photo, the words have the whole tile.
//
// Server Component: no client state.

type TechPromoBannerProps = {
  promotion: StorePromotion;
  actionHref: string;
};

// ── Styles ───────────────────────────────────────────────────

const tileStyles =
  "grid overflow-hidden rounded-xl bg-store-primary text-surface " +
  "md:min-h-80 md:grid-cols-12 lg:min-h-[25rem]";

const photoFrameStyles =
  "relative aspect-[3/2] md:col-span-7 md:aspect-auto";
const photoStyles = "object-cover object-[92%_center]";

const wordsStyles =
  "flex flex-col items-start justify-center px-5 py-8 sm:px-8 md:col-span-5 lg:px-12";
const wordsAloneStyles = "md:col-span-12";

const headingStyles =
  "max-w-[14ch] font-heading text-[1.75rem] leading-[1.1] font-bold tracking-[-0.03em] lg:text-[2.5rem]";
const textStyles = "mt-3 max-w-sm text-base leading-7 text-surface/90 lg:mt-4";
const buttonStyles =
  "group mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-control bg-surface " +
  "px-5 py-3 text-[15px] font-semibold text-store-primary transition-colors duration-150 " +
  "hover:bg-store-band focus-visible:outline-surface lg:mt-8";

export function TechPromoBanner({ promotion, actionHref }: TechPromoBannerProps) {
  let wordsClasses = wordsStyles;
  if (promotion.image === undefined) {
    wordsClasses = `${wordsStyles} ${wordsAloneStyles}`;
  }

  return (
    <section aria-labelledby="tech-promo-heading" className={techSectionSpacing}>
      <StoreContainer>
        <div className={tileStyles}>
          {promotion.image !== undefined && (
            <div className={photoFrameStyles}>
              <Image
                src={promotion.image.src}
                alt={promotion.image.alt}
                fill
                sizes="(min-width: 1024px) 720px, (min-width: 768px) 58vw, 100vw"
                className={photoStyles}
              />
            </div>
          )}

          <div className={wordsClasses}>
            <h2 id="tech-promo-heading" className={headingStyles}>
              {promotion.heading}
            </h2>
            {promotion.text !== undefined && <p className={textStyles}>{promotion.text}</p>}
            <Link href={actionHref} className={buttonStyles}>
              {promotion.action.label}
              <ArrowRight aria-hidden="true" className={techArrowStyles} />
            </Link>
          </div>
        </div>
      </StoreContainer>
    </section>
  );
}
