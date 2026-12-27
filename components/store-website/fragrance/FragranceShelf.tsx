import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { FragranceProductRow } from "@/components/store-website/fragrance/FragranceProductRow";
import {
  fragranceArrowStyles,
  fragranceContentSpacing,
  fragranceHeaderRow,
  fragranceHeadingStyles,
  fragranceSectionSpacing,
  fragranceTextLinkStyles,
} from "@/components/store-website/fragrance/fragranceStyles";
import type { StoreProductCard } from "@/lib/types";

// A row of products with its heading and "View all", on a Fragrance homepage.
// "dark" stands on the store's main colour, for the offers. Without products
// there is no row.
//
// Server Component: no client state.

type FragranceShelfProps = {
  /** Also the section's address on the page, e.g. "#new-arrivals". */
  id: string;
  heading: string;
  cards: StoreProductCard[];
  storeSlug: string;
  allHref: string;
  look?: "light" | "dark";
  askHref?: string;
};

const lookStyles = {
  light: `text-foreground ${fragranceSectionSpacing}`,
  dark:
    "mt-12 bg-store-primary py-12 text-surface lg:mt-18 lg:py-18 " +
    "[&_a:focus-visible]:outline-surface",
};

export function FragranceShelf({
  id,
  heading,
  cards,
  storeSlug,
  allHref,
  look = "light",
  askHref,
}: FragranceShelfProps) {
  if (cards.length === 0) {
    return null;
  }

  // scroll-mt: a link to the section stops below the header.
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`scroll-mt-16 ${lookStyles[look]}`}
    >
      <StoreContainer>
        <div className={fragranceHeaderRow}>
          <h2 id={`${id}-heading`} className={fragranceHeadingStyles}>
            {heading}
          </h2>
          <Link href={allHref} className={fragranceTextLinkStyles}>
            View all
            <span className="sr-only"> {heading}</span>
            <ArrowRight aria-hidden="true" className={fragranceArrowStyles} />
          </Link>
        </div>
        <FragranceProductRow
          label={heading}
          cards={cards}
          storeSlug={storeSlug}
          askHref={askHref}
          className={fragranceContentSpacing}
        />
      </StoreContainer>
    </section>
  );
}
