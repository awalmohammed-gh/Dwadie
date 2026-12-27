import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { StoreProductGrid } from "@/components/store-website/StoreProductGrid";
import {
  techArrowStyles,
  techHeaderRow,
  techHeadingStyles,
  techSectionSpacing,
  techTextLinkStyles,
} from "@/components/store-website/tech/techStyles";
import type { StoreLayoutStyle, StoreProductCard } from "@/lib/types";

// Products on a Tech homepage (17.33), in the ruled catalogue grid the shop
// page uses (StoreProductGrid). "Featured products" is one row; "More to
// explore" may take two.
//
// Server Component: the cards themselves run in the browser.

type TechFeaturedProductsProps = {
  heading: string;
  /** Unique on the page: it ties the section to its heading. */
  headingId: string;
  /** Keep to one full row. */
  oneRow?: boolean;
  cards: StoreProductCard[];
  storeSlug: string;
  layoutStyle: StoreLayoutStyle;
  shopHref: string;
};

export function TechFeaturedProducts({
  heading,
  headingId,
  oneRow = false,
  cards,
  storeSlug,
  layoutStyle,
  shopHref,
}: TechFeaturedProductsProps) {
  if (cards.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby={headingId} className={techSectionSpacing}>
      <StoreContainer>
        <div className={techHeaderRow}>
          <h2 id={headingId} className={techHeadingStyles}>
            {heading}
          </h2>
          <Link href={shopHref} className={techTextLinkStyles}>
            Shop all
            <ArrowRight aria-hidden="true" className={techArrowStyles} />
          </Link>
        </div>

        <StoreProductGrid
          cards={cards}
          storeSlug={storeSlug}
          layoutStyle={layoutStyle}
          templateId="tech"
          label={heading}
          oneRow={oneRow}
          className="mt-4 lg:mt-7"
        />
      </StoreContainer>
    </section>
  );
}
