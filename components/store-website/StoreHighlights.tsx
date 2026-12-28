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
import { HangerIcon } from "@/components/ui/HangerIcon";
import type { StoreHighlight, StoreHighlightIcon } from "@/lib/types";

// Short reasons to buy from the store (16.16, 16.47, 17.22), shown beneath
// the hero banner of an Artisan store: a full-width band with a bottom border,
// outline icons in the store's primary colour and concise one-line titles.
//
// The other templates have their own strips (TechHighlights,
// BoutiqueHighlights and so on), most with the same icons.
//
// Only highlights actually configured for the store are shown (up to four).
//
// Server Component: no client state.

type StoreHighlightsProps = {
  storeName: string;
  highlights: StoreHighlight[];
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
  sizing: <HangerIcon className="size-5" />,
};

// ── Styles ───────────────────────────────────────────────────

const stripStyles = "border-b border-border bg-store-band py-4";

const listStyles =
  "grid grid-cols-2 gap-x-4 gap-y-3 sm:flex sm:flex-wrap sm:justify-center " +
  "sm:gap-y-3";

const itemStyles =
  "flex items-center gap-2 sm:border-l sm:border-border sm:px-4 sm:first:border-l-0 xl:px-6";

const iconStyles = "shrink-0 text-store-primary";
const titleStyles = "text-sm leading-5 font-medium text-foreground";

// Maximum items displayed in one strip.
const largestRow = 4;

export function StoreHighlights({ storeName, highlights }: StoreHighlightsProps) {
  if (highlights.length === 0) {
    return null;
  }

  const shown = highlights.slice(0, largestRow);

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
