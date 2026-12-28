"use client";

import { useState } from "react";
import { Grid2x2, Grid3x3, ShoppingBag } from "lucide-react";
import { MobileFilterButton } from "@/components/marketplace/MobileFilterButton";
import { MobileFilterSheet } from "@/components/marketplace/MobileFilterSheet";
import { SortingControl } from "@/components/marketplace/SortingControl";
import { BoutiqueProductCard } from "@/components/store-website/boutique/BoutiqueProductCard";
import { BoutiqueShopFilters } from "@/components/store-website/boutique/BoutiqueShopFilters";
import { boutiqueButtonStyles } from "@/components/store-website/boutique/boutiqueStyles";
import { StoreCategoryLinks } from "@/components/store-website/StoreCategoryLinks";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { StoreShopCategoryList } from "@/components/store-website/StoreShopCategoryList";
import {
  StoreShopFromAddress,
  type StoreShopState,
} from "@/components/store-website/StoreShopFromAddress";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { EmptyState } from "@/components/ui/EmptyState";
import { Pagination } from "@/components/ui/Pagination";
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

// The shop of a Boutique store, and each of its categories and kinds of
// products (17.57): the filters in a column on the left behind a thin line, and
// tall photos on the right, twelve to a page.
//
//   from 1024px  the filter column, and three or four photos across
//   smaller      "Filters" opens the same filters in a sheet
//
// The filters, the order and the page are in the address
// (StoreShopFromAddress). The size of the photos is not: it goes back to
// normal on the next visit.
//
// Client Component: it opens the filters and changes the size of the photos.

type BoutiqueShopProps = {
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

type PhotoSize = "usual" | "large";

// ── Styles ───────────────────────────────────────────────────

// The filters, the order and the page numbers are shared with other designs.
// Here their own colours all become the store's.
const pageStyles =
  "pt-5 pb-14 lg:pt-7 lg:pb-20 " +
  "[--color-forest:var(--color-store-action)] [--color-primary:var(--color-store-action)] " +
  "[--color-primary-hover:var(--color-store-action-hover)] " +
  "[--color-store-primary:var(--color-store-action)] [--color-muted:var(--color-store-band)]";

const headingStyles =
  "mt-3 font-heading text-[2.25rem] leading-[1.1] font-medium tracking-[-0.03em] text-balance " +
  "wrap-break-word text-store-action lg:mt-5 lg:text-[3.25rem]";
const descriptionStyles = "mt-3 max-w-2xl text-base leading-7 text-foreground/80";

const layoutStyles =
  "lg:grid lg:grid-cols-[14.5rem_minmax(0,1fr)] xl:grid-cols-[16rem_minmax(0,1fr)]";
const sidebarStyles = "border-foreground/15 max-lg:hidden lg:border-r lg:pr-6 xl:pr-8";
const sidebarHeaderStyles =
  "flex min-h-11 items-center justify-between border-b border-foreground/15 pb-4";
const clearStyles =
  "-my-2 min-h-11 text-[15px] text-store-action underline underline-offset-4 hover:decoration-2";
const categoryGroupStyles = "border-b border-foreground/15 pt-4 pb-4";

const toolbarStyles = "flex min-h-11 flex-wrap items-center gap-x-3 gap-y-4 max-md:justify-between";
// On phones the count is under the two buttons, just above the products.
const countStyles = "text-[15px] text-foreground/80 max-md:order-last max-md:w-full md:mr-auto";

const viewSwitchStyles =
  "flex overflow-hidden rounded-md border border-border bg-surface max-md:hidden";
const viewButtonStyles =
  "grid size-11 place-items-center text-foreground/60 -outline-offset-2 transition-colors " +
  "duration-150 hover:text-store-action aria-pressed:bg-store-action aria-pressed:text-surface";

const gridStyles = "mt-5 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-4 lg:gap-y-10";
const photoSizes = {
  usual: {
    columns: "md:grid-cols-3 xl:grid-cols-4",
    images: "(min-width: 1280px) 260px, (min-width: 768px) 33vw, 50vw",
  },
  large: {
    columns: "xl:grid-cols-3",
    images: "(min-width: 1280px) 350px, 50vw",
  },
};

export function BoutiqueShop(props: BoutiqueShopProps) {
  const { store, cards, kind, category } = props;
  const pageHref = category?.href ?? kind?.href ?? storeShopHref(store);
  return (
    <StoreShopFromAddress cards={cards} pageHref={pageHref} perPage={productsOnPage}>
      {(shop) => <BoutiqueShopPage {...props} pageHref={pageHref} shop={shop} />}
    </StoreShopFromAddress>
  );
}

function BoutiqueShopPage({
  store,
  cards,
  categories,
  shopCount,
  kind,
  category,
  breadcrumbItems,
  pageHref,
  shop,
}: BoutiqueShopProps & { pageHref: string; shop: StoreShopState }) {
  const [filtersAreOpen, setFiltersAreOpen] = useState(false);
  const [photoSize, setPhotoSize] = useState<PhotoSize>("usual");

  const { choices, change, clearFilters, chosen, shown, filterCount } = shop;
  const pageName = category?.name ?? kind?.name;
  const currentKind = kind ?? kindOfCategory(severalKinds(store, categories), category?.slug);
  const hasFilters = shopCount >= fewestToFilter;

  // The same in the column and in the sheet.
  const filters = (
    <>
      <section aria-label="Category" className={categoryGroupStyles}>
        <h3 className="mb-1.5 font-sans text-base leading-6 font-semibold">Category</h3>
        <StoreShopCategoryList
          store={store}
          categories={categories}
          shopCount={shopCount}
          currentKind={currentKind}
          currentSlug={category?.slug}
          showCounts={false}
          onChoose={() => setFiltersAreOpen(false)}
        />
      </section>
      <BoutiqueShopFilters cards={cards} choices={choices} onChange={change} />
    </>
  );

  return (
    <StoreContainer className={pageStyles}>
      <Breadcrumbs items={breadcrumbItems} current={pageName ?? "Shop"} />
      <h1 className={headingStyles}>{pageName ?? "Shop all products"}</h1>
      {category?.description !== undefined && category.description !== "" && (
        <p className={descriptionStyles}>{category.description}</p>
      )}

      <div className={`mt-6 lg:mt-8 ${hasFilters ? layoutStyles : ""}`}>
        {hasFilters && (
          <aside aria-label="Filters" className={sidebarStyles}>
            <div className={sidebarHeaderStyles}>
              <h2 className="font-sans text-xl font-semibold">Filters</h2>
              {filterCount > 0 && (
                <button type="button" onClick={clearFilters} className={clearStyles}>
                  Clear all
                </button>
              )}
            </div>
            {filters}
          </aside>
        )}

        <div className={`min-w-0 ${hasFilters ? "lg:pl-6 xl:pl-8" : ""}`}>
          {!hasFilters && (
            <StoreCategoryLinks
              store={store}
              categories={categories}
              currentKind={currentKind}
              currentSlug={category?.slug}
              className="mb-5 [&_a]:min-h-11 [&_a]:rounded-sm"
            />
          )}

          {cards.length > 0 && (
            <div className={toolbarStyles}>
              <p role="status" className={countStyles}>
                {countText(chosen.length, shown)}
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
              />
              <PhotoSizeSwitch value={photoSize} onChange={setPhotoSize} />
            </div>
          )}

          {cards.length === 0 && (
            <EmptyState
              icon={<ShoppingBag />}
              title="No products here yet"
              description="Have a look at the rest of the shop."
            />
          )}
          {cards.length > 0 && chosen.length === 0 && (
            <div className="py-14">
              <h2 className="font-heading text-2xl font-medium">Nothing fits these filters</h2>
              <p className="mt-2 text-base leading-7 text-foreground/80">
                Try another size or colour, or see everything again.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className={`mt-5 ${boutiqueButtonStyles}`}
              >
                Clear filters
              </button>
            </div>
          )}
          {chosen.length > 0 && (
            <ul
              role="list"
              aria-label={pageName ?? `${store.name} products`}
              className={`${gridStyles} ${photoSizes[photoSize].columns}`}
            >
              {shown.cards.map((card) => (
                <li key={card.slug}>
                  <BoutiqueProductCard
                    card={card}
                    storeSlug={store.slug}
                    imageSizes={photoSizes[photoSize].images}
                    photoShape="tall"
                  />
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
            className="mt-12 lg:mt-14"
          />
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
  );
}

/** "Showing 5 products", or "Showing 1 to 12 of 18 products" with more pages. */
function countText(count: number, { pageCount, first, last }: StoreShopState["shown"]): string {
  const products = `${count} ${count === 1 ? "product" : "products"}`;
  return pageCount > 1 ? `Showing ${first} to ${last} of ${products}` : `Showing ${products}`;
}

type PhotoSizeSwitchProps = {
  value: PhotoSize;
  onChange: (size: PhotoSize) => void;
};

/** More products across, or larger photos. Phones always have two across. */
function PhotoSizeSwitch({ value, onChange }: PhotoSizeSwitchProps) {
  return (
    <div role="group" aria-label="Size of the photos" className={viewSwitchStyles}>
      <button
        type="button"
        aria-label="Usual photos"
        aria-pressed={value === "usual"}
        onClick={() => onChange("usual")}
        className={viewButtonStyles}
      >
        <Grid3x3 aria-hidden="true" strokeWidth={1.75} className="size-5" />
      </button>
      <button
        type="button"
        aria-label="Larger photos"
        aria-pressed={value === "large"}
        onClick={() => onChange("large")}
        className={viewButtonStyles}
      >
        <Grid2x2 aria-hidden="true" strokeWidth={1.75} className="size-5" />
      </button>
    </div>
  );
}
