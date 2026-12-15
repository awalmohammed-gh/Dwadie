import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import type { StorePromotion } from "@/lib/types";

// Template 1 (Tech) Phase 5: Promotional banner.
//
// An optional technology marketing banner contained within `StoreContainer`
// so its rounded edges line up cleanly with the category and product grids:
//   - Deep Navy (`bg-store-primary`, #14253B by default) rounded banner card
//     (`rounded-2xl`, minimum height 280px on mobile, 320px on desktop).
//   - Left-aligned bold sans-serif headline, optional supporting description,
//     and an Electric Blue (`bg-store-action`) call-to-action button pointing
//     to the vendor's configured collection, product or shop destination.
//   - Right-side product/workspace photography under a smooth left-to-right
//     directional navy gradient so white copy stays high-contrast on the left
//     while the featured hardware remains unobstructed on the right.
//   - Falls back gracefully to a clean navy card with a subtle electric-blue
//     radial glow when the vendor has not uploaded a banner photograph.
//
// Server Component: pure markup with zero client state.

type TechPromoBannerProps = {
  /** Vendor-configured promotional content (headline, optional text, image, CTA). */
  promotion: StorePromotion;
  /** Resolved URL for the banner's call-to-action button. */
  actionHref: string;
};

// ── Styles ───────────────────────────────────────────────────

// Generous vertical breathing room separating Featured Products from Brand Intro.
const sectionStyles = "py-10 lg:py-14";

// Contained rounded banner card inside StoreContainer.
const cardStyles =
  "relative isolate flex min-h-[272px] items-center overflow-hidden " +
  "rounded-2xl bg-store-primary px-6 py-10 text-surface sm:px-10 " +
  "lg:min-h-[324px] lg:px-14 lg:py-12";

// Full-card image layer positioned toward the right so hardware stays visible.
const photoStyles = "-z-20 object-cover object-right lg:object-center";

// Directional navy overlay: solid/strong primary navy behind the left copy,
// clearing smoothly across the right half so the photo shines through.
const photoOverlayStyles =
  "absolute inset-0 -z-10 bg-store-primary/88 " +
  "md:bg-transparent md:bg-linear-to-r md:from-store-primary md:from-36% " +
  "md:via-store-primary/82 md:via-54% md:to-transparent md:to-78%";

// Subtle accent glow used when no banner image is configured.
const fallbackGlowStyles =
  "absolute inset-0 -z-10 bg-[radial-gradient(560px_320px_at_82%_50%,color-mix(in_srgb,var(--color-store-action)_32%,transparent),transparent_72%)]";

// Left text block constrained so copy never overlaps the right-hand hardware.
const contentStyles = "max-w-md lg:max-w-[440px]";

// Bold Plus Jakarta Sans promotional heading.
const headingStyles =
  "font-heading text-3xl leading-[1.12] font-extrabold tracking-[-0.02em] " +
  "text-surface sm:text-4xl lg:text-[40px]";

// Optional supporting description line.
const descriptionStyles =
  "mt-3 max-w-[380px] text-base leading-6.5 text-surface/90";

// Electric Blue CTA button matching TechHero.
const ctaButtonStyles =
  "group mt-6 inline-flex min-h-11 items-center justify-center gap-2 " +
  "rounded-xl bg-store-action px-5 py-2.5 text-sm font-semibold text-surface " +
  "shadow-[0_10px_24px_-8px_rgb(37_99_235/0.55)] transition-colors duration-150 " +
  "hover:bg-store-action-hover focus-visible:outline-surface lg:mt-7";

const arrowStyles =
  "size-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5";

export function TechPromoBanner({
  promotion,
  actionHref,
}: TechPromoBannerProps) {
  return (
    <section
      aria-labelledby="tech-promo-heading"
      className={sectionStyles}
    >
      <StoreContainer>
        <div className={cardStyles}>
          {promotion.image !== undefined ? (
            <>
              <Image
                src={promotion.image.src}
                alt={promotion.image.alt}
                fill
                sizes="(min-width: 1320px) 1224px, 100vw"
                className={photoStyles}
              />
              <div aria-hidden="true" className={photoOverlayStyles} />
            </>
          ) : (
            <div aria-hidden="true" className={fallbackGlowStyles} />
          )}

          <div className={contentStyles}>
            <h2 id="tech-promo-heading" className={headingStyles}>
              {promotion.heading}
            </h2>

            {promotion.text !== undefined && (
              <p className={descriptionStyles}>{promotion.text}</p>
            )}

            <Link href={actionHref} className={ctaButtonStyles}>
              <span>{promotion.action.label}</span>
              <ArrowRight aria-hidden="true" className={arrowStyles} />
            </Link>
          </div>
        </div>
      </StoreContainer>
    </section>
  );
}
