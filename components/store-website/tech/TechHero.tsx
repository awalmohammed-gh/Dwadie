import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TechBannerTile } from "@/components/store-website/tech/TechBannerTile";
import {
  techArrowStyles,
  techButtonBase,
  techFadeStyles,
  techTileColours,
  techWhiteButtonStyles,
} from "@/components/store-website/tech/techStyles";
import type { StoreBanner } from "@/lib/store-home";
import type { StoreHeroContent } from "@/lib/types";

// The opening of a Tech homepage (17.34): the vendor's main photo and words
// in one large dark tile, with two smaller banners beside it.
//
//   phones   the photo, the words under it, then the two banners
//   tablets  the words over the dark left side of the photo, the two banners
//            side by side underneath
//   wider    the two banners stacked on the right
//
// The photo melts into the tile's colour under the words, so they stay easy
// to read on any photo.
//
// The sizes follow the width of the section itself (@container), because
// store setup shows this hero in a small preview (OnboardingStorePreview).
//
// hero.overlayOpacity is not used here: the fade does its work.
//
// Server Component: no client state.

type TechHeroProps = {
  hero: StoreHeroContent;
  actionHref: string;
  secondaryActionHref?: string;
  /** The two banners beside it (storeHeroBanners). Fewer than two: none. */
  sideBanners?: StoreBanner[];
  /** The vendor chose a main colour. The tile then has that colour, so its
      button is white. */
  hasOwnColour?: boolean;
  /** For layout only: the space above and below. */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

const sectionStyles = "@container";

// The same width and edges as the rest of the page (StoreContainer).
const gridStyles =
  "mx-auto grid w-full max-w-330 gap-3 px-4 sm:px-5 lg:gap-4 lg:px-8 xl:px-12";
const gridWithBanners = "@5xl:grid-cols-[minmax(0,2.05fr)_minmax(0,1fr)]";
const sideStyles = "grid gap-3 @lg:grid-cols-2 lg:gap-4 @5xl:grid-cols-1";

const tileStyles =
  "relative isolate flex flex-col overflow-hidden rounded-xl @lg:min-h-[20rem] " +
  "@lg:justify-center @5xl:min-h-[27rem]";

// Cropped towards the right side, where the products stand in most wide
// photos.
const photoFrameStyles =
  "relative aspect-[16/10] @lg:absolute @lg:inset-y-0 @lg:right-0 @lg:-z-10 @lg:aspect-auto " +
  "@lg:w-[78%]";
const photoStyles = "object-cover object-[80%_center]";

const wordsStyles = "px-5 pt-5 pb-7 @lg:w-[54%] @lg:px-8 @lg:py-8 @5xl:px-12";

const eyebrowStyles = "mb-2.5 text-sm font-semibold text-surface/85";
const headingStyles =
  "max-w-[11ch] font-heading text-[2.25rem] leading-[1.03] font-bold tracking-[-0.035em] " +
  "wrap-break-word @5xl:text-[3.25rem] @7xl:text-[3.75rem]";
const textStyles = "mt-3 max-w-[24rem] text-base leading-7 text-surface/90 @5xl:mt-4 @5xl:text-lg";

const actionsStyles = "mt-6 flex flex-wrap items-center gap-3 @5xl:mt-8";
const blueButtonStyles =
  `${techButtonBase} bg-store-action text-surface hover:bg-store-action-hover ` +
  "focus-visible:outline-surface";
const secondButtonStyles =
  `${techButtonBase} border border-surface/50 text-surface hover:border-surface ` +
  "focus-visible:outline-surface";

export function TechHero({
  hero,
  actionHref,
  secondaryActionHref,
  sideBanners = [],
  hasOwnColour = false,
  className = "",
}: TechHeroProps) {
  const [firstBanner, secondBanner] = sideBanners;
  const showBanners = firstBanner !== undefined && secondBanner !== undefined;
  const mainButtonStyles = hasOwnColour ? techWhiteButtonStyles : blueButtonStyles;

  return (
    <section aria-label="Welcome" className={`${sectionStyles} ${className}`}>
      <div
        data-photo-beside
        data-hero-tiles
        className={showBanners ? `${gridStyles} ${gridWithBanners}` : gridStyles}
      >
        <div className={`${tileStyles} ${techTileColours.main.tile}`}>
          {hero.image !== undefined && (
            <div data-hero-photo className={photoFrameStyles}>
              <Image
                src={hero.image.src}
                alt={hero.image.alt}
                fill
                preload
                sizes="(min-width: 1024px) 720px, 100vw"
                className={photoStyles}
              />
              <span
                aria-hidden="true"
                className={`${techFadeStyles} ${techTileColours.main.fade} hidden @lg:block`}
              />
            </div>
          )}

          <div className={wordsStyles}>
            {hero.eyebrow !== undefined && <p className={eyebrowStyles}>{hero.eyebrow}</p>}
            <h1 className={headingStyles}>{hero.heading}</h1>
            <p className={textStyles}>{hero.text}</p>

            <div className={actionsStyles}>
              <Link href={actionHref} className={mainButtonStyles}>
                {hero.action.label}
                <ArrowRight aria-hidden="true" className={techArrowStyles} />
              </Link>

              {hero.secondaryAction !== undefined && secondaryActionHref !== undefined && (
                <Link href={secondaryActionHref} className={secondButtonStyles}>
                  {hero.secondaryAction.label}
                </Link>
              )}
            </div>
          </div>
        </div>

        {showBanners && (
          <div className={sideStyles}>
            <TechBannerTile banner={firstBanner} colour="grey" />
            <TechBannerTile banner={secondBanner} colour="tint" />
          </div>
        )}
      </div>
    </section>
  );
}
