import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import type { StoreHeroContent } from "@/lib/types";

// Template 4 (Beauty) Phase 2: Cosmetics and skincare hero banner.
//
// Full-width photographic banner featuring beauty products or natural
// radiant lifestyle photography:
//   - Subtle deep-plum directional overlay customizable via
//     `hero.overlayOpacity` (clamped 0.45 to 0.95).
//   - Fraunces serif display headline (e.g. "Care for the skin you're in"),
//     concise description and a warm Dusty-Berry rounded CTA button
//     ("Explore collection ->").
//
// Server Component: no client state.

type BeautyHeroProps = {
  hero: StoreHeroContent;
  actionHref: string;
  secondaryActionHref?: string;
};

const defaultOverlayOpacity = 0.82;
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
  "relative isolate flex min-h-[430px] items-center overflow-hidden " +
  "bg-[#442431] py-18 lg:min-h-[530px] lg:py-26";

const photoWrapStyles = "absolute inset-0 -z-20";
const photoStyles = "object-cover object-right lg:object-center";

const mobileOverlayStyles = "absolute inset-0 -z-10 lg:hidden";
const desktopOverlayStyles = "absolute inset-0 -z-10 hidden lg:block";

const fallbackGlowStyles =
  "absolute inset-0 -z-10 bg-[radial-gradient(680px_420px_at_76%_50%,rgb(216_166_161/0.28),transparent_72%)]";

const contentStyles = "max-w-xl lg:max-w-[500px]";

const eyebrowStyles =
  "mb-3 text-xs font-semibold tracking-[0.18em] text-surface/85 uppercase";

const headlineStyles =
  "font-heading text-4xl leading-[1.08] font-semibold tracking-[-0.015em] " +
  "text-surface sm:text-5xl lg:text-[58px]";

const descriptionStyles =
  "mt-4 max-w-[420px] text-base leading-7 text-surface/92 lg:mt-5 lg:text-[17px]";

const actionsStyles = "mt-8 flex flex-wrap items-center gap-3.5";

// Accessible warm dusty-berry pill button (#9B5560 reaches >= 4.5 to 1 with white).
const primaryButtonStyles =
  "group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl " +
  "bg-[#9B5560] px-6 py-3 text-[15px] font-semibold text-surface " +
  "shadow-[0_10px_24px_-10px_rgb(68_36_49/0.55)] transition-colors duration-150 " +
  "hover:bg-[#84454F] focus-visible:outline-surface";

const secondaryButtonStyles =
  "inline-flex min-h-12 items-center justify-center rounded-xl border " +
  "border-surface/45 bg-surface/10 px-6 py-3 text-[15px] font-medium " +
  "text-surface transition-colors duration-150 hover:bg-surface/20 " +
  "focus-visible:outline-surface";

export function BeautyHero({
  hero,
  actionHref,
  secondaryActionHref,
}: BeautyHeroProps) {
  const strength = resolveOverlayOpacity(hero.overlayOpacity);
  const strongPct = Math.round(strength * 100);
  const midPct = Math.round(strength * 68);

  const mobileOverlayStyle: CSSProperties = {
    backgroundColor: `rgb(62 32 45 / ${strongPct}%)`,
  };

  const desktopOverlayStyle: CSSProperties = {
    backgroundImage: `linear-gradient(90deg, rgb(62 32 45 / 95%) 0%, rgb(74 39 54 / ${strongPct}%) 36%, rgb(74 39 54 / ${midPct}%) 54%, transparent 76%)`,
  };

  const showSecondary =
    hero.secondaryAction !== undefined && secondaryActionHref !== undefined;

  return (
    <section aria-label="Beauty collection banner" className={sectionStyles}>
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
        <div aria-hidden="true" className={fallbackGlowStyles} />
      )}

      <StoreContainer>
        <div className={contentStyles}>
          {hero.eyebrow !== undefined && (
            <p className={eyebrowStyles}>{hero.eyebrow}</p>
          )}

          <h1 className={headlineStyles}>{hero.heading}</h1>
          <p className={descriptionStyles}>{hero.text}</p>

          <div className={actionsStyles}>
            <Link href={actionHref} className={primaryButtonStyles}>
              <span>{hero.action.label}</span>
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </Link>

            {showSecondary && hero.secondaryAction !== undefined && (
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
