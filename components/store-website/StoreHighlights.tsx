import type { ReactElement } from "react";
import { BadgeCheck, MessageCircle, Scissors, Truck } from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import type { StoreHighlight, StoreHighlightIcon } from "@/lib/types";

// Short reasons to buy from the store (16.16), in a strip on the
// homepage: each a small icon in the store's accent colour, a bold title
// and one line. Two across on phones, as many as there are (up to four)
// from 1024px, on the light grey background with a line above and below.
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
  handmade: <Scissors aria-hidden="true" className="size-5" />,
  whatsapp: <MessageCircle aria-hidden="true" className="size-5" />,
  quality: <BadgeCheck aria-hidden="true" className="size-5" />,
};

// ── Styles ───────────────────────────────────────────────────

// Light grey strip with lines above and below, 40px inside.
const stripStyles = "border-y border-border bg-background py-10";

// Two across on phones, 24px apart; as many as there are from 1024px.
const listStyles = "grid grid-cols-1 gap-6 sm:grid-cols-2";
const desktopColumns: Record<number, string> = {
  1: "lg:grid-cols-1",
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
};

// Each: the icon beside the words.
const itemStyles = "flex items-start gap-3";

// The icon: a 40px circle in the accent colour, dark icon on it (VS15).
const iconStyles =
  "flex size-10 shrink-0 items-center justify-center rounded-full bg-store-accent " +
  "text-foreground";

// The title: 15px semibold; the line under it: 14px grey.
const titleStyles = "text-[15px] leading-6 font-semibold text-foreground";
const textStyles = "text-sm leading-6 text-muted-foreground";

// The most shown in one row on desktop.
const largestRow = 4;

export function StoreHighlights({ storeName, highlights }: StoreHighlightsProps) {
  if (highlights.length === 0) {
    return null;
  }

  const shown = highlights.slice(0, largestRow);
  const listClasses = `${listStyles} ${desktopColumns[shown.length] ?? ""}`;

  return (
    <section aria-labelledby="store-highlights-heading" className={stripStyles}>
      <StoreContainer>
        {/* Named for screen readers only: the strip speaks for itself. */}
        <h2 id="store-highlights-heading" className="sr-only">
          Why shop with {storeName}
        </h2>
        <ul role="list" className={listClasses}>
          {shown.map((highlight) => (
            <li key={highlight.title} className={itemStyles}>
              <span className={iconStyles}>{highlightIcons[highlight.icon]}</span>
              <div>
                <p className={titleStyles}>{highlight.title}</p>
                <p className={textStyles}>{highlight.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </StoreContainer>
    </section>
  );
}
