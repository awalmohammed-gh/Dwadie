import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { StoreHeroContent } from "@/lib/types";

// The opening of a Boutique homepage: the words on one side and the photo on
// the other, with a slanted edge between them. Nothing is laid over the photo,
// so the clothes always show in their own colours.
//
//   phones   the photo first, the words under it
//   wider    the words on the left, the photo on the right
//
// It is the "Side by side" opening in most templates (StoreOpening).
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

const sectionStyles = "@container bg-store-band/60";

// One column, then words and photo side by side.
const spreadStyles = "grid w-full @lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]";
const heightWithPhoto = "@lg:min-h-72 @3xl:min-h-[clamp(20rem,25cqw,30rem)]";
const heightWithoutPhoto = "@5xl:min-h-80";

// First on phones, on the right when there is room: there its left edge slants
// and reaches a little into the words' side. The crop leans towards the right,
// where the people stand in most photos, and towards the top, so nobody's head
// is cut off.
const photoFrameStyles =
  "relative aspect-3/2 overflow-hidden bg-store-primary/10 " +
  "@lg:order-last @lg:-ml-[6%] @lg:aspect-auto @lg:[clip-path:polygon(8%_0,100%_0,100%_100%,0_100%)]";
const photoStyles = "object-cover object-[60%_20%]";

// The words, centred top to bottom. On wide screens their left edge lines up
// with the rest of the page (StoreContainer: --store-width wide, 48px inside
// it).
const wordsStyles =
  "flex flex-col justify-center px-4 pt-7 pb-8 " +
  "@lg:py-8 @lg:pr-[14%] @lg:pl-5 " +
  "@5xl:pl-8 @7xl:pl-[max(3rem,calc((100cqw-var(--store-width,82.5rem))/2+3rem))]";

// With no photo, the words have the whole width.
const wordsAloneStyles = "@lg:col-span-2";

const eyebrowStyles =
  "mb-3 text-[11px] leading-4 font-semibold tracking-[0.14em] text-store-action uppercase";

const headingStyles =
  "font-heading text-[2.625rem] leading-none font-medium tracking-[-0.035em] text-balance " +
  "wrap-break-word text-foreground @lg:text-[2.25rem] @3xl:text-[clamp(2.75rem,4.4cqw,4.5rem)]";

const textStyles =
  "mt-4 max-w-[26rem] text-base leading-7 text-foreground/80 @lg:leading-6 @7xl:text-[17px]";

const actionsStyles = "mt-6 flex flex-wrap items-center gap-3";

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
    <section aria-label="Welcome" className={sectionStyles}>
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
