"use client";

import { useState } from "react";
import { MobileFilterButton } from "@/components/marketplace/MobileFilterButton";
import { MobileFilterSheet } from "@/components/marketplace/MobileFilterSheet";
import { SortingControl } from "@/components/marketplace/SortingControl";
import {
  BeautyShopCategories,
  BeautyShopFilters,
} from "@/components/store-website/beauty/BeautyShopFilters";
import { FragranceProductCard } from "@/components/store-website/fragrance/FragranceProductCard";
import {
  fragranceOutlineStyles,
  fragrancePageHeadingStyles,
} from "@/components/store-website/fragrance/fragranceStyles";
import { StoreCategoryLinks } from "@/components/store-website/StoreCategoryLinks";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import {
  StoreShopFromAddress,
  type StoreShopState,
} from "@/components/store-website/StoreShopFromAddress";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Pagination } from "@/components/ui/Pagination";
import { fragranceWords } from "@/lib/fragrance";
import { kindOfCategory, severalKinds } from "@/lib/store-kinds";
import { shopChoicesHref } from "@/lib/store-shop";
import { storeShopHref } from "@/lib/store-website";
import type {
  StoreCategoryLink,
  StorefrontStore,
  StoreKind,
  StoreMenuLink,
  StoreProductCard,
} from "@/lib/types";

// The shop of a Fragrance store, and each of its collections: the name on a
// cream band, then the filters in a column on the left, the scents first, and
// the products on the right.
//
// The filters, the order and the page are in the address
// (StoreShopFromAddress), so "Shop by scent" on the homepage opens the shop
// with one scent already chosen.
//
// Client Component: it opens and closes the filters.

type FragranceShopProps = {
  store: StorefrontStore;
  /** The products of this page: the whole shop, one kind or one category. */
  cards: StoreProductCard[];
  categories: StoreCategoryLink[];
  /** How many products the whole shop has. */
  shopCount: number;
  /** The kind or the category being shown. Left out on the shop page. */
  kind?: StoreKind;
  category?: StoreCategoryLink;
  breadcrumbItems: StoreMenuLink[];
};

// A shop with fewer products than this fits on one screen: no filters.
const fewestToFilter = 5;

// ── Styles ───────────────────────────────────────────────────

const bandStyles = "bg-store-band pb-8 lg:pb-11";
const layoutStyles = "xl:grid xl:grid-cols-[14.5rem_minmax(0,1fr)] xl:items-start xl:gap-12";
const filtersHeaderStyles =
  "flex min-h-11 items-center justify-between border-b border-store-primary/15 pb-3";
const clearStyles =
  "min-h-9 text-sm font-medium text-store-accent underline underline-offset-4";

const toolbarStyles =
  "flex min-h-11 flex-wrap items-center justify-between gap-x-4 gap-y-3 xl:border-b " +
  "xl:border-store-primary/15 xl:pb-3";
const countStyles = "text-[15px] text-muted-foreground max-xl:order-last max-xl:w-full";

const gridStyles = "mt-5 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 xl:mt-6";
const photoSizes = "(min-width: 1024px) 240px, (min-width: 768px) 33vw, 50vw";

const footStyles =
  "mt-10 flex flex-col gap-4 border-t border-store-primary/15 pt-5 md:flex-row md:items-center " +
  "md:justify-between";

export function FragranceShop(props: FragranceShopProps) {
  const { store, cards, kind, category } = props;
  const pageHref = category?.href ?? kind?.href ?? storeShopHref(store);
  return (
    <StoreShopFromAddress cards={cards} pageHref={pageHref}>
      {(shop) => <FragranceShopPage {...props} pageHref={pageHref} shop={shop} />}
    </StoreShopFromAddress>
  );
}

function FragranceShopPage({
  store,
  cards,
  categories,
  shopCount,
  kind,
  category,
  breadcrumbItems,
  pageHref,
  shop,
}: FragranceShopProps & { pageHref: string; shop: StoreShopState }) {
  const [filtersAreOpen, setFiltersAreOpen] = useState(false);

  const { choices, change, clearFilters, chosen, shown, filterCount } = shop;
  const words = fragranceWords(store);
  const pageName = category?.name ?? kind?.name;
  const currentKind = kind ?? kindOfCategory(severalKinds(store, categories), category?.slug);
  const hasFilters = shopCount >= fewestToFilter;

  const countText = `${chosen.length} ${chosen.length === 1 ? words.product : words.products}`;
  const filters = <BeautyShopFilters cards={cards} choices={choices} onChange={change} />;

  return (
    <>
      <div className={bandStyles}>
        <StoreContainer>
          <Breadcrumbs
            items={breadcrumbItems}
            current={pageName ?? "Shop"}
            className="py-5 lg:py-6"
          />
          <h1 className={fragrancePageHeadingStyles}>{pageName ?? words.all}</h1>
          {category?.description !== undefined && category.description !== "" && (
            <p className="mt-2 max-w-[38rem] text-base leading-7 text-foreground/80">
              {category.description}
            </p>
          )}
        </StoreContainer>
      </div>

      <StoreContainer className="pt-7 pb-16 lg:pt-9">
        <div className={hasFilters ? layoutStyles : undefined}>
          {hasFilters && (
            <aside aria-label="Filters" className="max-xl:hidden">
              <div className={filtersHeaderStyles}>
                <h2 className="font-heading text-xl font-medium">Filters</h2>
                {filterCount > 0 && (
                  <button type="button" onClick={clearFilters} className={clearStyles}>
                    Clear all
                  </button>
                )}
              </div>
              <BeautyShopCategories
                store={store}
                categories={categories}
                shopCount={shopCount}
                currentKind={currentKind}
                currentSlug={category?.slug}
              />
              <div className="border-t border-store-primary/15">{filters}</div>
            </aside>
          )}

          <div className="min-w-0">
            <div className={hasFilters ? "xl:hidden" : undefined}>
              <StoreCategoryLinks
                store={store}
                categories={categories}
                currentKind={currentKind}
                currentSlug={category?.slug}
                className="mb-5"
              />
            </div>

            <div className={toolbarStyles}>
              <p role="status" className={countStyles}>
                {countText}
              </p>
              {hasFilters && (
                <MobileFilterButton
                  activeCount={filterCount}
                  expanded={filtersAreOpen}
                  onClick={() => setFiltersAreOpen(true)}
                  className="xl:hidden"
                />
              )}
              <SortingControl
                value={choices.sort}
                onSortChange={(sort) => change({ sort })}
                compactOnMobile
              />
            </div>

            {chosen.length === 0 ? (
              <div className="py-14">
                <h2 className="font-heading text-xl font-medium">Nothing fits these filters</h2>
                <p className="mt-2 text-base leading-7 text-foreground/80">
                  Try a wider price range, or see everything again.
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className={`${fragranceOutlineStyles} mt-5`}
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <>
                <ul
                  role="list"
                  aria-label={pageName ?? `${store.name} products`}
                  className={gridStyles}
                >
                  {shown.cards.map((card) => (
                    <li key={card.slug} className="min-w-0">
                      <FragranceProductCard
                        card={card}
                        storeSlug={store.slug}
                        imageSizes={photoSizes}
                      />
                    </li>
                  ))}
                </ul>
                <div className={footStyles}>
                  <p className="text-[15px] text-muted-foreground">
                    Showing {shown.first} to {shown.last} of {countText}
                  </p>
                  <Pagination
                    currentPage={shown.page}
                    totalPages={shown.pageCount}
                    getPageHref={(page) => shopChoicesHref(pageHref, { ...choices, page })}
                    label="Product pages"
                    className="md:-mr-3"
                  />
                </div>
              </>
            )}
          </div>
        </div>

        <MobileFilterSheet
          open={filtersAreOpen}
          onClose={() => setFiltersAreOpen(false)}
          resultCount={chosen.length}
          activeCount={filterCount}
          onClearAll={clearFilters}
        >
          {filters}
        </MobileFilterSheet>
      </StoreContainer>
    </>
  );
}
