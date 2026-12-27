import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { techArrowStyles } from "@/components/store-website/tech/techStyles";
import type { StoreHeroContent } from "@/lib/types";

// The opening of a Tech homepage (17.33), set out like a shop counter on the
// template's grey: the vendor's words and photo in one large tile, and the
// shop's best offer beside it (TechOffer), when there is one.
//
//   phones   the photo, the words under it, then the offer
//   tablets  the words and the photo side by side, the offer under them
//   wider    all three in one row
//
// The words stand on white, never on the photo. Their button therefore stays
// easy to see with any photo, and in any colour a vendor chooses.
//
// The sizes follow the width of the section itself (@container), because
// store setup shows this hero in a small preview (OnboardingStorePreview).
//
// hero.overlayOpacity is not used here: there is no colour over the photo.
//
// Server Component: no client state.

type TechHeroProps = {
  hero: StoreHeroContent;
  actionHref: string;
  secondaryActionHref?: string;
  /** The tile beside the hero: TechOffer. */
  offer?: ReactNode;
};

// ── Styles ───────────────────────────────────────────────────

const sectionStyles = "@container bg-store-band";

// The same width and edges as the rest of the page (StoreContainer).
const counterStyles =
  "mx-auto grid w-full max-w-330 gap-3 px-4 pt-4 " +
  "sm:px-5 @lg:gap-4 @lg:pt-5 lg:px-8 xl:px-12 @5xl:pt-6";
const counterWithOffer = "@5xl:grid-cols-[minmax(0,1fr)_17rem] @7xl:grid-cols-[minmax(0,1fr)_18.5rem]";

// The large tile.
const tileStyles =
  "grid overflow-hidden rounded-xl bg-surface @lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]";
const heightWithPhoto = "@lg:min-h-[21rem] @5xl:min-h-[30rem]";
const heightWithoutPhoto = "@5xl:min-h-[22rem]";

// The photo is cropped towards its right side, where the products stand in
// most wide photos.
const photoFrameStyles =
  "relative aspect-[3/2] overflow-hidden bg-store-primary/10 " +
  "@lg:order-last @lg:aspect-auto";
const photoStyles = "object-cover object-[92%_center]";

const wordsStyles =
  "flex flex-col justify-center px-5 pt-6 pb-7 @lg:px-7 @lg:py-8 @5xl:px-9 @7xl:px-12";
const wordsAloneStyles = "@lg:col-span-2";

const eyebrowStyles = "mb-2.5 text-sm font-semibold text-store-action";
const headingStyles =
  "max-w-[14ch] font-heading text-[2.125rem] leading-[1.05] font-bold tracking-[-0.035em] " +
  "wrap-break-word text-foreground @5xl:text-[2.75rem] @7xl:text-[3.375rem]";
const textStyles = "mt-3.5 max-w-[26rem] text-base leading-7 text-foreground/75 @5xl:mt-5";

const actionsStyles = "mt-6 flex flex-wrap items-center gap-3 @5xl:mt-8";
const buttonBase =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-control border px-5 py-3 " +
  "text-[15px] font-semibold transition-colors duration-150";
const mainButtonStyles =
  `${buttonBase} group border-transparent bg-store-action text-surface ` +
  "hover:bg-store-action-hover";
const secondButtonStyles = `${buttonBase} border-input text-foreground hover:border-foreground`;

export function TechHero({ hero, actionHref, secondaryActionHref, offer }: TechHeroProps) {
  let counterClasses = counterStyles;
  if (offer !== undefined) {
    counterClasses = `${counterStyles} ${counterWithOffer}`;
  }

  let height = heightWithPhoto;
  let wordsClasses = wordsStyles;
  if (hero.image === undefined) {
    height = heightWithoutPhoto;
    wordsClasses = `${wordsStyles} ${wordsAloneStyles}`;
  }

  return (
    <section aria-label="Featured technology banner" className={sectionStyles}>
      <div data-photo-beside className={counterClasses}>
        <div className={`${tileStyles} ${height}`}>
          {hero.image !== undefined && (
            <div data-hero-photo className={photoFrameStyles}>
              <Image
                src={hero.image.src}
                alt={hero.image.alt}
                fill
                preload
                sizes="(min-width: 1024px) 560px, (min-width: 640px) 55vw, 100vw"
                className={photoStyles}
              />
            </div>
          )}

          <div className={wordsClasses}>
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

        {offer}
      </div>
    </section>
  );
}
