import { StoreContainer } from "@/components/store-website/StoreContainer";
import { storeHighlightIcons } from "@/components/store-website/StoreHighlights";
import type { StoreHighlight } from "@/lib/types";

// Reasons to buy from a Beauty store (17.35), in one strip right under the
// hero: an icon, a title and a line under it. Two across on tablets, one row
// with lines between them from 1024px.
//
// Server Component: no client state.

type BeautyHighlightsProps = {
  storeName: string;
  highlights: StoreHighlight[];
};

const mostHighlights = 4;

// ── Styles ───────────────────────────────────────────────────

const stripStyles = "border-b border-store-primary/12 py-7 lg:py-8";
const listStyles =
  "grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none lg:gap-0";
const itemStyles =
  "flex items-center gap-4 lg:border-l lg:border-store-primary/15 lg:px-7 lg:first:border-l-0 " +
  "lg:first:pl-0 lg:last:pr-0";
const iconStyles = "shrink-0 text-store-primary [&_svg]:size-7 [&_svg]:stroke-[1.4]";
const titleStyles = "font-heading text-[17px] leading-6 font-semibold text-foreground";
const textStyles = "text-sm leading-5 text-muted-foreground";

export function BeautyHighlights({ storeName, highlights }: BeautyHighlightsProps) {
  if (highlights.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="store-highlights-heading" className={stripStyles}>
      <StoreContainer>
        <h2 id="store-highlights-heading" className="sr-only">
          Why shop with {storeName}
        </h2>
        <ul role="list" className={listStyles}>
          {highlights.slice(0, mostHighlights).map((highlight) => (
            <li key={highlight.title} className={itemStyles}>
              <span className={iconStyles}>{storeHighlightIcons[highlight.icon]}</span>
              <div className="min-w-0">
                <p className={titleStyles}>{highlight.title}</p>
                {highlight.description !== undefined && (
                  <p className={textStyles}>{highlight.description}</p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </StoreContainer>
    </section>
  );
}
