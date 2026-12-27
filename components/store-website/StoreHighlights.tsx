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

// Short reasons to buy from the store (16.16, 16.47, 17.22), shown beneath
// the hero banner. Supports two visual presentations:
//   - "default" (Artisan template): a full-width band with a bottom border,
//     outline icons in the store's primary colour and concise one-line
//     titles.
//   - "boutique" (Boutique template): the same strip on the ivory page
//     colour instead of a band, with charcoal lines between the reasons and
//     a lighter one underneath.
//
// The Tech template has its own strip (TechHighlights).
//
// Only highlights actually configured for the store are shown (up to four).
//
// Server Component: no client state.

type StoreHighlightsProps = {
  storeName: string;
  highlights: StoreHighlight[];
  /** Visual variant matching the active store template. */
  variant?: "default" | "boutique";
};

// Maps plain highlight icon names to Lucide SVG elements so content files
// remain independent of the icon package.
export const storeHighlightIcons: Record<StoreHighlightIcon, ReactElement> = {
  delivery: <Truck aria-hidden="true" className="size-5" />,
  pickup: <Store aria-hidden="true" className="size-5" />,
  handmade: <Scissors aria-hidden="true" className="size-5" />,
  whatsapp: <MessageCircle aria-hidden="true" className="size-5" />,
  quality: <BadgeCheck aria-hidden="true" className="size-5" />,
  selection: <Zap aria-hidden="true" className="size-5" />,
  support: <Headphones aria-hidden="true" className="size-5" />,
};

// ── Styles: default strip ────────────────────────────────────

const stripStyles = "border-b py-4";

const listStyles =
  "grid grid-cols-2 gap-x-4 gap-y-3 sm:flex sm:flex-wrap sm:justify-center " +
  "sm:gap-y-3";

const itemStyles =
  "flex items-center gap-2 sm:border-l sm:px-4 sm:first:border-l-0 xl:px-6";

// Boutique stays two across until all four fit on one line (17.32), so no
// line is left standing at the start of a second row.
const boutiqueListStyles =
  "grid grid-cols-2 gap-x-4 gap-y-3 lg:flex lg:justify-center";
const boutiqueItemStyles =
  "flex items-center gap-2 lg:border-l lg:px-4 lg:first:border-l-0 xl:px-6";

// The strip's background and the line underneath it.
const defaultStripColours = "border-border bg-store-band";
const boutiqueStripColours = "border-store-primary/15 bg-store-page";

// The lines between the reasons, where they stand in a row.
const defaultDividerColour = "sm:border-border";
const boutiqueDividerColour = "lg:border-store-primary/30";

const iconStyles = "shrink-0 text-store-primary";
const titleStyles = "text-sm leading-5 font-medium text-foreground";

// ── Styles: Tech ─────────────────────────────────────────────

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

  let stripColours = defaultStripColours;
  let dividerColour = defaultDividerColour;
  let listLayout = listStyles;
  let itemLayout = itemStyles;
  if (variant === "boutique") {
    stripColours = boutiqueStripColours;
    dividerColour = boutiqueDividerColour;
    listLayout = boutiqueListStyles;
    itemLayout = boutiqueItemStyles;
  }

  return (
    <section
      aria-labelledby="store-highlights-heading"
      className={`${stripStyles} ${stripColours}`}
    >
      <StoreContainer>
        {/* Named for screen readers only: the strip speaks for itself. */}
        <h2 id="store-highlights-heading" className="sr-only">
          Why shop with {storeName}
        </h2>
        <ul role="list" className={listLayout}>
          {shown.map((highlight) => (
            <li key={highlight.title} className={`${itemLayout} ${dividerColour}`}>
              <span className={iconStyles}>
                {storeHighlightIcons[highlight.icon]}
              </span>
              <span className={titleStyles}>{highlight.title}</span>
            </li>
          ))}
        </ul>
      </StoreContainer>
    </section>
  );
}
