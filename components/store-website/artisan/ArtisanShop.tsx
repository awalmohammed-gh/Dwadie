"use client";

import { useState } from "react";
import { ShoppingBag, X } from "lucide-react";
import { MobileFilterButton } from "@/components/marketplace/MobileFilterButton";
import { MobileFilterSheet } from "@/components/marketplace/MobileFilterSheet";
import { SortingControl } from "@/components/marketplace/SortingControl";
import { StoreAskPanel } from "@/components/store-website/StoreAskPanel";
import { StoreCategoryLinks } from "@/components/store-website/StoreCategoryLinks";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import {
  StoreShopFromAddress,
  type StoreShopState,
} from "@/components/store-website/StoreShopFromAddress";
import { ArtisanProductCard } from "@/components/store-website/artisan/ArtisanProductCard";
import { ArtisanShopFilters } from "@/components/store-website/artisan/ArtisanShopFilters";
import { ArtisanShopTitle } from "@/components/store-website/artisan/ArtisanShopTitle";
import {
  artisanButtonStyles,
  artisanSectionHeadingStyles,
} from "@/components/store-website/artisan/artisanStyles";
import { EmptyState } from "@/components/ui/EmptyState";
import { Pagination } from "@/components/ui/Pagination";
import { kindOfCategory, severalKinds } from "@/lib/store-kinds";
import { activeFilters, shopChoicesHref, shownProductsText } from "@/lib/store-shop";
import { storeShopHref } from "@/lib/store-website";
import { storeGreetingMessage } from "@/lib/storefront";
import type {
  StoreCategoryLink,
  StorefrontStore,
  StoreKind,
  StoreMenuLink,
  StoreProductCard,
} from "@/lib/types";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

// The shop of an Artisan store, and each of its categories and kinds of products
// (17.60): large photos, with what each piece is made of under its name, and
// materials to choose from above them.
//
// The filters, the order and the page are in the address (StoreShopFromAddress),
// so a refresh and a shared link show the same products.
//
// Client Component: it opens the filters on phones.

type ArtisanShopProps = {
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
  "pt-6 pb-14 lg:pt-8 lg:pb-20 " +
  "[--color-forest:var(--color-store-action)] [--color-primary:var(--color-store-action)] " +
  "[--color-primary-hover:var(--color-store-action-hover)] [--color-muted:var(--color-store-band)]";

const toolbarStyles =
  "mt-5 flex min-h-11 flex-wrap items-center gap-3 max-md:justify-between";
// On phones the count is under the two buttons, just above the products.
const countStyles = "text-[15px] font-medium max-md:order-last max-md:w-full md:mr-auto";

const chosenFiltersStyles = "mt-3 flex flex-wrap items-center gap-2";
const chosenFilterStyles =
  "inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-store-band py-1.5 pr-2.5 pl-3 " +
  "text-left text-sm font-medium transition-colors duration-150 hover:text-store-action " +
  "pointer-coarse:min-h-11";
const clearStyles =
  "min-h-11 px-2 text-sm font-semibold text-store-action underline-offset-4 hover:underline";

const gridStyles =
  "mt-5 grid grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-5 lg:grid-cols-3 lg:gap-x-7 lg:gap-y-13";
const photoSizes = "(min-width: 1320px) 396px, (min-width: 1024px) 33vw, 50vw";

export function ArtisanShop(props: ArtisanShopProps) {
  const { store, cards, kind, category } = props;
  const pageHref = category?.href ?? kind?.href ?? storeShopHref(store);
  return (
    <StoreShopFromAddress cards={cards} pageHref={pageHref} perPage={productsOnPage}>
      {(shop) => <ArtisanShopPage {...props} pageHref={pageHref} shop={shop} />}
    </StoreShopFromAddress>
  );
}

function ArtisanShopPage({
  store,
  cards,
  categories,
  shopCount,
  kind,
  category,
  breadcrumbItems,
  pageHref,
  shop,
}: ArtisanShopProps & { pageHref: string; shop: StoreShopState }) {
  const [filtersAreOpen, setFiltersAreOpen] = useState(false);

  const { choices, change, clearFilters, chosen, shown, filterCount } = shop;
  const pageName = category?.name ?? kind?.name;
  const hasFilters = shopCount >= fewestToFilter && cards.length > 1;
  const isLastPage = shown.page === shown.pageCount;
  const whatsAppHref = buildWhatsAppUrl(store.whatsAppNumber, storeGreetingMessage(store));

  const filters = { cards, choices, onChange: change };

  const kindPhoto = kind?.categories.find(({ imageSrc }) => imageSrc !== undefined)?.imageSrc;
  const shopWords = `Everything from ${store.name}. Order on WhatsApp in a few taps.`;

  return (
    <>
      <ArtisanShopTitle
        title={pageName ?? "All products"}
        description={pageName === undefined ? shopWords : category?.description}
        photoSrc={category?.imageSrc ?? kindPhoto}
        breadcrumbItems={breadcrumbItems}
      />

      <StoreContainer className={pageStyles}>
        <StoreCategoryLinks
          store={store}
          categories={categories}
          currentKind={kind ?? kindOfCategory(severalKinds(store, categories), category?.slug)}
          currentSlug={category?.slug}
          className="mb-6 lg:mb-8"
        />

        {hasFilters && (
          <ArtisanShopFilters {...filters} look="materials" />
        )}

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
                className="md:hidden"
              />
            )}
            {hasFilters && <ArtisanShopFilters {...filters} look="others" />}
            <SortingControl
              value={choices.sort}
              onSortChange={(sort) => change({ sort })}
              labelInside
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
            icon={<ShoppingBag />}
            title="No products here yet"
            description="Have a look at the rest of the shop."
          />
        )}
        {cards.length > 0 && chosen.length === 0 && (
          <div className="py-14 text-center">
            <h2 className={artisanSectionHeadingStyles}>Nothing fits these filters</h2>
            <p className="mt-2 text-base leading-7 text-muted-foreground">
              Take one away, or see everything again.
            </p>
            <button type="button" onClick={clearFilters} className={`mt-6 ${artisanButtonStyles}`}>
              Clear filters
            </button>
          </div>
        )}

        {chosen.length > 0 && (
          <ul role="list" aria-label={pageName ?? `${store.name} products`} className={gridStyles}>
            {shown.cards.map((card) => (
              <li key={card.slug}>
                <ArtisanProductCard card={card} storeSlug={store.slug} imageSizes={photoSizes} />
              </li>
            ))}
            {isLastPage && whatsAppHref !== undefined && (
              <li className={restOfRowStyles(shown.cards.length)}>
                <StoreAskPanel whatsAppHref={whatsAppHref} colour="band" />
              </li>
            )}
          </ul>
        )}

        <Pagination
          currentPage={shown.page}
          totalPages={shown.pageCount}
          getPageHref={(page) => shopChoicesHref(pageHref, { ...choices, page })}
          label="Product pages"
          look="store"
          className="mt-10 lg:mt-14"
        />
      </StoreContainer>

      <MobileFilterSheet
        open={filtersAreOpen}
        onClose={() => setFiltersAreOpen(false)}
        resultCount={chosen.length}
        activeCount={filterCount}
        onClearAll={clearFilters}
      >
        <ArtisanShopFilters {...filters} look="sheet" />
      </MobileFilterSheet>
    </>
  );
}

const twoAcross = ["max-lg:hidden", "max-lg:col-span-1"];
const threeAcross = ["lg:hidden", "lg:col-span-2", "lg:col-span-1"];

/** Where the invitation to ask goes: the places left in the last row. A full
    row leaves none, so it is hidden. */
function restOfRowStyles(cardCount: number): string {
  return [twoAcross, threeAcross].map((places) => places[cardCount % places.length]).join(" ");
}
