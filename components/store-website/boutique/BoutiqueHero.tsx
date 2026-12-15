import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import type { StoreHeroContent } from "@/lib/types";

// Template 2 (Boutique) Phase 2: Editorial hero banner.
//
// Full-width fashion photography banner with text overlaid directly across
// the photograph (never split into separate panels):
//   - Tall, spacious editorial frame (min-h-[460px] on mobile, min-h-[560px]
//     on desktop) with generous vertical padding.
//   - Directional charcoal-burgundy overlay customizable via
//     `hero.overlayOpacity` (clamped between 0.45 and 0.95) so white serif
//     headlines read effortlessly while models and garments remain vivid on
//     the right.
//   - Large Fraunces editorial serif headline, concise description, primary
//     Burgundy "Shop Collection ->" button and optional secondary outline
//     button (such as "Explore new arrivals").
//
// Server Component: no client state.

type BoutiqueHeroProps = {
  hero: StoreHeroContent;
  actionHref: string;
  secondaryActionHref?: string;
};

const defaultOverlayOpacity = 0.78;
const minOverlayOpacity = 0.45;
const maxOverlayOpacity = 0.95;

function resolveOverlayOpacity(configured: number | undefined): number {
  if (configured === undefined || Number.isNaN(configured)) {
    return defaultOverlayOpacity;
  }
  return Math.min(maxOverlayOpacity, Math.max(minOverlayOpacity, configured));
}

// ── Styles ───────────────────────────────────────────────────

const sectionStyles =
  "relative isolate flex min-h-[460px] items-center overflow-hidden " +
  "bg-[#241318] py-20 lg:min-h-[560px] lg:py-28";

const photoWrapStyles = "absolute inset-0 -z-20";
const photoStyles = "object-cover object-right lg:object-center";

const mobileOverlayStyles = "absolute inset-0 -z-10 lg:hidden";
const desktopOverlayStyles = "absolute inset-0 -z-10 hidden lg:block";

const fallbackBackdropStyles =
  "absolute inset-0 -z-10 bg-[radial-gradient(760px_460px_at_75%_50%,color-mix(in_srgb,var(--color-store-action)_40%,transparent),transparent_72%)]";

const contentColumnStyles = "max-w-xl lg:max-w-[520px]";

const eyebrowStyles =
  "mb-4 text-xs font-medium tracking-[0.2em] text-surface/80 uppercase";

// High-fashion editorial serif display headline.
const headlineStyles =
  "font-heading text-4xl leading-[1.06] font-normal tracking-[-0.015em] " +
  "text-surface sm:text-5xl lg:text-[62px]";

const descriptionStyles =
  "mt-5 max-w-[420px] text-base leading-7 text-surface/90 lg:text-[17px]";

const actionsStyles = "mt-8 flex flex-wrap items-center gap-3.5 lg:mt-9";

// Rich Burgundy primary CTA button matching the Boutique mockup.
const primaryCtaStyles =
  "group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-md " +
  "bg-store-action px-6 py-3 text-sm font-medium tracking-wide text-surface " +
  "transition-colors duration-150 hover:bg-store-action-hover " +
  "focus-visible:outline-surface";

const secondaryCtaStyles =
  "inline-flex min-h-12 items-center justify-center rounded-md border " +
  "border-surface/45 bg-transparent px-6 py-3 text-sm font-medium " +
  "tracking-wide text-surface transition-colors duration-150 " +
  "hover:bg-surface/12 focus-visible:outline-surface";

export function BoutiqueHero({
  hero,
  actionHref,
  secondaryActionHref,
}: BoutiqueHeroProps) {
  const strength = resolveOverlayOpacity(hero.overlayOpacity);
  const strongPct = Math.round(strength * 100);
  const midPct = Math.round(strength * 68);

  const mobileOverlayStyle: CSSProperties = {
    backgroundColor: `rgb(28 15 19 / ${strongPct}%)`,
  };

  const desktopOverlayStyle: CSSProperties = {
    backgroundImage: `linear-gradient(90deg, rgb(28 15 19 / 94%) 0%, rgb(34 17 22 / ${strongPct}%) 36%, rgb(34 17 22 / ${midPct}%) 54%, transparent 76%)`,
  };

  const showSecondary =
    hero.secondaryAction !== undefined && secondaryActionHref !== undefined;

  return (
    <section aria-label="Featured fashion collection" className={sectionStyles}>
      {hero.image !== undefined ? (
        <>
          <div className={photoWrapStyles}>
            <Image
              src={hero.image.src}
              alt={hero.image.alt}
              fill
              preload
              sizes="100vw"
              className={photoStyles}
            />
          </div>
          <div
            aria-hidden="true"
            style={mobileOverlayStyle}
            className={mobileOverlayStyles}
          />
          <div
            aria-hidden="true"
            style={desktopOverlayStyle}
            className={desktopOverlayStyles}
          />
        </>
      ) : (
        <div aria-hidden="true" className={fallbackBackdropStyles} />
      )}

      <StoreContainer>
        <div className={contentColumnStyles}>
          {hero.eyebrow !== undefined && (
            <p className={eyebrowStyles}>{hero.eyebrow}</p>
          )}

          <h1 className={headlineStyles}>{hero.heading}</h1>

          <p className={descriptionStyles}>{hero.text}</p>

          <div className={actionsStyles}>
            <Link href={actionHref} className={primaryCtaStyles}>
              <span>{hero.action.label}</span>
              <ArrowRight
                aria-hidden="true"
                strokeWidth={1.75}
                className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </Link>

            {showSecondary && hero.secondaryAction !== undefined && (
              <Link href={secondaryActionHref} className={secondaryCtaStyles}>
                {hero.secondaryAction.label}
              </Link>
            )}
          </div>
        </div>
      </StoreContainer>
    </section>
  );
}
