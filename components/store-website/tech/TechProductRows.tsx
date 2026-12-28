import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { StoreProductGrid } from "@/components/store-website/StoreProductGrid";
import { TechSmallCard } from "@/components/store-website/tech/TechSmallCard";
import {
  techArrowStyles,
  techHeaderRow,
  techHeadingStyles,
  techTextLinkStyles,
} from "@/components/store-website/tech/techStyles";
import type { StoreLayoutStyle, StoreProductCard } from "@/lib/types";

// The products on a Tech homepage (17.34), in one or two groups, for example
// "New arrivals" with "Featured products" under it. Each group has the whole
// width.
//
// A group of four or more is one row of compact cards. A smaller one uses the
// larger cards of the shop's own pages, so the row never looks half empty.
//
// Server Component: the cards themselves run in the browser.

export type TechProductGroup = {
  heading: string;
  /** Unique on the page: it ties the section to its heading. */
  headingId: string;
  cards: StoreProductCard[];
};

type TechProductRowsProps = {
  groups: TechProductGroup[];
  storeSlug: string;
  layoutStyle: StoreLayoutStyle;
  shopHref: string;
};

const fewestInCompactRow = 4;
const mostInCompactRow = 5;

// ── Styles ───────────────────────────────────────────────────

// A row to swipe on phones. relative keeps hidden words inside it.
const compactListStyles =
  "relative mt-3 lg:mt-5 -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 " +
  "sm:-mx-5 sm:scroll-px-5 sm:px-5 " +
  "[&>li]:w-[42%] [&>li]:max-w-44 [&>li]:shrink-0 [&>li]:snap-start " +
  "md:mx-0 md:grid md:overflow-visible md:px-0 md:[&>li]:w-auto md:[&>li]:max-w-none lg:gap-4";

function GroupHeading({ group, shopHref }: { group: TechProductGroup; shopHref: string }) {
  return (
    <div className={techHeaderRow}>
      <h2 id={group.headingId} className={techHeadingStyles}>
        {group.heading}
      </h2>
      <Link href={shopHref} className={techTextLinkStyles}>
        Shop all
        <ArrowRight aria-hidden="true" className={techArrowStyles} />
      </Link>
    </div>
  );
}

type TechProductGroupRowProps = {
  group: TechProductGroup;
  storeSlug: string;
  layoutStyle: StoreLayoutStyle;
  shopHref: string;
};

/** One group: its heading and its products. Also under a product and under the
    cart (19.1), where the page already sets the width. */
export function TechProductGroupRow({
  group,
  storeSlug,
  layoutStyle,
  shopHref,
}: TechProductGroupRowProps) {
  return (
    <>
      <GroupHeading group={group} shopHref={shopHref} />
      {group.cards.length >= fewestInCompactRow ? (
        <CompactRow group={group} storeSlug={storeSlug} />
      ) : (
        <StoreProductGrid
          cards={group.cards}
          storeSlug={storeSlug}
          layoutStyle={layoutStyle}
          templateId="tech"
          label={group.heading}
          oneRow
          className="mt-3 lg:mt-5"
        />
      )}
    </>
  );
}

type CompactRowProps = {
  group: TechProductGroup;
  storeSlug: string;
};

function CompactRow({ group, storeSlug }: CompactRowProps) {
  const cards = group.cards.slice(0, mostInCompactRow);
  const columns = cards.length === mostInCompactRow ? "md:grid-cols-5" : "md:grid-cols-4";

  return (
    <ul role="list" aria-labelledby={group.headingId} className={`${compactListStyles} ${columns}`}>
      {cards.map((card) => (
        <li key={card.slug} className="min-w-0">
          <TechSmallCard
            card={card}
            storeSlug={storeSlug}
            look="plain"
            imageSizes="(min-width: 1320px) 300px, (min-width: 768px) 24vw, 42vw"
          />
        </li>
      ))}
    </ul>
  );
}

export function TechProductRows({
  groups,
  storeSlug,
  layoutStyle,
  shopHref,
}: TechProductRowsProps) {
  const shown = groups.filter(({ cards }) => cards.length > 0);

  return shown.map((group) => (
    <section key={group.headingId} aria-labelledby={group.headingId}>
      <StoreContainer>
        <TechProductGroupRow
          group={group}
          storeSlug={storeSlug}
          layoutStyle={layoutStyle}
          shopHref={shopHref}
        />
      </StoreContainer>
    </section>
  ));
}
