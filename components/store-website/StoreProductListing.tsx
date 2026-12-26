"use client";

import { useState } from "react";
import { StoreProductGrid } from "@/components/store-website/StoreProductGrid";
import { StoreShopToolbar } from "@/components/store-website/StoreShopToolbar";
import { useStoreTemplate } from "@/components/store-website/useStoreTemplate";
import { sortStoreProductCards } from "@/lib/store-listing";
import type {
  ProductSort,
  StoreLayoutStyle,
  StoreProductCard,
  StoreTemplateId,
} from "@/lib/types";

// A store's products with the toolbar above them (16.21, 16.22): the
// count and the order, then the grid in that order. Used by the shop,
// category, search and wishlist pages.
//
// Client Component: it keeps the chosen order while the shopper is on the
// page. The order starts as "Recommended", the store's own.

type StoreProductListingProps = {
  cards: StoreProductCard[];
  storeSlug: string;
  layoutStyle: StoreLayoutStyle;
  /** The template the page was built with. One the vendor saved in this
      browser is used instead (useStoreTemplate). */
  templateId?: StoreTemplateId;
  /** What screen readers call the grid, e.g. "Dresses". */
  label: string;
  emptyTitle?: string;
  emptyDescription?: string;
};

// The grid, 24px under the toolbar.
const gridSpacing = "mt-6";

export function StoreProductListing({
  cards,
  storeSlug,
  layoutStyle,
  templateId,
  label,
  emptyTitle,
  emptyDescription,
}: StoreProductListingProps) {
  const [sort, setSort] = useState<ProductSort>("recommended");
  const shownTemplateId = useStoreTemplate(storeSlug, templateId);

  return (
    <>
      <StoreShopToolbar count={cards.length} sort={sort} onSortChange={setSort} />
      <StoreProductGrid
        cards={sortStoreProductCards(cards, sort)}
        storeSlug={storeSlug}
        layoutStyle={layoutStyle}
        templateId={shownTemplateId}
        label={label}
        emptyTitle={emptyTitle}
        emptyDescription={emptyDescription}
        className={gridSpacing}
      />
    </>
  );
}
