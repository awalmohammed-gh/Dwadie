"use client";

import { useState } from "react";
import { LayoutGrid, List, ShoppingBag, X } from "lucide-react";
import { FilterCheckbox } from "@/components/marketplace/FilterCheckbox";
import { MobileFilterButton } from "@/components/marketplace/MobileFilterButton";
import { MobileFilterSheet } from "@/components/marketplace/MobileFilterSheet";
import { SortingControl } from "@/components/marketplace/SortingControl";
import { StoreCategoryLinks } from "@/components/store-website/StoreCategoryLinks";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import {
  StoreShopFromAddress,
  type StoreShopState,
} from "@/components/store-website/StoreShopFromAddress";
import { TechAskPanel } from "@/components/store-website/tech/TechAskPanel";
import { mostCompared, TechCompare } from "@/components/store-website/tech/TechCompare";
import { TechProductCard } from "@/components/store-website/tech/TechProductCard";
import { TechProductLine } from "@/components/store-website/tech/TechProductLine";
import { TechShopCategories } from "@/components/store-website/tech/TechShopCategories";
import { TechShopFilters } from "@/components/store-website/tech/TechShopFilters";
import { TechShopPanel } from "@/components/store-website/tech/TechShopPanel";
import { techButtonBase } from "@/components/store-website/tech/techStyles";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { EmptyState } from "@/components/ui/EmptyState";
import { Pagination } from "@/components/ui/Pagination";
import { listedDetails } from "@/lib/store-details";
import { kindOfCategory, severalKinds } from "@/lib/store-kinds";
import {
  activeFilters,
  changedList,
  shopChoicesHref,
  shownProductsText,
  type ShopChoices,
} from "@/lib/store-shop";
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

// The shop of a Tech store, and each of its categories and kinds of products
// (17.58), made for comparing: the filters across the top read the details the
// vendor filled in, the products show as cards or as a list with their details
// in columns, and up to three can be compared side by side.
//
//   from 768px  the filters are a strip under the page's name
//   phones      "Filters" opens the same filters in a sheet
//
// The filters, the order, the view and the page are in the address
// (StoreShopFromAddress). The products being compared are not: they are gone
// after a refresh.
//
// Client Component: it opens the filters and keeps what is compared.

type TechShopProps = {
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
  "pt-4 pb-14 lg:pt-6 lg:pb-20 " +
  "[--color-forest:var(--color-store-action)] [--color-primary:var(--color-store-action)] " +
  "[--color-primary-hover:var(--color-store-action-hover)] [--color-muted:var(--color-store-band)]";

const toolbarStyles =
  "mt-5 flex min-h-11 flex-wrap items-center gap-x-3 gap-y-3 max-md:justify-between lg:mt-7";
// On phones the count is under the two buttons, just above the products.
const countStyles =
  "text-[15px] font-medium max-md:order-last max-md:w-full md:mr-auto";

const viewSwitchStyles =
  "flex overflow-hidden rounded-control border border-border bg-surface max-md:hidden";
const viewButtonStyles =
  "inline-flex h-11 items-center gap-2 px-3.5 text-sm font-semibold text-muted-foreground " +
  "-outline-offset-2 transition-colors duration-150 hover:text-foreground " +
  "aria-pressed:bg-store-action aria-pressed:text-surface";

const chosenFiltersStyles = "mt-4 flex flex-wrap items-center gap-2";
const chosenFilterStyles =
  "inline-flex min-h-9 items-center gap-1.5 rounded-control bg-store-band py-1.5 pr-2.5 pl-3 " +
  "text-left text-sm font-medium transition-colors duration-150 hover:text-store-action " +
  "pointer-coarse:min-h-11";
const clearStyles =
  "min-h-11 px-2 text-sm font-semibold text-store-action underline-offset-4 hover:underline";

const gridStyles = "mt-5 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 lg:gap-4";
const photoSizes =
  "(min-width: 1320px) 306px, (min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw";
const listStyles = "mt-5 divide-y divide-border border-y border-border";

// Above the link that covers the whole product.
const compareStyles = "relative z-10 w-fit pr-2";

export function TechShop(props: TechShopProps) {
  const { store, cards, kind, category } = props;
  const pageHref = category?.href ?? kind?.href ?? storeShopHref(store);
  return (
    <StoreShopFromAddress cards={cards} pageHref={pageHref} perPage={productsOnPage}>
      {(shop) => <TechShopPage {...props} pageHref={pageHref} shop={shop} />}
    </StoreShopFromAddress>
  );
}

function TechShopPage({
  store,
  cards,
  categories,
  shopCount,
  kind,
  category,
  breadcrumbItems,
  pageHref,
  shop,
}: TechShopProps & { pageHref: string; shop: StoreShopState }) {
  const [filtersAreOpen, setFiltersAreOpen] = useState(false);
  const [comparedSlugs, setComparedSlugs] = useState<string[]>([]);

  const { choices, change, clearFilters, chosen, shown, filterCount } = shop;
  const pageName = category?.name ?? kind?.name;
  const kinds = severalKinds(store, categories);
  const hasFilters = shopCount >= fewestToFilter && cards.length > 1;
  const isLastPage = shown.page === shown.pageCount;
  const whatsAppHref = buildWhatsAppUrl(store.whatsAppNumber, storeGreetingMessage(store));

  // In the order they were ticked.
  const compared = comparedSlugs.flatMap((slug) => cards.find((card) => card.slug === slug) ?? []);

  function compareBox(card: StoreProductCard) {
    // One product alone has nothing to compare with.
    if (cards.length < 2) {
      return null;
    }
    const isCompared = comparedSlugs.includes(card.slug);
    return (
      <FilterCheckbox
        label="Compare"
        aria-label={`Compare ${card.name}`}
        checked={isCompared}
        disabled={!isCompared && compared.length >= mostCompared}
        onChange={(event) =>
          setComparedSlugs(changedList(comparedSlugs, card.slug, event.target.checked))
        }
        className={compareStyles}
      />
    );
  }

  return (
    <StoreContainer className={pageStyles}>
      <Breadcrumbs items={breadcrumbItems} current={pageName ?? "Shop"} className="mb-3 lg:mb-4" />

      {kinds.length > 0 ? (
        <StoreCategoryLinks
          store={store}
          categories={categories}
          currentKind={kind ?? kindOfCategory(kinds, category?.slug)}
          currentSlug={category?.slug}
          className="mb-5"
        />
      ) : (
        <TechShopCategories store={store} categories={categories} currentSlug={category?.slug} />
      )}

      <TechShopPanel
        title={pageName ?? "All products"}
        description={
          pageName === undefined
            ? `Everything from ${store.name}. Order on WhatsApp in a few taps.`
            : category?.description
        }
        category={category}
      >
        {hasFilters && (
          <TechShopFilters cards={cards} choices={choices} onChange={change} look="strip" />
        )}
      </TechShopPanel>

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
          <SortingControl
            value={choices.sort}
            onSortChange={(sort) => change({ sort })}
            labelInside
          />
          <ViewSwitch
            view={choices.view}
            onChange={(view) => change({ view, page: choices.page })}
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
          className="mt-6"
        />
      )}
      {cards.length > 0 && chosen.length === 0 && (
        <div className="py-14 text-center">
          <h2 className="font-heading text-2xl font-bold">Nothing fits these filters</h2>
          <p className="mt-2 text-base leading-7 text-muted-foreground">
            Take one away, or see everything again.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className={`mt-5 ${techButtonBase} bg-store-action text-surface hover:bg-store-action-hover`}
          >
            Clear filters
          </button>
        </div>
      )}

      {chosen.length > 0 && choices.view === "grid" && (
        <ul role="list" aria-label={pageName ?? `${store.name} products`} className={gridStyles}>
          {shown.cards.map((card) => (
            <li key={card.slug}>
              <TechProductCard card={card} storeSlug={store.slug} imageSizes={photoSizes}>
                <div className="mt-1.5 -mb-2">{compareBox(card)}</div>
              </TechProductCard>
            </li>
          ))}
          {isLastPage && whatsAppHref !== undefined && (
            <li className={restOfRowStyles(shown.cards.length)}>
              <TechAskPanel whatsAppHref={whatsAppHref} />
            </li>
          )}
        </ul>
      )}
      {chosen.length > 0 && choices.view === "list" && (
        <ul role="list" aria-label={pageName ?? `${store.name} products`} className={listStyles}>
          {shown.cards.map((card) => (
            <li key={card.slug}>
              <TechProductLine
                card={card}
                storeSlug={store.slug}
                detailNames={listedDetails(cards)}
              >
                {compareBox(card)}
              </TechProductLine>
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

      <TechCompare
        cards={compared}
        storeSlug={store.slug}
        onRemove={(slug) => setComparedSlugs(changedList(comparedSlugs, slug, false))}
        onClear={() => setComparedSlugs([])}
      />

      <MobileFilterSheet
        open={filtersAreOpen}
        onClose={() => setFiltersAreOpen(false)}
        resultCount={chosen.length}
        activeCount={filterCount}
        onClearAll={clearFilters}
      >
        <TechShopFilters cards={cards} choices={choices} onChange={change} look="sheet" />
      </MobileFilterSheet>
    </StoreContainer>
  );
}

const twoAcross = ["max-md:hidden", "max-md:col-span-1"];
const threeAcross = ["md:max-lg:hidden", "md:max-lg:col-span-2", "md:max-lg:col-span-1"];
const fourAcross = ["lg:hidden", "lg:col-span-3", "lg:col-span-2", "lg:col-span-1"];

/** Where the invitation to ask goes: the places left in the last row. A full
    row leaves none, so it is hidden. */
function restOfRowStyles(cardCount: number): string {
  return [twoAcross, threeAcross, fourAcross]
    .map((places) => places[cardCount % places.length])
    .join(" ");
}

type ViewSwitchProps = {
  view: ShopChoices["view"];
  onChange: (view: ShopChoices["view"]) => void;
};

/** Cards or a list, from 768px. */
function ViewSwitch({ view, onChange }: ViewSwitchProps) {
  return (
    <div role="group" aria-label="How products show" className={viewSwitchStyles}>
      <button
        type="button"
        aria-pressed={view === "grid"}
        onClick={() => onChange("grid")}
        className={viewButtonStyles}
      >
        <LayoutGrid aria-hidden="true" className="size-4.5" />
        Grid
      </button>
      <button
        type="button"
        aria-pressed={view === "list"}
        onClick={() => onChange("list")}
        className={viewButtonStyles}
      >
        <List aria-hidden="true" className="size-4.5" />
        List
      </button>
    </div>
  );
}
