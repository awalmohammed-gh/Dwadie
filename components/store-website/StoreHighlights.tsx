import type { ReactElement } from "react";
import {
  BadgeCheck,
  Headphones,
  MessageCircle,
  Scissors,
  Store,
  Truck,
  Zap,
} from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import type { StoreHighlight, StoreHighlightIcon } from "@/lib/types";

// Short reasons to buy from the store (16.16, 16.47), shown beneath the
// hero banner. Supports two visual presentations:
//   - "default" (Artisan and serif templates): a full-width band with a
//     bottom border, outline icons in the store's primary colour and
//     concise one-line titles.
//   - "tech" (Tech template): a contained rounded light-grey (#F4F6F9) card
//     with electric-blue icons, bold titles, optional second-line
//     descriptions and clean vertical dividers on desktop.
//
// Only highlights actually configured for the store are shown (up to four).
//
// Server Component: no client state.

type StoreHighlightsProps = {
  storeName: string;
  highlights: StoreHighlight[];
  /** Visual variant matching the active store template. */
  variant?: "default" | "tech";
};

// Maps plain highlight icon names to Lucide SVG elements so content files
// remain independent of the icon package.
const defaultHighlightIcons: Record<StoreHighlightIcon, ReactElement> = {
  delivery: <Truck aria-hidden="true" className="size-5" />,
  pickup: <Store aria-hidden="true" className="size-5" />,
  handmade: <Scissors aria-hidden="true" className="size-5" />,
  whatsapp: <MessageCircle aria-hidden="true" className="size-5" />,
  quality: <BadgeCheck aria-hidden="true" className="size-5" />,
  selection: <Zap aria-hidden="true" className="size-5" />,
  support: <Headphones aria-hidden="true" className="size-5" />,
};

const techHighlightIcons: Record<StoreHighlightIcon, ReactElement> = {
  delivery: <Truck aria-hidden="true" className="size-6" />,
  pickup: <Store aria-hidden="true" className="size-6" />,
  handmade: <Scissors aria-hidden="true" className="size-6" />,
  whatsapp: <MessageCircle aria-hidden="true" className="size-6" />,
  quality: <BadgeCheck aria-hidden="true" className="size-6" />,
  selection: <Zap aria-hidden="true" className="size-6" />,
  support: <Headphones aria-hidden="true" className="size-6" />,
};

// ── Styles: default strip ────────────────────────────────────

const stripStyles = "border-b border-border bg-store-band py-4";

const listStyles =
  "grid grid-cols-2 gap-x-4 gap-y-3 sm:flex sm:flex-wrap sm:justify-center " +
  "sm:gap-y-3";

const itemStyles =
  "flex items-center gap-2 sm:border-l sm:border-border sm:px-4 sm:first:border-l-0 " +
  "xl:px-6";

const iconStyles = "shrink-0 text-store-primary";
const titleStyles = "text-sm leading-5 font-medium text-foreground";

// ── Styles: Tech contained rounded card ──────────────────────

const techSectionStyles = "pt-8 lg:pt-10";

const techCardStyles =
  "rounded-2xl border border-border bg-store-band px-5 py-5 sm:px-7 lg:px-8 lg:py-6";

const techListStyles =
  "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0";

const techItemStyles =
  "flex items-center gap-3.5 lg:border-l lg:border-border lg:px-6 " +
  "lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0";

const techIconBoxStyles =
  "flex size-11 shrink-0 items-center justify-center rounded-xl bg-surface " +
  "text-store-action ring-1 ring-border";

const techTitleStyles =
  "font-heading text-[15px] leading-5 font-bold text-store-primary";

const techDescriptionStyles =
  "mt-0.5 text-[13px] leading-4.5 text-muted-foreground";

// Maximum items displayed in one strip.
const largestRow = 4;

export function StoreHighlights({
  storeName,
  highlights,
  variant = "default",
}: StoreHighlightsProps) {
  if (highlights.length === 0) {
    return null;
  }

  const shown = highlights.slice(0, largestRow);

  if (variant === "tech") {
    return (
      <section
        aria-labelledby="store-highlights-heading"
        className={techSectionStyles}
      >
        <StoreContainer>
          <h2 id="store-highlights-heading" className="sr-only">
            Why shop with {storeName}
          </h2>
          <div className={techCardStyles}>
            <ul role="list" className={techListStyles}>
              {shown.map((highlight) => (
                <li key={highlight.title} className={techItemStyles}>
                  <span className={techIconBoxStyles}>
                    {techHighlightIcons[highlight.icon]}
                  </span>
                  <div className="min-w-0">
                    <p className={techTitleStyles}>{highlight.title}</p>
                    {highlight.description !== undefined && (
                      <p className={techDescriptionStyles}>
                        {highlight.description}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </StoreContainer>
      </section>
    );
  }

  return (
    <section aria-labelledby="store-highlights-heading" className={stripStyles}>
      <StoreContainer>
        {/* Named for screen readers only: the strip speaks for itself. */}
        <h2 id="store-highlights-heading" className="sr-only">
          Why shop with {storeName}
        </h2>
        <ul role="list" className={listStyles}>
          {shown.map((highlight) => (
            <li key={highlight.title} className={itemStyles}>
              <span className={iconStyles}>
                {defaultHighlightIcons[highlight.icon]}
              </span>
              <span className={titleStyles}>{highlight.title}</span>
            </li>
          ))}
        </ul>
      </StoreContainer>
    </section>
  );
}
