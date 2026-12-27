import { StoreContainer } from "@/components/store-website/StoreContainer";
import { storeHighlightIcons } from "@/components/store-website/StoreHighlights";
import type { StoreHighlight } from "@/lib/types";

// Reasons to buy from a Fragrance store, in one cream strip right under the
// opening: an icon, a title and a line under it, with a rule between them.
//
// Server Component: no client state.

type FragranceHighlightsProps = {
  storeName: string;
  highlights: StoreHighlight[];
};

const mostHighlights = 4;

// ── Styles ───────────────────────────────────────────────────

const stripStyles = "bg-store-band py-6 lg:py-7";
const listStyles = "grid gap-y-5 md:auto-cols-fr md:grid-flow-col";
const itemStyles =
  "flex items-center gap-4 md:border-l md:border-store-primary/15 md:px-5 " +
  "md:first:border-l-0 md:first:pl-0 md:last:pr-0 lg:px-9";
const iconStyles = "shrink-0 text-store-accent [&_svg]:size-7 [&_svg]:stroke-[1.4]";
const titleStyles = "font-heading text-[17px] leading-6 font-semibold text-foreground";
const textStyles = "text-sm leading-5 text-foreground/75";

export function FragranceHighlights({ storeName, highlights }: FragranceHighlightsProps) {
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
