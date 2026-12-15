import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import type { StoreHeroContent } from "@/lib/types";

// Template 3 (Fresh) Phase 2: Grocery hero banner.
//
// Full-width photographic banner featuring fresh produce, groceries or
// packaged provisions:
//   - Rich Fresh Green (`var(--color-store-primary)`, #17643B by default)
//     directional overlay customizable via `hero.overlayOpacity` so left
//     copy stays crystal-clear while produce baskets shine on the right.
//   - Bold Plus Jakarta Sans headline, concise description and a warm
//     accessible Orange pill call-to-action button ("Shop Groceries >").
//
// Server Component: no client state.

type FreshHeroProps = {
  hero: StoreHeroContent;
  actionHref: string;
  secondaryActionHref?: string;
};

const defaultOverlayOpacity = 0.86;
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
  "relative isolate flex min-h-[400px] items-center overflow-hidden " +
  "bg-store-primary py-16 lg:min-h-[490px] lg:py-22";

const photoWrapStyles = "absolute inset-0 -z-20";
const photoStyles = "object-cover object-right lg:object-center";

const mobileOverlayStyles = "absolute inset-0 -z-10 lg:hidden";
const desktopOverlayStyles = "absolute inset-0 -z-10 hidden lg:block";

const fallbackGlowStyles =
  "absolute inset-0 -z-10 bg-[radial-gradient(680px_380px_at_78%_50%,rgb(230_129_50/0.26),transparent_70%)]";

const contentStyles = "max-w-xl lg:max-w-[500px]";

const eyebrowStyles =
  "mb-3 inline-flex rounded-full bg-surface/15 px-3 py-1 text-xs " +
  "font-bold tracking-wider text-surface uppercase";

const headlineStyles =
  "font-heading text-4xl leading-[1.08] font-extrabold tracking-[-0.02em] " +
  "text-surface sm:text-5xl lg:text-[54px]";

const accentBarStyles =
  "mt-3 h-1 w-24 rounded-full bg-[#F59E42]";

const descriptionStyles =
  "mt-4 max-w-[430px] text-base leading-7 text-surface/92 lg:text-[17px]";

const actionsStyles = "mt-7 flex flex-wrap items-center gap-3.5 lg:mt-8";

// Accessible warm orange pill button (#CE5F14 achieves >= 4.5 to 1 with white).
const primaryPillStyles =
  "group inline-flex min-h-12 items-center justify-center gap-2 rounded-full " +
  "bg-[#CE5F14] px-7 py-3 text-[15px] font-bold text-surface " +
  "shadow-[0_10px_24px_-8px_rgb(206_95_20/0.55)] transition-colors duration-150 " +
  "hover:bg-[#B55210] focus-visible:outline-surface";

const secondaryPillStyles =
  "inline-flex min-h-12 items-center justify-center rounded-full border " +
  "border-surface/45 bg-surface/10 px-6 py-3 text-[15px] font-semibold " +
  "text-surface transition-colors duration-150 hover:bg-surface/20 " +
  "focus-visible:outline-surface";

export function FreshHero({
  hero,
  actionHref,
  secondaryActionHref,
}: FreshHeroProps) {
  const strength = resolveOverlayOpacity(hero.overlayOpacity);
  const strongPct = Math.round(strength * 100);
  const midPct = Math.round(strength * 70);

  const mobileOverlayStyle: CSSProperties = {
    backgroundColor: `color-mix(in srgb, var(--color-store-primary) ${strongPct}%, transparent)`,
  };

  const desktopOverlayStyle: CSSProperties = {
    backgroundImage: `linear-gradient(90deg, var(--color-store-primary) 0%, color-mix(in srgb, var(--color-store-primary) ${strongPct}%, transparent) 38%, color-mix(in srgb, var(--color-store-primary) ${midPct}%, transparent) 54%, transparent 75%)`,
  };

  const showSecondary =
    hero.secondaryAction !== undefined && secondaryActionHref !== undefined;

  return (
    <section aria-label="Fresh groceries banner" className={sectionStyles}>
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
          <div aria-hidden="true" className={accentBarStyles} />

          <p className={descriptionStyles}>{hero.text}</p>

          <div className={actionsStyles}>
            <Link href={actionHref} className={primaryPillStyles}>
              <span>{hero.action.label}</span>
              <ChevronRight
                aria-hidden="true"
                className="size-4.5 transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </Link>

            {showSecondary && hero.secondaryAction !== undefined && (
              <Link href={secondaryActionHref} className={secondaryPillStyles}>
                {hero.secondaryAction.label}
              </Link>
            )}
          </div>
        </div>
      </StoreContainer>
    </section>
  );
}
