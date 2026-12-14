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
import type { StoreHeroContent, StoreLayoutStyle } from "@/lib/types";

// The opening section of a store's homepage (16.14, 16.46): a short line,
// the main heading, a sentence and up to two buttons, with the store's
// photo. Two arrangements, picked by the store's layout style (16.3):
//
//   full-width  the store's colour across the page with the photo on the
//               right, the colour fading into it, white words and white
//               buttons on the left. On phones the photo sits behind the
//               words under a 90% layer of the colour.
//   beside      words on the left, the photo on the right (stacked on
//               phones, photo first), on the cream page.
//
// With no photo, the words show in the beside arrangement.
// The heading is the page's h1. The first button is the main one, with an
// arrow; the second, when there is one, is quieter (an outline).
//
// Why the photo only fills the right of the section from 1024px: store
// photos are small (480px across), so stretched across a whole wide screen
// they look soft. Kept to the right 60%, they stay close to their size.
//
// Server Component: no state.

type StoreHeroProps = {
  hero: StoreHeroContent;
  /** The main button's address (destinationHref). */
  actionHref: string;
  /** The second button's address, when the hero has a second button. */
  secondaryActionHref?: string;
  layout: StoreLayoutStyle["heroLayout"];
};

// ── Styles: full width ───────────────────────────────────────

// The store's colour fills the section: at least 400px tall (480px from
// 1024px), the words centred from top to bottom.
const fullSectionStyles =
  "relative isolate flex min-h-100 items-center overflow-hidden bg-store-primary " +
  "py-14 lg:min-h-120 lg:py-20";

// The photo's box: the whole section on phones, the right 60% from 1024px.
const fullPhotoStyles = "absolute inset-y-0 right-0 -z-20 w-full lg:w-3/5";

// The colour layer over the photo, so white words stay readable:
//   phones       the store's colour at 90% over the whole photo
//   from 1024px  solid colour on the left 40% (behind the words), fading
//                to see-through at 85%, so the photo shows on the right
const fullOverlayStyles =
  "absolute inset-0 -z-10 bg-store-primary/90 " +
  "lg:bg-transparent lg:bg-linear-to-r lg:from-store-primary lg:from-40% " +
  "lg:via-store-primary/80 lg:via-60% lg:to-transparent lg:to-85%";

// The words: at most 480px wide from 1024px, so they stay on the solid
// part of the colour.
const fullWordsStyles = "max-w-140 lg:max-w-120";

// ── Styles: beside ───────────────────────────────────────────

// On the cream page, 40px above and below on phones, 64px from 1024px.
const besideSectionStyles = "py-10 lg:py-16";

// Stacked on phones; two columns from 1024px, the words centred against
// the photo, 48px apart.
const besideGridStyles = "grid items-center gap-8 lg:grid-cols-2 lg:gap-12";

// The words come second on phones (after the photo), first from 1024px.
const besideWordsStyles = "order-2 lg:order-1";

// The photo: 4 to 3 on phones, 5 to 6 from 1024px, 16px corners.
const besidePhotoStyles =
  "relative order-1 aspect-[4/3] w-full overflow-hidden rounded-2xl bg-store-band " +
  "lg:order-2 lg:aspect-[5/6]";

// ── Styles: the words ────────────────────────────────────────

// The short line above the heading: 13px semibold, spaced capitals.
const eyebrowStyles = "mb-3 text-[13px] font-semibold tracking-wider uppercase";
const besideEyebrowColour = "text-store-primary";
const fullEyebrowColour = "text-surface/85";

const besideHeadingColour = "text-foreground";
const fullHeadingColour = "text-surface";

// The sentence: 16px, 18px from 1024px, at most about 60 letters wide.
const textStyles = "mt-4 max-w-140 text-base leading-7 lg:text-lg lg:leading-8";
const besideTextColour = "text-muted-foreground";
const fullTextColour = "text-surface/90";

// The buttons: 32px under the sentence, side by side 12px apart, wrapping
// onto two lines on narrow phones.
const actionsStyles = "mt-8 flex flex-wrap gap-3";

// The arrow in the main button: 16px.
const arrowStyles = "size-4";

export function StoreHero({ hero, actionHref, secondaryActionHref, layout }: StoreHeroProps) {
  const isFullWidth = layout === "full-width" && hero.image !== undefined;

  // The second button shows only with both its words and its address.
  const secondaryAction = hero.secondaryAction;
  const showSecondary = secondaryAction !== undefined && secondaryActionHref !== undefined;

  // The words and buttons, coloured for the store's colour or the cream page.
  let eyebrowColour = besideEyebrowColour;
  let headingColour = besideHeadingColour;
  let textColour = besideTextColour;
  if (isFullWidth) {
    eyebrowColour = fullEyebrowColour;
    headingColour = fullHeadingColour;
    textColour = fullTextColour;
  }

  // On the store's colour: white buttons. On cream: the approved ButtonLink
  // in the store's colour, then its outline.
  let actions = (
    <div className={actionsStyles}>
      <ButtonLink href={actionHref} className="gap-2">
        {hero.action.label}
        <ArrowRight aria-hidden="true" className={arrowStyles} />
      </ButtonLink>
      {showSecondary && (
        <ButtonLink href={secondaryActionHref} variant="outline">
          {secondaryAction.label}
        </ButtonLink>
      )}
    </div>
  );
  if (isFullWidth) {
    actions = (
      <div className={actionsStyles}>
        <Link href={actionHref} className={lightButtonStyles}>
          {hero.action.label}
          <ArrowRight aria-hidden="true" className={arrowStyles} />
        </Link>
        {showSecondary && (
          <Link href={secondaryActionHref} className={lightOutlineButtonStyles}>
            {secondaryAction.label}
          </Link>
        )}
      </div>
    );
  }

  const words = (
    <>
      {hero.eyebrow !== undefined && (
        <p className={`${eyebrowStyles} ${eyebrowColour}`}>{hero.eyebrow}</p>
      )}
      <h1 className={`${heroHeadingStyles} ${headingColour}`}>{hero.heading}</h1>
      <p className={`${textStyles} ${textColour}`}>{hero.text}</p>
      {actions}
    </>
  );

  if (isFullWidth && hero.image !== undefined) {
    return (
      <section className={fullSectionStyles}>
        <div className={fullPhotoStyles}>
          <Image
            src={hero.image.src}
            alt={hero.image.alt}
            fill
            preload
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="object-cover"
          />
        </div>
        <div aria-hidden="true" className={fullOverlayStyles} />
        <StoreContainer>
          <div className={fullWordsStyles}>{words}</div>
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
