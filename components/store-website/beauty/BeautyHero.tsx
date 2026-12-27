import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  beautyArrowStyles,
  beautyBlushButtonStyles,
  beautyOutlineOnDarkStyles,
} from "@/components/store-website/beauty/beautyStyles";
import type { StoreHeroContent } from "@/lib/types";

// The opening of a Beauty homepage (17.35), from edge to edge: the vendor's
// words on the store's colour, with their photo on the right.
//
//   phones  the photo, then the words under it
//   wider   the photo behind the right two thirds, melting into the colour
//           under the words, so they stay easy to read on any photo
//
// The sizes follow the width of the section itself (@container), because
// store setup shows this hero in a small preview (OnboardingStorePreview).
//
// hero.overlayOpacity is not used here: the fade does its work.
//
// Server Component: no client state.

type BeautyHeroProps = {
  hero: StoreHeroContent;
  actionHref: string;
  secondaryActionHref?: string;
};

// ── Styles ───────────────────────────────────────────────────

const sectionStyles = "@container bg-store-primary text-surface";
const frameStyles =
  "relative isolate flex w-full flex-col overflow-hidden @2xl:min-h-[25rem] @2xl:justify-center " +
  "@5xl:min-h-[33rem]";

const photoFrameStyles =
  "relative aspect-[5/4] @2xl:absolute @2xl:inset-y-0 @2xl:right-0 @2xl:-z-10 @2xl:aspect-auto " +
  "@2xl:w-[68%]";
const photoStyles = "object-cover object-right @2xl:object-[86%_30%]";
const fadeStyles =
  "absolute inset-0 hidden bg-linear-to-r from-store-primary via-store-primary/75 via-22% " +
  "to-transparent to-50% @2xl:block";

// The same width and edges as the rest of the page (StoreContainer).
const wordsStyles =
  "mx-auto w-full max-w-330 px-4 pt-8 pb-10 sm:px-5 @2xl:py-14 lg:px-8 xl:px-12";
const eyebrowStyles = "mb-3 text-[15px] font-medium text-surface/85";
const headingStyles =
  "max-w-[12ch] font-heading text-[2.5rem] leading-[1.04] font-semibold tracking-[-0.03em] " +
  "wrap-break-word @5xl:text-[4rem]";
const textStyles =
  "mt-4 max-w-[26rem] text-base leading-7 text-surface/90 @5xl:mt-6 @5xl:text-lg @5xl:leading-8";
const actionsStyles = "mt-7 flex flex-wrap items-center gap-3 @5xl:mt-9";

export function BeautyHero({ hero, actionHref, secondaryActionHref }: BeautyHeroProps) {
  return (
    <section aria-label="Beauty collection banner" className={sectionStyles}>
      <div data-photo-beside className={frameStyles}>
        {hero.image !== undefined && (
          <div data-hero-photo className={photoFrameStyles}>
            <Image
              src={hero.image.src}
              alt={hero.image.alt}
              fill
              preload
              sizes="(min-width: 672px) 68vw, 100vw"
              className={photoStyles}
            />
            <span aria-hidden="true" className={fadeStyles} />
          </div>
        )}

        <div className={wordsStyles}>
          {hero.eyebrow !== undefined && <p className={eyebrowStyles}>{hero.eyebrow}</p>}
          <h1 className={headingStyles}>{hero.heading}</h1>
          <p className={textStyles}>{hero.text}</p>

          <div className={actionsStyles}>
            <Link href={actionHref} className={beautyBlushButtonStyles}>
              {hero.action.label}
              <ArrowRight aria-hidden="true" className={beautyArrowStyles} />
            </Link>

            {hero.secondaryAction !== undefined && secondaryActionHref !== undefined && (
              <Link href={secondaryActionHref} className={beautyOutlineOnDarkStyles}>
                {hero.secondaryAction.label}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
