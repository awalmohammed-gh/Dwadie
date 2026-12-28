import type { ReactElement } from "react";
import { storeHighlightIcons } from "@/components/store-website/StoreHighlights";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { WhatsAppIcon } from "@/app/_components/WhatsAppIcon";
import type { StoreHighlight, StoreHighlightIcon } from "@/lib/types";

// The vendor's reasons to buy, right under the opening of a Boutique homepage:
// one quiet line with a thin line between each. On phones they share the row,
// each with its icon above it.
//
// Server Component: no client state.

type BoutiqueHighlightsProps = {
  storeName: string;
  highlights: StoreHighlight[];
};

const mostShown = 4;

const icons: Record<StoreHighlightIcon, ReactElement> = {
  ...storeHighlightIcons,
  whatsapp: <WhatsAppIcon className="size-5" />,
};

// ── Styles ───────────────────────────────────────────────────

const stripStyles = "bg-store-band/45 py-3.5 lg:py-3";
const listStyles =
  "flex justify-center divide-x divide-foreground/20 max-sm:-mx-2 max-sm:has-[li:nth-child(4)]:grid " +
  "max-sm:has-[li:nth-child(4)]:grid-cols-2 max-sm:has-[li:nth-child(4)]:gap-y-4 " +
  "max-sm:has-[li:nth-child(4)]:divide-x-0";
const itemStyles =
  "flex min-w-0 items-center justify-center gap-2.5 px-2 text-foreground max-sm:flex-1 " +
  "max-sm:flex-col max-sm:gap-1.5 max-sm:text-center sm:px-5 lg:min-h-8 lg:px-10 xl:px-16";
const titleStyles = "text-xs leading-4 font-medium text-balance sm:text-sm sm:leading-5";

export function BoutiqueHighlights({ storeName, highlights }: BoutiqueHighlightsProps) {
  if (highlights.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="store-highlights-heading" className={stripStyles}>
      <StoreContainer>
        {/* Named for screen readers only: the strip speaks for itself. */}
        <h2 id="store-highlights-heading" className="sr-only">
          Why shop with {storeName}
        </h2>
        <ul role="list" className={listStyles}>
          {highlights.slice(0, mostShown).map(({ icon, title }) => (
            <li key={title} className={itemStyles}>
              <span className="shrink-0">{icons[icon]}</span>
              <span className={titleStyles}>{title}</span>
            </li>
          ))}
        </ul>
      </StoreContainer>
    </section>
  );
}
