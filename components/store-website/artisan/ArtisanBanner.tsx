import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { artisanSectionHeadingStyles } from "@/components/store-website/artisan/artisanStyles";
import { lightButtonStyles } from "@/components/store-website/storeWebsiteStyles";
import type { StorePromotion } from "@/lib/types";

// An Artisan store's promotion on its homepage (17.59): the words on the store's
// second colour with the whole photo clear beside them. Without a photo the
// words stand alone.
//
// Server Component: no state.

type ArtisanBannerProps = {
  promotion: StorePromotion;
  /** The button's address (destinationHref). */
  actionHref: string;
};

// ── Styles ───────────────────────────────────────────────────

const panelStyles = "overflow-hidden rounded-xl bg-store-accent text-surface md:flex";
const photoStyles =
  "relative aspect-3/2 md:order-last md:aspect-auto md:min-h-88 md:w-1/2 lg:min-h-104 lg:w-[54%]";
const wordsStyles = "p-6 sm:p-8 md:flex-1 md:self-center lg:p-14";
const textStyles = "mt-3 max-w-120 text-base leading-7 text-surface/95 lg:text-lg";

export function ArtisanBanner({ promotion, actionHref }: ArtisanBannerProps) {
  return (
    <section aria-labelledby="store-promotion-heading">
      <StoreContainer>
        <div className={panelStyles}>
          {promotion.image !== undefined && (
            <div className={photoStyles}>
              <Image
                src={promotion.image.src}
                alt={promotion.image.alt}
                fill
                sizes="(min-width: 768px) 660px, 100vw"
                className="object-cover"
              />
            </div>
          )}
          <div className={wordsStyles}>
            <h2 id="store-promotion-heading" className={`${artisanSectionHeadingStyles} text-balance`}>
              {promotion.heading}
            </h2>
            {promotion.text !== undefined && <p className={textStyles}>{promotion.text}</p>}
            <Link
              href={actionHref}
              className={`${lightButtonStyles} mt-7`}
            >
              {promotion.action.label}
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>
        </div>
      </StoreContainer>
    </section>
  );
}
