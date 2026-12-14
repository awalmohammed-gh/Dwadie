import { StoreContainer } from "@/components/store-website/StoreContainer";
import { StoreProductGrid } from "@/components/store-website/StoreProductGrid";
import { StoreSectionHeader } from "@/components/store-website/StoreSectionHeader";
import {
  sectionContentSpacing,
  sectionSpacing,
} from "@/components/store-website/storeWebsiteStyles";
import type { StoreLayoutStyle, StoreProductCard } from "@/lib/types";

// The store's chosen products on its homepage (16.18): a heading, "Shop
// all", and the products in the store's grid, one full row at every width
// (16.56).
//
// Server Component: the cards themselves run in the browser.

type StoreFeaturedProductsProps = {
  cards: StoreProductCard[];
  storeSlug: string;
  layoutStyle: StoreLayoutStyle;
  /** The shop's address, for "Shop all". */
  shopHref: string;
};

export function StoreFeaturedProducts({
  cards,
  storeSlug,
  layoutStyle,
  shopHref,
}: StoreFeaturedProductsProps) {
  if (cards.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="store-featured-heading" className={sectionSpacing}>
      <StoreContainer>
        <StoreSectionHeader
          id="store-featured-heading"
          title="Featured products"
          link={{ label: "Shop all", href: shopHref }}
        />
        <StoreProductGrid
          cards={cards}
          storeSlug={storeSlug}
          layoutStyle={layoutStyle}
          label="Featured products"
          oneRow
          className={sectionContentSpacing}
        />
      </StoreContainer>
    </section>
  );
}
