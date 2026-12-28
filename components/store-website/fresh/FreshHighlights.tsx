import { StoreContainer } from "@/components/store-website/StoreContainer";
import { storeHighlightIcons } from "@/components/store-website/StoreHighlights";
import type { StoreHighlight } from "@/lib/types";

// The vendor's reasons to buy on a Fresh homepage (17.61), such as delivery,
// pickup and WhatsApp: one slim line between two rules. On phones it is swiped.
//
// Server Component: no state.

type FreshHighlightsProps = {
  storeName: string;
  highlights: StoreHighlight[];
};

const mostShown = 4;

// ── Styles ───────────────────────────────────────────────────

const lineStyles =
  "flex items-center border-y border-border py-3.5 " +
  "max-lg:-mx-4 max-lg:gap-x-8 max-lg:overflow-x-auto max-lg:overscroll-x-none " +
  "max-lg:px-4 max-lg:[scrollbar-width:none] sm:max-lg:-mx-5 sm:max-lg:px-5";
const itemStyles =
  "flex shrink-0 items-center gap-2.5 text-[15px] leading-5 font-semibold whitespace-nowrap " +
  "text-foreground lg:flex-1 lg:border-l lg:border-border lg:pl-6 lg:first:border-l-0 " +
  "lg:first:pl-0 [&_svg]:text-store-primary";

export function FreshHighlights({ storeName, highlights }: FreshHighlightsProps) {
  if (highlights.length === 0) {
    return null;
  }

  return (
    <section aria-label={`Why shop with ${storeName}`}>
      <StoreContainer>
        <ul role="list" className={lineStyles}>
          {highlights.slice(0, mostShown).map(({ icon, title }) => (
            <li key={title} className={itemStyles}>
              {storeHighlightIcons[icon]}
              {title}
            </li>
          ))}
        </ul>
      </StoreContainer>
    </section>
  );
}
