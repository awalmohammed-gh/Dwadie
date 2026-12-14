import Image from "next/image";
import Link from "next/link";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { sectionSpacing } from "@/components/store-website/storeWebsiteStyles";
import type { StorePromotion } from "@/lib/types";

// One promotion on a store's homepage (16.15), such as a new collection:
// a block in the store's primary colour with white words, a white button
// and, when there is one, a photo beside them. It is the one place on the
// homepage that is filled with the store's colour, so it stands out while
// the rest of the page stays neutral (VS15).
//
// Server Component: no state.

type StorePromotionBannerProps = {
  promotion: StorePromotion;
  /** The button's address (destinationHref). */
  actionHref: string;
};

// ── Styles ───────────────────────────────────────────────────

// The store's colour with 16px corners; words and photo side by side
// from 768px. overflow-hidden clips the photo to the corners.
const bannerStyles =
  "grid overflow-hidden rounded-2xl bg-store-primary text-surface md:grid-cols-2";

// The words: 32px padding (56px from 1024px), centred against the photo.
const wordsStyles = "flex flex-col justify-center p-8 lg:p-14";

// The heading: 24px, 32px from 1024px, white. The primary colour passed
// its check for white text (VS15).
const headingStyles =
  "font-heading text-2xl leading-tight font-bold tracking-[-0.01em] lg:text-[32px]";

// The sentence: 16px white at 90%.
const textStyles = "mt-3 max-w-120 text-base leading-7 text-surface/90";

// The button: white with the store's colour as text, 48px tall, 32px
// under the sentence. A white outline shows keyboard focus on the colour.
const buttonStyles =
  "mt-8 inline-flex min-h-12 w-fit items-center justify-center rounded-control " +
  "bg-surface px-5 text-sm font-semibold text-store-primary transition-colors " +
  "duration-150 hover:bg-store-primary-soft focus-visible:outline-surface";

// The photo: 4 to 3 above the words on phones, filling its half from 768px.
const photoStyles = "relative order-first aspect-[4/3] md:order-last md:aspect-auto";

export function StorePromotionBanner({ promotion, actionHref }: StorePromotionBannerProps) {
  return (
    <section aria-labelledby="store-promotion-heading" className={sectionSpacing}>
      <StoreContainer>
        <div className={bannerStyles}>
          <div className={wordsStyles}>
            <h2 id="store-promotion-heading" className={headingStyles}>
              {promotion.heading}
            </h2>
            <p className={textStyles}>{promotion.text}</p>
            <Link href={actionHref} className={buttonStyles}>
              {promotion.action.label}
            </Link>
          </div>

          {promotion.image !== undefined && (
            <div className={photoStyles}>
              <Image
                src={promotion.image.src}
                alt={promotion.image.alt}
                fill
                sizes="(min-width: 1320px) 660px, (min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          )}
        </div>
      </StoreContainer>
    </section>
  );
}
