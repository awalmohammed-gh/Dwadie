import Image from "next/image";
import Link from "next/link";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import {
  freshButtonStyles,
  freshOutlineStyles,
} from "@/components/store-website/fresh/freshStyles";
import type { StoreHeroContent } from "@/lib/types";

// A Fresh store's own opening (17.61): the vendor's words on the store's pale
// green, and beside them the photo, large and with nothing over it.
//
// On phones the photo comes first. Without a photo the words stand alone.
//
// Server Component: no state.

type FreshHeroProps = {
  hero: StoreHeroContent;
  /** The main button's address (destinationHref). */
  actionHref: string;
  /** The second button's address, when the hero has a second button. */
  secondaryActionHref?: string;
};

// ── Styles ───────────────────────────────────────────────────

const sectionStyles = "relative bg-store-band lg:flex lg:min-h-118 lg:items-center xl:min-h-128";

const photoStyles =
  "relative aspect-3/2 overflow-hidden bg-store-primary-soft sm:aspect-2/1 " +
  "lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[54%]";

const wordsStyles = "py-8 sm:py-10 lg:w-[44%] lg:py-14 lg:pr-10";
const headingStyles =
  "font-heading text-[2.125rem] leading-[1.1] font-extrabold tracking-[-0.025em] text-balance " +
  "text-store-primary sm:text-[2.75rem] lg:text-[3rem] xl:text-[3.5rem]";

export function FreshHero({ hero, actionHref, secondaryActionHref }: FreshHeroProps) {
  // The second button shows only with both its words and its address.
  const secondWords = secondaryActionHref && hero.secondaryAction?.label;

  return (
    <section className={sectionStyles}>
      {hero.image !== undefined && (
        <div className={photoStyles}>
          <Image
            src={hero.image.src}
            alt={hero.image.alt}
            fill
            preload
            sizes="(min-width: 1024px) 54vw, 100vw"
            className="object-cover object-right"
          />
        </div>
      )}
      <StoreContainer>
        <div className={wordsStyles}>
          {hero.eyebrow !== undefined && (
            <p className="mb-3 text-[15px] leading-6 font-bold text-store-accent">{hero.eyebrow}</p>
          )}
          <h1 className={headingStyles}>{hero.heading}</h1>
          <p className="mt-4 max-w-116 text-base leading-7 text-foreground/85 lg:text-lg lg:leading-8">
            {hero.text}
          </p>
          <div className="mt-7 flex flex-wrap gap-3 lg:mt-8">
            <Link href={actionHref} className={freshButtonStyles}>
              {hero.action.label}
            </Link>
            {secondWords && (
              <Link href={secondaryActionHref} className={freshOutlineStyles}>
                {secondWords}
              </Link>
            )}
          </div>
        </div>
      </StoreContainer>
    </section>
  );
}
