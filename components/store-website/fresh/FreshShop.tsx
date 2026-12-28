"use client";

import { useState } from "react";
import { ShoppingBasket, X } from "lucide-react";
import { MobileFilterButton } from "@/components/marketplace/MobileFilterButton";
import { MobileFilterSheet } from "@/components/marketplace/MobileFilterSheet";
import { SortingControl } from "@/components/marketplace/SortingControl";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import {
  StoreShopFromAddress,
  type StoreShopState,
} from "@/components/store-website/StoreShopFromAddress";
import { FreshProductCard } from "@/components/store-website/fresh/FreshProductCard";
import { FreshBasketBar, FreshBasketPanel } from "@/components/store-website/fresh/FreshShopBasket";
import { FreshShopFilters } from "@/components/store-website/fresh/FreshShopFilters";
import {
  freshButtonStyles,
  freshPageHeadingStyles,
  freshSectionHeadingStyles,
  freshShelvesStyles,
} from "@/components/store-website/fresh/freshStyles";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { EmptyState } from "@/components/ui/EmptyState";
import { Pagination } from "@/components/ui/Pagination";
import { kindOfCategory, severalKinds } from "@/lib/store-kinds";
import { activeFilters, shopChoicesHref, shownProductsText } from "@/lib/store-shop";
import { storeShopHref } from "@/lib/store-website";
import type {
  StoreCategoryLink,
  StorefrontStore,
  StoreKind,
  StoreMenuLink,
  StoreProductCard,
} from "@/lib/types";

// The shop of a Fresh store, and each of its categories and kinds of products
// (17.62), made for filling a basket quickly:
//
//   from 1024px  categories and filters on the left, the products, and the
//                basket on the right, which stays in view
//   smaller      the filters behind a button, and the basket in a bar at the
//                bottom of the screen
//
// The filters, the order and the page are in the address (StoreShopFromAddress),
// so a refresh and a shared link show the same products.
//
// Client Component: it opens the filters on phones.

type FreshShopProps = {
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

const productsOnPage = 12;

// A shop with fewer products than this fits on one screen: no filters.
const fewestToFilter = 5;

// ── Styles ───────────────────────────────────────────────────

// The filters, the order and the page numbers are shared with other designs.
// Here their own colours all become the store's.
const pageStyles =
  "pt-5 pb-12 lg:pt-7 lg:pb-20 " +
  "[--color-forest:var(--color-store-primary)] [--color-primary:var(--color-store-primary)] " +
  "[--color-primary-hover:var(--color-store-primary-hover)] [--color-muted:var(--color-store-band)]";

const layouts = {
  withFilters:
    "lg:grid-cols-[11.5rem_minmax(0,1fr)_16.5rem] xl:grid-cols-[13rem_minmax(0,1fr)_18.5rem]",
  withoutFilters: "lg:grid-cols-[minmax(0,1fr)_16.5rem] xl:grid-cols-[minmax(0,1fr)_18.5rem]",
};
const layoutStyles = "mt-5 lg:mt-7 lg:grid lg:gap-6 xl:gap-8";

const toolbarStyles = "flex min-h-11 flex-wrap items-center gap-3 max-md:justify-between";
// On phones the count is under the two buttons, just above the products.
const countStyles = "text-[15px] font-medium max-md:order-last max-md:w-full md:mr-auto";

// On the narrowest phones it gets smaller, to stay beside the filters.
const sortStyles = "max-md:max-w-46 max-md:flex-1";

const chosenFiltersStyles = "mt-3 flex flex-wrap items-center gap-2";
const chosenFilterStyles =
  "inline-flex min-h-9 items-center gap-1.5 rounded-md bg-store-band py-1.5 pr-2.5 pl-3.5 " +
  "text-left text-sm font-semibold transition-colors duration-150 hover:text-store-primary " +
  "pointer-coarse:min-h-11";
const clearStyles =
  "min-h-11 px-2 text-sm font-bold text-store-accent underline-offset-4 hover:underline";

const gridStyles = `${freshShelvesStyles} mt-4 md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3`;
const photoSizes = "(min-width: 1024px) 220px, (min-width: 768px) 33vw, 50vw";

export function FreshShop(props: FreshShopProps) {
  const { store, cards, kind, category } = props;
  const pageHref = category?.href ?? kind?.href ?? storeShopHref(store);
  return (
    <StoreShopFromAddress cards={cards} pageHref={pageHref} perPage={productsOnPage}>
      {(shop) => <FreshShopPage {...props} pageHref={pageHref} shop={shop} />}
    </StoreShopFromAddress>
  );
}

function FreshShopPage({
  store,
  cards,
  categories,
  shopCount,
  kind,
  category,
  breadcrumbItems,
  pageHref,
  shop,
}: FreshShopProps & { pageHref: string; shop: StoreShopState }) {
  const [filtersAreOpen, setFiltersAreOpen] = useState(false);

  const { choices, change, clearFilters, chosen, shown, filterCount } = shop;
  const pageName = category?.name ?? kind?.name;
  const hasFilters = shopCount >= fewestToFilter;

  // The same in the column and in the sheet.
  const filters = (
    <FreshShopFilters
      cards={cards}
      choices={choices}
      onChange={change}
      categoryList={{
        store,
        categories,
        shopCount,
        currentKind: kind ?? kindOfCategory(severalKinds(store, categories), category?.slug),
        currentSlug: category?.slug,
        onChoose: () => setFiltersAreOpen(false),
      }}
    />
  );

  return (
    <>
      <StoreContainer className={pageStyles}>
        <Breadcrumbs items={breadcrumbItems} current={pageName ?? "Shop"} />
        <h1 className={`${freshPageHeadingStyles} mt-3 wrap-break-word`}>
          {pageName ?? "All products"}
        </h1>
        {category?.description !== undefined && (
          <p className="mt-1.5 max-w-2xl text-base leading-7 text-foreground/80">
            {category.description}
          </p>
        )}

        <div className={`${layoutStyles} ${hasFilters ? layouts.withFilters : layouts.withoutFilters}`}>
          {hasFilters && (
            <aside aria-label="Filters" className="max-lg:hidden">
              {filters}
            </aside>
          )}

          <div className="min-w-0">
            {cards.length > 0 && (
              <div className={toolbarStyles}>
                <p role="status" className={countStyles}>
                  {shownProductsText(chosen.length, shown)}
                </p>
                {hasFilters && (
                  <MobileFilterButton
                    activeCount={filterCount}
                    expanded={filtersAreOpen}
                    onClick={() => setFiltersAreOpen(true)}
                    className="lg:hidden"
                  />
                )}
                <SortingControl
                  value={choices.sort}
                  onSortChange={(sort) => change({ sort })}
                  labelInside
                  className={sortStyles}
                />
              </div>
            )}

            {filterCount > 0 && (
              <div role="group" aria-label="Chosen filters" className={chosenFiltersStyles}>
                {activeFilters(choices).map(({ label, without }) => (
                  <button
                    key={label}
                    type="button"
                    aria-label={`Remove ${label}`}
                    onClick={() => change(without)}
                    className={chosenFilterStyles}
                  >
                    {label}
                    <X aria-hidden="true" className="size-4 shrink-0" />
                  </button>
                ))}
                <button type="button" onClick={clearFilters} className={clearStyles}>
                  Clear all
                </button>
              </div>
            )}

            {cards.length === 0 && (
              <EmptyState
                icon={<ShoppingBasket />}
                title="No products here yet"
                description="Have a look at the rest of the shop."
              />
            )}
            {cards.length > 0 && chosen.length === 0 && (
              <div className="py-14 text-center">
                <h2 className={freshSectionHeadingStyles}>Nothing fits these filters</h2>
                <p className="mt-2 text-base leading-7 text-muted-foreground">
                  Take one away, or see everything again.
                </p>
                <button type="button" onClick={clearFilters} className={`mt-6 ${freshButtonStyles}`}>
                  Clear filters
                </button>
              </div>
            )}

            {chosen.length > 0 && (
              <ul role="list" aria-label={pageName ?? `${store.name} products`} className={gridStyles}>
                {shown.cards.map((card) => (
                  <li key={card.slug}>
                    <FreshProductCard card={card} storeSlug={store.slug} imageSizes={photoSizes} />
                  </li>
                ))}
              </ul>
            )}

            <Pagination
              currentPage={shown.page}
              totalPages={shown.pageCount}
              getPageHref={(page) => shopChoicesHref(pageHref, { ...choices, page })}
              label="Product pages"
              look="store"
              className="mt-10 lg:mt-12"
            />
          </div>

          <div className="max-lg:hidden">
            <FreshBasketPanel store={store} />
          </div>
        </div>
      </StoreContainer>

      <FreshBasketBar store={store} />

      <MobileFilterSheet
        open={filtersAreOpen}
        onClose={() => setFiltersAreOpen(false)}
        resultCount={chosen.length}
        activeCount={filterCount}
        onClearAll={clearFilters}
      >
        {filters}
      </MobileFilterSheet>
    </>
  );
}
