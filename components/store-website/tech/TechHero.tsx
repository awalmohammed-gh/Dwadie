import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import type { StoreHeroContent } from "@/lib/types";

// Template 1 (Tech) Phase 2: Hero banner.
//
// Full-width photographic marketing banner for electronics and technology
// stores:
//   - Desktop height between 480px and 560px (min-h-[520px] on lg screens)
//     with generous vertical padding so the opening section breathes.
//   - Full-bleed photography keeping the featured electronics visible and
//     unobstructed on the right side of the banner.
//   - Dark directional overlay in the vendor's primary colour (Deep Navy
//     #14253B by default) whose strength is customizable via
//     `hero.overlayOpacity` (clamped safely between 0.45 and 0.95).
//   - Left-aligned bold sans-serif headline, supporting description and
//     electric-blue primary call-to-action button (plus an optional
//     secondary outline button if configured by the vendor).
//
// Server Component: renders pure HTML and CSS with no client state.

type TechHeroProps = {
  /** Vendor-customizable hero content (headline, text, image, overlay, buttons). */
  hero: StoreHeroContent;
  /** Resolved URL for the primary call-to-action button. */
  actionHref: string;
  /** Resolved URL for the optional secondary button. */
  secondaryActionHref?: string;
};

// ── Overlay clamping ─────────────────────────────────────────

const defaultOverlayOpacity = 0.88;
const minOverlayOpacity = 0.45;
const maxOverlayOpacity = 0.95;

/** Keeps a vendor's chosen overlay opacity within a safe readable range. */
function resolveOverlayOpacity(configured: number | undefined): number {
  if (configured === undefined || Number.isNaN(configured)) {
    return defaultOverlayOpacity;
  }
  return Math.min(maxOverlayOpacity, Math.max(minOverlayOpacity, configured));
}

// ── Styles ───────────────────────────────────────────────────

// Full-width banner: 420px minimum height on mobile, 520px on desktop
// (right inside the 480px to 560px target range), with spacious padding.
const sectionStyles =
  "relative isolate flex min-h-[420px] items-center overflow-hidden " +
  "bg-store-primary py-16 lg:min-h-[520px] lg:py-24";

// Full-bleed photo layer anchored toward the right so gadgets stay framed
// cleanly on the opposite side of the left-aligned copy.
const photoLayerStyles = "absolute inset-0 -z-20";
const photoImageStyles = "object-cover object-right lg:object-center";

// Mobile overlay: uniform dark primary wash so white copy stays legible
// across narrow screens.
const mobileOverlayStyles = "absolute inset-0 -z-10 lg:hidden";

// Desktop directional overlay: solid/strong primary navy behind the left
// text column, fading smoothly to transparent on the right so the product
// photography remains bright and clear.
const desktopOverlayStyles = "absolute inset-0 -z-10 hidden lg:block";

// Fallback subtle radial tech glow when a vendor has not set a hero photo yet.
const emptyPhotoGlowStyles =
  "absolute inset-0 -z-10 bg-[radial-gradient(700px_420px_at_78%_50%,color-mix(in_srgb,var(--color-store-action)_28%,transparent),transparent_70%)]";

// Left content column: constrained to 500px on desktop so copy never
// crosses over the products on the right half of the banner.
const contentColumnStyles = "max-w-xl lg:max-w-[500px]";

// Optional small uppercase eyebrow badge above the main headline.
const eyebrowStyles =
  "mb-3 inline-flex items-center rounded-full bg-surface/12 px-3 py-1 " +
  "text-xs font-semibold tracking-wider text-surface/90 uppercase";

// Bold geometric sans-serif headline (Plus Jakarta Sans via --font-heading).
const headlineStyles =
  "font-heading text-4xl leading-[1.08] font-extrabold tracking-[-0.02em] " +
  "text-surface sm:text-5xl lg:text-[54px]";

// Supporting marketing description: 16px on mobile, 17px on desktop.
const descriptionStyles =
  "mt-4 max-w-[440px] text-base leading-7 text-surface/90 lg:mt-5 " +
  "lg:text-[17px] lg:leading-7";

// Action button row with generous top spacing.
const actionsRowStyles = "mt-7 flex flex-wrap items-center gap-3.5 lg:mt-8";

// Primary Electric Blue CTA button matching the Tech design direction.
const primaryButtonStyles =
  "group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl " +
  "bg-store-action px-6 py-3 text-[15px] font-semibold text-surface " +
  "shadow-[0_12px_28px_-10px_rgb(37_99_235/0.6)] transition-colors duration-150 " +
  "hover:bg-store-action-hover focus-visible:outline-surface";

// Optional quieter secondary outline button on dark navy.
const secondaryButtonStyles =
  "inline-flex min-h-12 items-center justify-center rounded-xl border " +
  "border-surface/40 bg-surface/5 px-5 py-3 text-[15px] font-semibold " +
  "text-surface transition-colors duration-150 hover:bg-surface/15 " +
  "focus-visible:outline-surface";

const arrowIconStyles =
  "size-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5";

export function TechHero({
  hero,
  actionHref,
  secondaryActionHref,
}: TechHeroProps) {
  const overlayStrength = resolveOverlayOpacity(hero.overlayOpacity);
  const strongPercent = Math.round(overlayStrength * 100);
  const midPercent = Math.round(overlayStrength * 72);

  // Mobile uses a uniform wash at the configured strength.
  const mobileOverlayInline: CSSProperties = {
    backgroundColor: `color-mix(in srgb, var(--color-store-primary) ${strongPercent}%, transparent)`,
  };

  // Desktop uses a left-to-right directional gradient so the left copy sits
  // on deep navy while the right product showcase stays unobstructed.
  const desktopOverlayInline: CSSProperties = {
    backgroundImage: `linear-gradient(90deg, var(--color-store-primary) 0%, color-mix(in srgb, var(--color-store-primary) ${strongPercent}%, transparent) 38%, color-mix(in srgb, var(--color-store-primary) ${midPercent}%, transparent) 54%, transparent 74%)`,
  };

  const showSecondaryAction =
    hero.secondaryAction !== undefined && secondaryActionHref !== undefined;

  return (
    <section aria-label="Featured technology banner" className={sectionStyles}>
      {hero.image !== undefined ? (
        <>
          <div className={photoLayerStyles}>
            <Image
              src={hero.image.src}
              alt={hero.image.alt}
              fill
              preload
              sizes="100vw"
              className={photoImageStyles}
            />
          </div>
          <div
            aria-hidden="true"
            style={mobileOverlayInline}
            className={mobileOverlayStyles}
          />
          <div
            aria-hidden="true"
            style={desktopOverlayInline}
            className={desktopOverlayStyles}
          />
        </>
      ) : (
        <div aria-hidden="true" className={emptyPhotoGlowStyles} />
      )}

      <StoreContainer>
        <div className={contentColumnStyles}>
          {hero.eyebrow !== undefined && (
            <p className={eyebrowStyles}>{hero.eyebrow}</p>
          )}

          <h1 className={headlineStyles}>{hero.heading}</h1>

          <p className={descriptionStyles}>{hero.text}</p>

          <div className={actionsRowStyles}>
            <Link href={actionHref} className={primaryButtonStyles}>
              <span>{hero.action.label}</span>
              <ArrowRight aria-hidden="true" className={arrowIconStyles} />
            </Link>

            {showSecondaryAction && hero.secondaryAction !== undefined && (
              <Link href={secondaryActionHref} className={secondaryButtonStyles}>
                {hero.secondaryAction.label}
              </Link>
            )}
          </div>
        </div>
      </StoreContainer>
    </section>
  );
}
