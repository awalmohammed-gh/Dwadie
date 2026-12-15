import type { ReactElement } from "react";
import {
  Headphones,
  Leaf,
  Scissors,
  ShoppingBag,
  Sparkles,
  Store,
  Truck,
} from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import type { StoreHighlight, StoreHighlightIcon } from "@/lib/types";

// Template 4 (Beauty) Service Highlights Strip.
//
// Elegant slim row right beneath the Beauty hero banner showing only the
// highlights configured by the vendor (up to four), separated by delicate
// vertical dividers on desktop.
//
// Server Component: no client state.

type BeautyHighlightsProps = {
  storeName: string;
  highlights: StoreHighlight[];
};

const icons: Record<StoreHighlightIcon, ReactElement> = {
  delivery: <Truck aria-hidden="true" strokeWidth={1.6} className="size-6" />,
  pickup: <Store aria-hidden="true" strokeWidth={1.6} className="size-6" />,
  quality: <Leaf aria-hidden="true" strokeWidth={1.6} className="size-6" />,
  whatsapp: (
    <ShoppingBag aria-hidden="true" strokeWidth={1.6} className="size-6" />
  ),
  support: (
    <Headphones aria-hidden="true" strokeWidth={1.6} className="size-6" />
  ),
  handmade: <Scissors aria-hidden="true" strokeWidth={1.6} className="size-6" />,
  selection: (
    <Sparkles aria-hidden="true" strokeWidth={1.6} className="size-6" />
  ),
};

// ── Styles ───────────────────────────────────────────────────

const stripStyles = "border-b border-border/70 bg-surface/75 py-5";

const gridStyles =
  "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0";

const itemStyles =
  "flex items-center gap-3.5 lg:border-l lg:border-border lg:px-6 " +
  "lg:first:border-l-0 lg:first:pl-0 lg:last:pr-0";

const iconStyles = "shrink-0 text-store-primary";

const titleStyles = "text-sm leading-5 font-semibold text-[#292529]";
const descStyles = "text-xs leading-4.5 text-muted-foreground";

export function BeautyHighlights({
  storeName,
  highlights,
}: BeautyHighlightsProps) {
  if (highlights.length === 0) {
    return null;
  }

  const shown = highlights.slice(0, 4);

  return (
    <section
      aria-labelledby="beauty-highlights-heading"
      className={stripStyles}
    >
      <StoreContainer>
        <h2 id="beauty-highlights-heading" className="sr-only">
          Why shop with {storeName}
        </h2>
        <ul role="list" className={gridStyles}>
          {shown.map((item) => (
            <li key={item.title} className={itemStyles}>
              <span className={iconStyles}>{icons[item.icon]}</span>
              <div className="min-w-0">
                <p className={titleStyles}>{item.title}</p>
                {item.description !== undefined && (
                  <p className={descStyles}>{item.description}</p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </StoreContainer>
    </section>
  );
}
