import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import {
  heroHeadingStyles,
  lightButtonStyles,
  lightOutlineButtonStyles,
} from "@/components/store-website/storeWebsiteStyles";
import { ButtonLink } from "@/components/ui/ButtonLink";
import type { StoreHeroContent } from "@/lib/types";

// An Artisan store's own two openings (17.59). Nothing covers the photo in
// either:
//
//   "photo"  the words on the store's colour, and the photo beside them up to
//            the edge of the screen
//   "split"  the words on the page's cream, and the photo beside them with
//            round corners
//
// On phones the photo comes first. Without a photo the words stand alone.
//
// Server Component: no state.

type ArtisanHeroProps = {
  hero: StoreHeroContent;
  /** The main button's address (destinationHref). */
  actionHref: string;
  /** The second button's address, when the hero has a second button. */
  secondaryActionHref?: string;
  look: "photo" | "split";
};

// ── Styles: on the store's colour ────────────────────────────

const colourSectionStyles =
  "relative bg-store-primary text-surface lg:flex lg:min-h-130 lg:items-center";
const edgePhotoStyles =
  "relative aspect-3/2 bg-store-band lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[47%]";
const colourWordsStyles = "py-9 sm:py-12 lg:w-[51%] lg:py-20 lg:pr-12";

// ── Styles: on cream ─────────────────────────────────────────

const creamGridStyles =
  "flex flex-col gap-8 py-6 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center " +
  "lg:gap-14 lg:py-12";
const roundPhotoStyles =
  "relative aspect-3/2 overflow-hidden rounded-xl bg-store-band lg:order-last lg:aspect-5/4";

// ── Styles: the words ────────────────────────────────────────

const eyebrowStyles = "mb-3 text-sm leading-5 font-semibold";
const textStyles = "mt-4 max-w-130 text-base leading-7 lg:mt-5 lg:text-lg lg:leading-8";
const actionsStyles = "mt-7 flex flex-wrap gap-3 lg:mt-9";

export function ArtisanHero({ hero, actionHref, secondaryActionHref, look }: ArtisanHeroProps) {
  const isOnColour = look === "photo";
  // The second button shows only with both its words and its address.
  const secondWords = secondaryActionHref && hero.secondaryAction?.label;

  const photo = hero.image !== undefined && (
    <div className={isOnColour ? edgePhotoStyles : roundPhotoStyles}>
      <Image
        src={hero.image.src}
        alt={hero.image.alt}
        fill
        preload
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="object-cover"
      />
    </div>
  );

  const mainWords = (
    <>
      {hero.action.label}
      <ArrowRight aria-hidden="true" className="size-4" />
    </>
  );

  const words = (
    <>
      {hero.eyebrow !== undefined && (
        <p className={`${eyebrowStyles} ${isOnColour ? "text-surface/90" : "text-store-accent"}`}>
          {hero.eyebrow}
        </p>
      )}
      <h1 className={`${heroHeadingStyles} text-balance`}>{hero.heading}</h1>
      <p className={`${textStyles} ${isOnColour ? "text-surface/90" : "text-muted-foreground"}`}>
        {hero.text}
      </p>
    </>
  );

  if (isOnColour) {
    return (
      <section className={colourSectionStyles}>
        {photo}
        <StoreContainer>
          <div className={colourWordsStyles}>
            {words}
            <div className={actionsStyles}>
              <Link href={actionHref} className={lightButtonStyles}>
                {mainWords}
              </Link>
              {secondWords && (
                <Link href={secondaryActionHref} className={lightOutlineButtonStyles}>
                  {secondWords}
                </Link>
              )}
            </div>
          </div>
        </StoreContainer>
      </section>
    );
  }

  return (
    <section>
      <StoreContainer>
        <div className={creamGridStyles}>
          {photo}
          <div>
            {words}
            <div className={actionsStyles}>
              <ButtonLink href={actionHref} className="gap-2">
                {mainWords}
              </ButtonLink>
              {secondWords && (
                <ButtonLink href={secondaryActionHref} variant="outline">
                  {secondWords}
                </ButtonLink>
              )}
            </div>
          </div>
        </div>
      </StoreContainer>
    </section>
  );
}
