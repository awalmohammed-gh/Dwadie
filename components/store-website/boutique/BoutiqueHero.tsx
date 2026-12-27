import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { StoreHeroContent } from "@/lib/types";

// The opening of a Boutique homepage (17.32): the photo on one side and the
// words on the other, like a spread in a lookbook. Nothing is laid over the
// photo, so the clothes always show in their own colours.
//
//   phones   the photo first, the words under it
//   wider    the words on the left, the photo on the right
//
// The sizes follow the width of the section itself (@container), not the
// screen. Store setup shows this same hero in a small preview beside the
// form (OnboardingStorePreview), where the screen is wide but the hero isn't.
//
// hero.overlayOpacity is not used here: there is no colour over the photo.
//
// Server Component: no client state.

type BoutiqueHeroProps = {
  hero: StoreHeroContent;
  actionHref: string;
  secondaryActionHref?: string;
};

// ── Styles ───────────────────────────────────────────────────

const sectionStyles = "@container bg-store-band";

// One column, then words and photo side by side.
const spreadStyles = "grid w-full @lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]";
const heightWithPhoto = "@lg:min-h-[24rem] @3xl:min-h-[30rem] @5xl:min-h-[38.75rem]";
const heightWithoutPhoto = "@5xl:min-h-[28rem]";

// First on phones, on the right when there is room. A wide photo is cropped
// towards its right side, where the people stand in most of them, and a tall
// one towards its top, so nobody's head is cut off.
const photoFrameStyles =
  "relative aspect-[10/11] overflow-hidden bg-store-primary/10 " +
  "@lg:order-last @lg:aspect-auto";
const photoStyles = "object-cover object-[85%_15%]";

// The words, centred top to bottom. On wide screens their left edge lines up
// with the rest of the page (StoreContainer: 1320px wide, 48px inside it).
const wordsStyles =
  "flex flex-col justify-center px-4 pt-8 pb-10 " +
  "@lg:px-5 @lg:py-8 " +
  "@3xl:py-12 " +
  "@5xl:pr-12 @5xl:pl-[max(2rem,calc((100cqw-82.5rem)/2+3rem))]";

// With no photo, the words have the whole width.
const wordsAloneStyles = "@lg:col-span-2";

const eyebrowStyles = "mb-3 text-[15px] font-medium text-store-action @5xl:mb-4";

const headingStyles =
  "max-w-[12ch] font-heading text-[2.75rem] leading-[1.02] font-normal " +
  "tracking-[-0.025em] wrap-break-word text-foreground " +
  "@3xl:text-[3.25rem] @5xl:text-[4.25rem]";

const textStyles =
  "mt-4 max-w-[26rem] text-base leading-7 text-foreground/80 @5xl:mt-6 @5xl:text-[17px]";

const actionsStyles = "mt-7 flex flex-wrap items-center gap-3 @5xl:mt-9";

const buttonBase =
  "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-sm border px-6 " +
  "py-3 text-sm font-semibold transition-colors duration-150";
const mainButtonStyles =
  `${buttonBase} group border-transparent bg-store-action text-surface ` +
  "hover:bg-store-action-hover";
const secondButtonStyles =
  `${buttonBase} border-foreground/35 text-foreground hover:border-foreground`;

const arrowStyles =
  "size-4 transition-transform duration-150 group-hover:translate-x-0.5";

export function BoutiqueHero({ hero, actionHref, secondaryActionHref }: BoutiqueHeroProps) {
  const hasPhoto = hero.image !== undefined;

  let height = heightWithPhoto;
  let wordsClasses = wordsStyles;
  if (!hasPhoto) {
    height = heightWithoutPhoto;
    wordsClasses = `${wordsStyles} ${wordsAloneStyles}`;
  }

  return (
    <section aria-label="Featured fashion collection" className={sectionStyles}>
      <div data-photo-beside className={`${spreadStyles} ${height}`}>
        {hero.image !== undefined && (
          <div data-hero-photo className={photoFrameStyles}>
            <Image
              src={hero.image.src}
              alt={hero.image.alt}
              fill
              preload
              sizes="(min-width: 640px) 60vw, 100vw"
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
              <ArrowRight aria-hidden="true" strokeWidth={1.75} className={arrowStyles} />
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
