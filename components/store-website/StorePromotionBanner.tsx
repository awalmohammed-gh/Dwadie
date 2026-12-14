import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import {
  lightButtonStyles,
  sectionSpacing,
} from "@/components/store-website/storeWebsiteStyles";
import type { StorePromotion } from "@/lib/types";

// One promotion on a store's homepage (16.15, 16.50), such as a new
// collection, with white words and a white button. Two arrangements:
//
//   with a photo     the photo across the whole page, darkened, the words
//                    on the right half from 768px (centred over the photo
//                    on phones)
//   without a photo  a block in the store's colour with 16px corners
//
// The sentence under the heading is optional.
//
// Server Component: no state.

type StorePromotionBannerProps = {
  promotion: StorePromotion;
  /** The button's address (destinationHref). */
  actionHref: string;
};

// ── Styles: shared ───────────────────────────────────────────

// The heading: 28px serif, 40px from 1024px, white.
const headingStyles =
  "font-heading text-[28px] leading-tight font-semibold lg:text-[40px]";

// The sentence: 16px white at 90%, 12px under the heading.
const textStyles = "mt-3 max-w-120 text-base leading-7 text-surface/90";

// Over the photo the words are centred on phones, so the sentence's box is
// centred too; from 768px it lines up on the left with the heading.
const centredTextStyles = "mx-auto md:mx-0";

// The button, 32px under the words.
const buttonSpacing = "mt-8";

// ── Styles: with a photo ─────────────────────────────────────

// Across the whole page, at least 360px tall (440px from 1024px), white
// words centred from top to bottom.
const photoSectionStyles =
  "relative isolate flex min-h-90 items-center overflow-hidden py-14 text-surface " +
  "lg:min-h-110";

// The dark layer, so white words stay at 4.5 to 1 or more even on a light
// photo:
//   phones      the dark text colour at 85% over the whole photo
//   from 768px  85% on the right half behind the words, fading to clear
//               on the left, where the photo shows
const photoOverlayStyles =
  "absolute inset-0 -z-10 bg-foreground/85 md:bg-transparent md:bg-linear-to-l " +
  "md:from-foreground/85 md:from-45% md:via-foreground/60 md:via-60% md:to-transparent";

// The words: centred on phones; the right half from 768px.
const photoWordsStyles = "text-center md:ml-auto md:w-1/2 md:pl-8 md:text-left";

// ── Styles: without a photo ──────────────────────────────────

// The store's colour with 16px corners: 32px padding, 56px from 1024px.
const blockStyles = "rounded-2xl bg-store-primary p-8 text-surface lg:p-14";

export function StorePromotionBanner({ promotion, actionHref }: StorePromotionBannerProps) {
  const hasPhoto = promotion.image !== undefined;

  let textClasses = textStyles;
  if (hasPhoto) {
    textClasses = `${textStyles} ${centredTextStyles}`;
  }

  const words = (
    <>
      <h2 id="store-promotion-heading" className={headingStyles}>
        {promotion.heading}
      </h2>
      {promotion.text !== undefined && <p className={textClasses}>{promotion.text}</p>}
      <Link href={actionHref} className={`${lightButtonStyles} ${buttonSpacing}`}>
        {promotion.action.label}
        <ArrowRight aria-hidden="true" className="size-4" />
      </Link>
    </>
  );

  if (promotion.image !== undefined) {
    return (
      <section aria-labelledby="store-promotion-heading" className={photoSectionStyles}>
        <Image
          src={promotion.image.src}
          alt={promotion.image.alt}
          fill
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div aria-hidden="true" className={photoOverlayStyles} />
        <StoreContainer>
          <div className={photoWordsStyles}>{words}</div>
        </StoreContainer>
      </section>
    );
  }

  return (
    <section aria-labelledby="store-promotion-heading" className={sectionSpacing}>
      <StoreContainer>
        <div className={blockStyles}>{words}</div>
      </StoreContainer>
    </section>
  );
}
