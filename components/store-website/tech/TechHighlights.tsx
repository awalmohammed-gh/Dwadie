import { StoreContainer } from "@/components/store-website/StoreContainer";
import { storeHighlightIcons } from "@/components/store-website/StoreHighlights";
import type { StoreHighlight } from "@/lib/types";

// Reasons to buy from a Tech store (17.34), in one pale grey strip: an icon
// in the store's colour, a title and a line under it, with a line between
// them. Four stand two across on tablets, and every number in
// one row from 1024px.
//
// Server Component: no client state.

type TechHighlightsProps = {
  storeName: string;
  highlights: StoreHighlight[];
};

const mostHighlights = 4;

// ── Styles ───────────────────────────────────────────────────

const listStyles =
  "grid gap-x-6 gap-y-4 rounded-xl bg-store-band px-5 py-5 " +
  "lg:auto-cols-fr lg:grid-flow-col lg:grid-cols-none lg:gap-0 lg:px-2";
const tabletColumns: Record<number, string> = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-3",
  4: "sm:grid-cols-2",
};
const itemStyles =
  "flex items-center gap-3.5 lg:border-l lg:border-foreground/15 lg:px-6 lg:first:border-l-0";
const iconStyles = "shrink-0 text-store-action [&_svg]:size-7 [&_svg]:stroke-[1.75]";

export function TechHighlights({ storeName, highlights }: TechHighlightsProps) {
  if (highlights.length === 0) {
    return null;
  }

  const shown = highlights.slice(0, mostHighlights);

  return (
    <section aria-labelledby="store-highlights-heading">
      <StoreContainer>
        <h2 id="store-highlights-heading" className="sr-only">
          Why shop with {storeName}
        </h2>
        <ul role="list" className={`${listStyles} ${tabletColumns[shown.length] ?? ""}`}>
          {shown.map((highlight) => (
            <li key={highlight.title} className={itemStyles}>
              <span className={iconStyles}>{storeHighlightIcons[highlight.icon]}</span>
              <div className="min-w-0">
                <p className="text-[15px] leading-5 font-bold text-foreground">{highlight.title}</p>
                {highlight.description !== undefined && (
                  <p className="mt-0.5 text-[13px] leading-[1.125rem] text-muted-foreground">
                    {highlight.description}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </StoreContainer>
    </section>
  );
}
