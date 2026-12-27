import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  fragranceArrowStyles,
  fragranceButtonOnDark,
} from "@/components/store-website/fragrance/fragranceStyles";
import type { StoreHeroContent } from "@/lib/types";

// The opening of a Fragrance homepage: the vendor's photo from edge to edge
// with their words on its left.
//
//   phones  the photo, then the words under it on the store's colour, so they
//           never lie across a bottle
//   wider   the words on the photo, whose left side melts into the store's
//           colour, so they stay easy to read on any photo
//
// The sizes follow the width of the section itself (@container), because
// store setup shows this hero in a small preview (OnboardingStorePreview).
//
// Server Component: no client state.

type FragranceHeroProps = {
  hero: StoreHeroContent;
  actionHref: string;
  secondaryActionHref?: string;
  /** The vendor chose a main colour (fragranceButtonOnDark). */
  hasOwnColour: boolean;
};

// ── Styles ───────────────────────────────────────────────────

const sectionStyles = "@container bg-store-primary text-surface";
const frameStyles =
  "relative isolate flex w-full flex-col overflow-hidden @xl:min-h-[24rem] @xl:justify-center " +
  "@5xl:min-h-[32rem]";

const photoFrameStyles =
  "relative aspect-[5/4] @xl:absolute @xl:inset-0 @xl:-z-10 @xl:aspect-auto";
const photoStyles = "object-cover object-[82%_50%]";
// Phones: the photo's foot melts into the words' colour. Wider: its left side.
const fadeStyles =
  "absolute inset-0 bg-linear-to-t from-store-primary to-transparent to-30% " +
  "@xl:bg-linear-to-r @xl:from-store-primary/90 @xl:via-store-primary/45 @xl:via-40% @xl:to-65%";

// The same width and edges as the rest of the page (StoreContainer).
const wordsStyles =
  "mx-auto w-full max-w-330 px-4 pt-4 pb-11 sm:px-5 @xl:py-14 lg:px-8 xl:px-12";
const withoutPhotoStyles = "max-sm:pt-12";
const eyebrowStyles = "mb-3 text-[15px] font-medium text-surface/85";
const headingStyles =
  "max-w-[11ch] font-heading text-[2.625rem] leading-[1.04] font-medium tracking-[-0.025em] " +
  "wrap-break-word @3xl:text-[3.25rem] @7xl:text-[4.25rem]";
const textStyles =
  "mt-4 max-w-[27rem] text-base leading-7 text-surface/90 @xl:max-w-[21rem] @7xl:mt-6 " +
  "@7xl:max-w-[27rem] @7xl:text-lg @7xl:leading-8";
const actionsStyles = "mt-7 flex flex-wrap items-center gap-3 @7xl:mt-9";
const secondButtonStyles =
  "inline-flex min-h-12 items-center rounded-control border border-surface/45 px-6 text-[15px] " +
  "font-semibold transition-colors duration-150 hover:border-surface hover:bg-surface/10 " +
  "focus-visible:outline-surface";

export function FragranceHero({
  hero,
  actionHref,
  secondaryActionHref,
  hasOwnColour,
}: FragranceHeroProps) {
  const hasPhoto = hero.image !== undefined;

  return (
    <section aria-label="Welcome" className={sectionStyles}>
      <div data-photo-beside className={frameStyles}>
        {hero.image !== undefined && (
          <div data-hero-photo className={photoFrameStyles}>
            <Image
              src={hero.image.src}
              alt={hero.image.alt}
              fill
              preload
              sizes="100vw"
              className={photoStyles}
            />
            <span aria-hidden="true" className={fadeStyles} />
          </div>
        )}

        <div className={hasPhoto ? wordsStyles : `${wordsStyles} ${withoutPhotoStyles}`}>
          {hero.eyebrow !== undefined && <p className={eyebrowStyles}>{hero.eyebrow}</p>}
          <h1 className={headingStyles}>{hero.heading}</h1>
          <p className={textStyles}>{hero.text}</p>

          <div className={actionsStyles}>
            <Link href={actionHref} className={fragranceButtonOnDark(hasOwnColour)}>
              {hero.action.label}
              <ArrowRight aria-hidden="true" className={fragranceArrowStyles} />
            </Link>
            {hero.secondaryAction !== undefined && secondaryActionHref !== undefined && (
              <Link href={secondaryActionHref} className={secondButtonStyles}>
                {hero.secondaryAction.label}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
