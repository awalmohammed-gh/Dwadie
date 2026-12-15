import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import type { StorePromotion } from "@/lib/types";

// Template 2 (Boutique) Phase 5: Editorial fashion campaign banner.
//
// Full-width editorial banner promoting a seasonal edit or collection
// (such as "The Season Edit"):
//   - Clean full-width frame with zero borders, zero drop shadows and zero
//     crowded promotional badges.
//   - Warm charcoal-burgundy directional overlay keeping the editorial
//     model photography unobstructed on the right while framing large
//     Fraunces serif display typography and a Burgundy CTA button on the left.
//
// Server Component: no client state.

type BoutiqueCampaignBannerProps = {
  promotion: StorePromotion;
  actionHref: string;
};

// ── Styles ───────────────────────────────────────────────────

const outerSpacingStyles = "py-8 lg:py-12";

const bannerStyles =
  "relative isolate flex min-h-[320px] items-center overflow-hidden " +
  "bg-[#331720] py-16 text-surface lg:min-h-[400px] lg:py-22";

const imageStyles = "-z-20 object-cover object-right lg:object-center";

const directionalOverlayStyles =
  "absolute inset-0 -z-10 bg-[#2C131B]/85 " +
  "md:bg-transparent md:bg-linear-to-r md:from-[#2C131B] md:from-36% " +
  "md:via-[#3A1A24]/78 md:via-56% md:to-transparent md:to-80%";

const contentStyles = "max-w-lg";

const headingStyles =
  "font-heading text-3xl leading-[1.1] font-normal tracking-[-0.015em] " +
  "text-surface sm:text-4xl lg:text-[48px]";

const textStyles =
  "mt-3.5 max-w-md text-base leading-7 text-surface/90 lg:text-[17px]";

const ctaStyles =
  "group mt-7 inline-flex min-h-11 items-center justify-center gap-2.5 " +
  "rounded-md bg-store-action px-6 py-3 text-sm font-medium tracking-wide " +
  "text-surface transition-colors duration-150 hover:bg-store-action-hover " +
  "focus-visible:outline-surface";

export function BoutiqueCampaignBanner({
  promotion,
  actionHref,
}: BoutiqueCampaignBannerProps) {
  return (
    <div className={outerSpacingStyles}>
      <section
        aria-labelledby="boutique-campaign-heading"
        className={bannerStyles}
      >
        {promotion.image !== undefined && (
          <>
            <Image
              src={promotion.image.src}
              alt={promotion.image.alt}
              fill
              sizes="100vw"
              className={imageStyles}
            />
            <div aria-hidden="true" className={directionalOverlayStyles} />
          </>
        )}

        <StoreContainer>
          <div className={contentStyles}>
            <h2 id="boutique-campaign-heading" className={headingStyles}>
              {promotion.heading}
            </h2>

            {promotion.text !== undefined && (
              <p className={textStyles}>{promotion.text}</p>
            )}

            <Link href={actionHref} className={ctaStyles}>
              <span>{promotion.action.label}</span>
              <ArrowRight
                aria-hidden="true"
                strokeWidth={1.75}
                className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </StoreContainer>
      </section>
    </div>
  );
}
