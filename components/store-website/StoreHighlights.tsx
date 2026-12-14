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

// Short reasons to buy from the store (16.16, 16.47), in one slim strip
// under the hero: each an outline icon in the store's colour and a few
// words. On a deeper cream band with a line under it.
//
//   phones       two across
//   from 640px   one centred row, thin lines between them
//
// Up to four are shown.
//
// Server Component: no state.

type StoreHighlightsProps = {
  storeName: string;
  highlights: StoreHighlight[];
};

// Each icon word in the content (16.3) and the drawing it shows. The
// content never names an icon library, so it is matched only here.
const highlightIcons: Record<StoreHighlightIcon, ReactElement> = {
  delivery: <Truck aria-hidden="true" className="size-5" />,
  pickup: <Store aria-hidden="true" className="size-5" />,
  handmade: <Scissors aria-hidden="true" className="size-5" />,
  whatsapp: <MessageCircle aria-hidden="true" className="size-5" />,
  quality: <BadgeCheck aria-hidden="true" className="size-5" />,
  selection: <Zap aria-hidden="true" className="size-5" />,
  support: <Headphones aria-hidden="true" className="size-5" />,
};

// ── Styles ───────────────────────────────────────────────────

// The deeper cream band with a light line under it, 16px inside.
const stripStyles = "border-b border-border bg-store-band py-4";

// Phones: two across, 16px apart. From 640px: one centred row, wrapping
// if there is no room.
const listStyles =
  "grid grid-cols-2 gap-x-4 gap-y-3 sm:flex sm:flex-wrap sm:justify-center " +
  "sm:gap-y-3";

// Each: the icon 8px before the words. From 640px, 16px either side (24px
// from 1280px, so four fit on one line at 1024px) and a thin line before
// every one but the first.
const itemStyles =
  "flex items-center gap-2 sm:border-l sm:border-border sm:px-4 sm:first:border-l-0 " +
  "xl:px-6";

// The icon in the store's colour.
const iconStyles = "shrink-0 text-store-primary";

// The words: 14px medium, near black.
const titleStyles = "text-sm leading-5 font-medium text-foreground";

// The most shown.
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
              <span className={iconStyles}>{highlightIcons[highlight.icon]}</span>
              <span className={titleStyles}>{highlight.title}</span>
            </li>
          ))}
        </ul>
      </StoreContainer>
    </section>
  );
}
