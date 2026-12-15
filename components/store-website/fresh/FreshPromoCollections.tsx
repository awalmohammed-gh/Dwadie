import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { StoreProductGrid } from "@/components/store-website/StoreProductGrid";
import type { StoreLayoutStyle, StoreProductCard } from "@/lib/types";

// Template 3 (Fresh) Phase 6: Optional promotional grocery collections.
//
// Renders optional named product shelves configured by the grocery vendor
// (such as "Fresh arrivals", "Pantry essentials", "Seasonal produce" or
// "Special offers"). Any shelf whose resolved product list is empty is
// hidden automatically so empty headings never appear.
//
// Server Component: product cards run as Client Components.

export type ResolvedFreshShelf = {
  id: string;
  title: string;
  cards: StoreProductCard[];
};

type FreshPromoCollectionsProps = {
  shelves: ResolvedFreshShelf[];
  storeSlug: string;
  layoutStyle: StoreLayoutStyle;
  shopHref: string;
};

// ── Styles ───────────────────────────────────────────────────

const shelfSectionStyles = "py-10 lg:py-14";

const headerRowStyles =
  "flex flex-wrap items-baseline justify-between gap-4";

const headingStyles =
  "font-heading text-2xl leading-tight font-extrabold tracking-tight " +
  "text-foreground lg:text-[28px]";

const viewMoreStyles =
  "group inline-flex min-h-10 items-center gap-1 text-sm font-bold " +
  "text-[#CE5F14] transition-colors duration-150 hover:text-[#A84B0E]";

export function FreshPromoCollections({
  shelves,
  storeSlug,
  layoutStyle,
  shopHref,
}: FreshPromoCollectionsProps) {
  const populatedShelves = shelves.filter((shelf) => shelf.cards.length > 0);
  if (populatedShelves.length === 0) {
    return null;
  }

  return (
    <>
      {populatedShelves.map((shelf) => {
        const headingId = `fresh-shelf-${shelf.id}`;
        return (
          <section
            key={shelf.id}
            aria-labelledby={headingId}
            className={shelfSectionStyles}
          >
            <StoreContainer>
              <div className={headerRowStyles}>
                <h2 id={headingId} className={headingStyles}>
                  {shelf.title}
                </h2>
                <Link href={shopHref} className={viewMoreStyles}>
                  <span>View More Products</span>
                  <ChevronRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  />
                </Link>
              </div>

              <StoreProductGrid
                cards={shelf.cards}
                storeSlug={storeSlug}
                layoutStyle={layoutStyle}
                templateId="fresh"
                label={shelf.title}
                oneRow
                className="mt-7 lg:mt-8"
              />
            </StoreContainer>
          </section>
        );
      })}
    </>
  );
}
