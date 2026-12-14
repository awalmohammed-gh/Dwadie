import Image from "next/image";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { heroHeadingStyles } from "@/components/store-website/storeWebsiteStyles";
import { ButtonLink } from "@/components/ui/ButtonLink";
import type { StoreHeroContent, StoreLayoutStyle } from "@/lib/types";

// The opening section of a store's homepage (16.14): a short line, the
// main heading, a sentence and one button, with the store's photo. Two
// arrangements, picked by the store's layout style (16.3):
//
//   beside      words on the left, the photo on the right (stacked on
//               phones, photo first), on the light grey background
//   full-width  the photo across the page, darkened, with white words on
//               it. The dark layer keeps white text at 5 to 1 or more
//               even on a white photo.
//
// With no photo, the words show on the light grey background.
// The heading is the page's h1. The button is the approved ButtonLink in
// the store's colour.
//
// Server Component: no state.

type StoreHeroProps = {
  hero: StoreHeroContent;
  /** The button's address (destinationHref). */
  actionHref: string;
  layout: StoreLayoutStyle["heroLayout"];
};

// ── Styles: beside ───────────────────────────────────────────

// Light grey band, 40px above and below on phones, 64px from 1024px.
const besideSectionStyles = "bg-background py-10 lg:py-16";

// Stacked on phones; two columns from 1024px, the words centred against
// the photo, 48px apart.
const besideGridStyles = "grid items-center gap-8 lg:grid-cols-2 lg:gap-12";

// The words come second on phones (after the photo), first from 1024px.
const besideWordsStyles = "order-2 lg:order-1";

// The photo: 4 to 3 on phones, 5 to 6 from 1024px, 16px corners.
const besidePhotoStyles =
  "relative order-1 aspect-[4/3] w-full overflow-hidden rounded-2xl bg-muted " +
  "lg:order-2 lg:aspect-[5/6]";

// ── Styles: full width ───────────────────────────────────────

// The photo fills the section: at least 440px tall, 560px from 1024px.
// The words sit at the bottom left.
const fullSectionStyles =
  "relative isolate flex min-h-110 items-end overflow-hidden py-12 lg:min-h-140 lg:py-20";

// The dark layer: the dark text colour at 65%, one flat colour.
const fullOverlayStyles = "absolute inset-0 -z-10 bg-foreground/65";

// ── Styles: the words ────────────────────────────────────────

// The short line above the heading: 13px semibold, spaced capitals.
const eyebrowStyles = "text-[13px] font-semibold tracking-wider uppercase";
const besideEyebrowColour = "text-store-primary";
const fullEyebrowColour = "text-surface/85";

// The heading, 16px under the short line.
const headingSpacing = "mt-3";
const besideHeadingColour = "text-foreground";
const fullHeadingColour = "text-surface";

// The sentence: 16px, 18px from 1024px, at most about 60 letters wide.
const textStyles = "mt-4 max-w-140 text-base leading-7 lg:text-lg lg:leading-8";
const besideTextColour = "text-muted-foreground";
const fullTextColour = "text-surface/90";

// The button, 32px under the sentence.
const actionSpacing = "mt-8";

export function StoreHero({ hero, actionHref, layout }: StoreHeroProps) {
  const isFullWidth = layout === "full-width" && hero.image !== undefined;

  // The words, coloured for a light or a dark background.
  let eyebrowColour = besideEyebrowColour;
  let headingColour = besideHeadingColour;
  let textColour = besideTextColour;
  if (isFullWidth) {
    eyebrowColour = fullEyebrowColour;
    headingColour = fullHeadingColour;
    textColour = fullTextColour;
  }

  const words = (
    <>
      {hero.eyebrow !== undefined && (
        <p className={`${eyebrowStyles} ${eyebrowColour}`}>{hero.eyebrow}</p>
      )}
      <h1 className={`${heroHeadingStyles} ${headingSpacing} ${headingColour}`}>
        {hero.heading}
      </h1>
      <p className={`${textStyles} ${textColour}`}>{hero.text}</p>
      <ButtonLink href={actionHref} className={actionSpacing}>
        {hero.action.label}
      </ButtonLink>
    </>
  );

  if (isFullWidth && hero.image !== undefined) {
    return (
      <section className={fullSectionStyles}>
        <Image
          src={hero.image.src}
          alt={hero.image.alt}
          fill
          preload
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div aria-hidden="true" className={fullOverlayStyles} />
        <StoreContainer>
          <div className="max-w-180">{words}</div>
        </StoreContainer>
      </section>
    );
  }

  return (
    <section className={besideSectionStyles}>
      <StoreContainer>
        <div className={besideGridStyles}>
          <div className={besideWordsStyles}>{words}</div>

          {hero.image !== undefined && (
            <div className={besidePhotoStyles}>
              <Image
                src={hero.image.src}
                alt={hero.image.alt}
                fill
                preload
                sizes="(min-width: 1024px) 600px, 100vw"
                className="object-cover"
              />
            </div>
          )}
        </div>
      </StoreContainer>
    </section>
  );
}
