"use client";

// The marketplace catalog page (/marketplace). Every published product of
// every store, with search, categories, filters, sorting and pages of 24.
// Between the header and footer (17.44, 17.64): the title with sorting, quick
// filters and view buttons, then the filters beside the products.
//
// What lives in the address (so it can be shared and the back button works):
//   ?q=kente      the search words
//   ?deals=1      only products on sale ("Deals & offers")
//   ?category=X   a category picked on another page, e.g. the product page
// What lives in state (the shopper's choices on this visit): the categories
// ticked, the location, the filters, the quick filters, the sort, the view
// (small cards, large cards or a list) and the page.
//
// Client Component: it keeps those choices. It reads the address with
// useSearchParams, so the page file wraps it in Suspense as Next.js needs.
// All the matching rules live in lib/marketplace-filters.ts, so the sidebar,
// the phone sheet and the grid always agree.

import { useId, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ChevronRight, SlidersHorizontal, X } from "lucide-react";
import { MarketplaceCartWindow } from "@/app/_components/MarketplaceCartWindow";
import { MarketplaceCategoryBar } from "@/app/_components/MarketplaceCategoryBar";
import { SearchCategoryMenu } from "@/app/_components/SearchCategoryMenu";
import { MarketplaceFooter } from "@/app/_components/MarketplaceFooter";
import { MarketplaceHeader } from "@/app/_components/MarketplaceHeader";
import { MarketplaceProductCard } from "@/app/_components/MarketplaceProductCard";
import { useMarketplaceBag } from "@/app/_components/useMarketplaceBag";
import { PageContainer } from "@/components/layout/PageContainer";
import { CatalogPages } from "@/components/marketplace/CatalogPages";
import { CatalogQuickFilters, type QuickFilter } from "@/components/marketplace/CatalogQuickFilters";
import { CatalogViewButtons } from "@/components/marketplace/CatalogViewButtons";
import { FilterCheckbox } from "@/components/marketplace/FilterCheckbox";
import { FilterRadio } from "@/components/marketplace/FilterRadio";
import { FilterGroups, FilterSidebar } from "@/components/marketplace/FilterSidebar";
import { MarketplaceSearch } from "@/components/marketplace/MarketplaceSearch";
import { MobileBottomNavigation } from "@/components/marketplace/MobileBottomNavigation";
import { MobileFilterButton } from "@/components/marketplace/MobileFilterButton";
import { MobileFilterSheet } from "@/components/marketplace/MobileFilterSheet";
import { isOutOfStock } from "@/components/marketplace/ProductAvailability";
import { ResultsSummary } from "@/components/marketplace/ResultsSummary";
import { SortingControl } from "@/components/marketplace/SortingControl";
import { formatCedis } from "@/lib/format-price";
import { allOfGhana } from "@/lib/locations";
import { toMarketplaceCard } from "@/lib/marketplace-card";
import {
  lowPriceLimit,
  marketplaceCategories,
  marketplaceCategoryHref,
  marketplaceDealsHref,
  marketplacePageHref,
} from "@/lib/marketplace";
import {
  countActiveFilters,
  countAvailable,
  countBusinesses,
  emptyFilters,
  findProducts,
  priceSliderStops,
} from "@/lib/marketplace-filters";
import type {
  CartShop,
  CatalogLayout,
  HomeCategoryId,
  MarketplaceFilters,
  MarketplaceListing,
  ProductSort,
  SuggestionSource,
} from "@/lib/types";

type MarketplaceViewProps = {
  products: MarketplaceListing[];
  /** Every store, to name and send the bag's orders (cartShops). */
  shops: CartShop[];
  suggestionSource: SuggestionSource;
  /** The places in the location menu, "All of Ghana" first. */
  locations: string[];
};

// A removable chip above the grid, one per filter that is on.
type ActiveChip = { id: string; label: string; remove: () => void };

// Products per page: full rows of 2, 3, 4 or 6.
const pageSize = 24;

// The categories a shopper can tick ("All" is not a category to tick).
const filterCategories = marketplaceCategories.filter((category) => category !== "All");

// ── Styles ───────────────────────────────────────────────────

// The page: white. Below 1024px the bottom navigation (68px plus
// the phone's home bar) covers the end of the page, so that much space is
// added at the bottom. From 1024px the bottom navigation is hidden.
const pageStyles = "flex min-h-full flex-1 flex-col bg-surface";

// A white button with a thin green edge ("Hide filters", "Reset filters").
const actionStyles =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-forest/45 bg-surface px-4 " +
  "text-sm font-semibold text-forest hover:border-forest hover:bg-primary-soft";

// The title on the left, and the sort and filter buttons on the right. On
// phones they have a line of their own under the title, sharing its width.
const headingRowStyles = "mt-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between sm:gap-6";
const headingStyles =
  "font-heading text-2xl leading-tight font-bold tracking-[-0.015em] wrap-anywhere text-foreground sm:text-[1.75rem]";
const headingActionsStyles = "flex shrink-0 items-center gap-2.5 max-sm:flex-row-reverse";

// The quick filters, with the view buttons at the end from 640px.
const quickRowStyles =
  "mt-4 flex items-start justify-between gap-4 border-b border-border pb-4 sm:mt-5 sm:pb-5";

// The filters beside the products from 1024px; one column below.
const layoutStyles = "mt-4 flex items-start gap-8 lg:mt-5 xl:gap-10";

// The line above the products: how many, and what for after a search.
const resultsLineStyles = "flex min-h-11 items-center justify-between gap-3";

// A filter that is on, with an X to let go of it.
const filterChipStyles =
  "inline-flex min-h-9 max-w-full items-center gap-1.5 rounded-md bg-primary-soft px-3 " +
  "text-left text-[13px] font-medium text-primary hover:bg-muted pointer-coarse:min-h-11";

// "Clear all filters": an underlined text button after the chips.
const clearAllStyles = "inline-flex min-h-9 items-center rounded-xs px-2 text-[13px] font-semibold text-primary underline underline-offset-3";

// The columns of each view. Without the filters beside them there is room
// for more.
const cardGapStyles = "gap-x-3 gap-y-8 sm:gap-x-5 sm:gap-y-10";
const gridStyles: Record<CatalogLayout, { withFilters: string; alone: string }> = {
  small: {
    withFilters: `${cardGapStyles} grid-cols-2 sm:grid-cols-3 xl:grid-cols-4`,
    alone: `${cardGapStyles} grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6`,
  },
  large: {
    withFilters: `${cardGapStyles} grid-cols-1 sm:grid-cols-2 xl:grid-cols-3`,
    alone: `${cardGapStyles} grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`,
  },
  list: {
    withFilters: "grid-cols-1 gap-5",
    alone: "grid-cols-1 gap-5 xl:grid-cols-2 xl:gap-x-10",
  },
};

// ── Helpers ──────────────────────────────────────────────────

// On sale: a real discount (the old price is higher) and still in stock.
function isOnSale(product: MarketplaceListing) {
  return product.originalPrice !== undefined
    && product.originalPrice > product.price
    && !isOutOfStock(product.stockCount);
}

// The catalog's address for these words and deals setting, for example
// "/marketplace?q=kente&deals=1", or plain "/marketplace" with neither.
function catalogHref(query: string, dealsOnly: boolean) {
  const params = new URLSearchParams();
  if (query) {
    params.set("q", query);
  }
  if (dealsOnly) {
    params.set("deals", "1");
  }
  if (params.size === 0) {
    return marketplacePageHref;
  }
  return `${marketplacePageHref}?${params}`;
}

// The filters a page of the catalog opens with: none, or the highest price in
// its address. Anything that isn't a price above zero is ignored.
function filtersFor(maxParam: string | null): MarketplaceFilters {
  const max = Number(maxParam);
  if (max > 0 && Number.isFinite(max)) {
    return { ...emptyFilters, price: { max } };
  }
  return emptyFilters;
}

export function MarketplaceView({ products, shops, suggestionSource, locations }: MarketplaceViewProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const query = (searchParams.get("q") ?? "").trim();
  const dealsOnly = searchParams.get("deals") === "1";

  // ── Categories ──
  // A category can arrive in the address (?category=Fashion, from another
  // page) and the shopper can then tick more or untick it here. The ticked
  // list is stored together with the address category it started from
  // ("source"). When the address category changes, for example the shopper
  // picks another category on a product page and comes back, the stored list
  // no longer matches, so the new address category is used instead. This
  // resets the list without an effect.
  const categoryParam = searchParams.get("category");
  const linkedCategory = filterCategories.find((name) => name === categoryParam);
  let categoriesFromAddress: HomeCategoryId[] = [];
  if (linkedCategory) {
    categoriesFromAddress = [linkedCategory];
  }
  const [categoryState, setCategoryState] = useState<{ source: string | null; values: HomeCategoryId[] }>({
    source: categoryParam,
    values: categoriesFromAddress,
  });
  let categories = categoriesFromAddress;
  if (categoryState.source === categoryParam) {
    categories = categoryState.values;
  }

  const [location, setLocation] = useState(allOfGhana);

  // ── The highest price ──
  // It can arrive in the address too (?max=100, from "Under GH₵100" on the
  // homepage), and is kept with the address it came from like the categories.
  const maxParam = searchParams.get("max");
  const [filterState, setFilterState] = useState({ source: maxParam, values: filtersFor(maxParam) });
  let filters = filtersFor(maxParam);
  if (filterState.source === maxParam) {
    filters = filterState.values;
  }
  function setFilters(values: MarketplaceFilters) {
    setFilterState({ source: maxParam, values });
  }

  const [sort, setSort] = useState<ProductSort>("recommended");
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [showFilters, setShowFilters] = useState(true);
  const [layout, setLayout] = useState<CatalogLayout>("small");
  const [onSale, setOnSale] = useState(false);
  const [bestSellers, setBestSellers] = useState(false);
  const [newArrivals, setNewArrivals] = useState(false);
  // The towns' radio buttons, named apart in the sidebar and the phone sheet.
  const townsName = useId();
  const [pagination, setPagination] = useState({ key: "", page: 1 });
  const results = useRef<HTMLElement>(null);
  const { bag, openBag, cartWindow } = useMarketplaceBag(shops);

  // ── The list shown ──
  // Best sellers and new arrivals together show both.
  let collection = products;
  if (bestSellers || newArrivals) {
    collection = products.filter(
      ({ isBestSeller, isNewArrival }) => (bestSellers && isBestSeller) || (newArrivals && isNewArrival),
    );
  }
  let catalog = collection;
  if (dealsOnly || onSale) {
    catalog = collection.filter(isOnSale);
  }
  const choices = { category: categories, location, query };
  const shownProducts = findProducts(catalog, choices, filters, sort);
  // Before the filters, for "3 of 5 products".
  const choiceCount = findProducts(catalog, choices, emptyFilters, "recommended").length;
  const inLocation = location !== allOfGhana;
  const activeCount =
    countActiveFilters(filters) +
    categories.length +
    [onSale, bestSellers, newArrivals, inLocation].filter(Boolean).length;
  const hasFilters = activeCount > 0;

  // The category bar highlights a category only when exactly one is ticked.
  let barCategory: HomeCategoryId = "All";
  if (categories.length === 1 && categories[0] !== undefined) {
    barCategory = categories[0];
  }

  // ── Heading ──
  // One category gives the page its name, e.g. "Fashion".
  let heading = "All Products";
  if (query) {
    heading = "Search results";
  } else if (dealsOnly) {
    heading = "Today's Deals";
  } else if (barCategory !== "All") {
    heading = barCategory;
  }

  let clearSearchHref = marketplacePageHref;
  if (dealsOnly) {
    clearSearchHref = marketplaceDealsHref;
  }

  let gridLabel = heading;
  if (query) {
    gridLabel = `Products for "${query}"`;
  }

  // ── Pages ──
  // The page number is stored with a "key" made of every choice. When any
  // choice changes the key no longer matches, so the list starts again at
  // page 1 without an effect. Math.min keeps the page in range if the list
  // got shorter.
  const pageCount = Math.ceil(shownProducts.length / pageSize);
  const pageKey = JSON.stringify([query, dealsOnly, categories, location, filters, onSale, bestSellers, newArrivals, sort]);
  let page = 1;
  if (pagination.key === pageKey) {
    page = Math.min(pagination.page, Math.max(pageCount, 1));
  }
  const pageStart = (page - 1) * pageSize;
  const visibleProducts = shownProducts.slice(pageStart, pageStart + pageSize);

  // ── Filter groups (shared by the sidebar and the phone sheet) ──
  let offersFilter: ReactNode = undefined;
  // On the deals page every product is already on sale, so "On sale" is left out.
  if (!dealsOnly) {
    offersFilter = (
      <FilterCheckbox
        label="On sale"
        checked={onSale}
        count={findProducts(collection.filter(isOnSale), choices, filters, "recommended").length}
        onChange={(event) => setOnSale(event.target.checked)}
      />
    );
  }

  // The towns with something to sell, and the chosen one. One choice, shared
  // with "Deliver to" in the header.
  const townsWithProducts = locations.filter(
    (name) => name === allOfGhana || name === location || products.some(({ town }) => town === name),
  );
  function townChoices(groupName: string) {
    return townsWithProducts.map((name) => (
      <FilterRadio
        key={name}
        name={groupName}
        label={name}
        count={findProducts(catalog, { ...choices, location: name }, filters, "recommended").length}
        checked={name === location}
        onChange={() => setLocation(name)}
      />
    ));
  }

  const filterGroupProps = {
    priceStops: priceSliderStops(products),
    filters,
    onFiltersChange: setFilters,
    businessOptions: countBusinesses(catalog, choices, filters),
    availableCount: countAvailable(catalog, choices, filters),
    categories: filterCategories.map((name) => (
      <FilterCheckbox
        key={name}
        label={name}
        count={findProducts(catalog, { ...choices, category: name }, filters, "recommended").length}
        checked={categories.includes(name)}
        onChange={(event) => toggleCategory(name, event.target.checked)}
      />
    )),
    offers: offersFilter,
  };

  // ── Chips for the filters that are on ──
  const { min, max } = filters.price;
  const activeChips: ActiveChip[] = [];
  if (bestSellers) {
    activeChips.push({ id: "best-sellers", label: "Best sellers", remove: () => setBestSellers(false) });
  }
  if (newArrivals) {
    activeChips.push({ id: "new-arrivals", label: "New arrivals", remove: () => setNewArrivals(false) });
  }
  for (const name of categories) {
    activeChips.push({ id: `category:${name}`, label: name, remove: () => toggleCategory(name, false) });
  }
  if (onSale) {
    activeChips.push({ id: "sale", label: "On sale", remove: () => setOnSale(false) });
  }
  if (inLocation) {
    activeChips.push({ id: "location", label: location, remove: () => setLocation(allOfGhana) });
  }
  if (min !== undefined) {
    activeChips.push({ id: "minimum", label: `From ${formatCedis(min)}`, remove: () => setFilters({ ...filters, price: { max } }) });
  }
  if (max !== undefined) {
    activeChips.push({ id: "maximum", label: `Up to ${formatCedis(max)}`, remove: () => setFilters({ ...filters, price: { min } }) });
  }
  if (filters.hideOutOfStock) {
    activeChips.push({ id: "availability", label: "In stock", remove: () => setFilters({ ...filters, hideOutOfStock: false }) });
  }
  for (const business of filters.businesses) {
    activeChips.push({
      id: `business:${business}`,
      label: business,
      remove: () => setFilters({ ...filters, businesses: filters.businesses.filter((name) => name !== business) }),
    });
  }

  // ── Quick filters ──
  // Short cuts to the same choices as the filters panel, so both always agree.
  const isLowPrice = max === lowPriceLimit && min === undefined;
  const quickFilters: QuickFilter[] = [
    {
      label: "Best sellers",
      isOn: bestSellers,
      onToggle: () => setBestSellers(!bestSellers),
    },
    {
      label: "New arrivals",
      isOn: newArrivals,
      onToggle: () => setNewArrivals(!newArrivals),
    },
    { label: "On sale", isOn: dealsOnly || onSale, onToggle: toggleOnSale },
    {
      label: `Under GH₵${lowPriceLimit}`,
      isOn: isLowPrice,
      onToggle: () => setFilters({ ...filters, price: isLowPrice ? {} : { max: lowPriceLimit } }),
    },
  ];

  // The empty state offers to reset the filters, or with none on, to browse
  // everything.
  let emptyAction = <Link href={marketplacePageHref} className={actionStyles}>Browse all products</Link>;
  if (hasFilters) {
    emptyAction = <button type="button" onClick={clearAllFilters} className={actionStyles}>Reset filters</button>;
  }

  // Every filter, the quick ones and the location too. A search or the deals
  // page stays.
  function clearAllFilters() {
    setFilters(emptyFilters);
    setCategoryState({ source: categoryParam, values: [] });
    setOnSale(false);
    setBestSellers(false);
    setNewArrivals(false);
    setLocation(allOfGhana);
  }

  // On the deals page everything is on sale, so switching it off there leads
  // to every product.
  function toggleOnSale() {
    if (dealsOnly) {
      setOnSale(false);
      router.push(catalogHref(query, false), { scroll: false });
      return;
    }
    setOnSale(!onSale);
  }

  function toggleCategory(name: HomeCategoryId, checked: boolean) {
    let values = categories.filter((value) => value !== name);
    if (checked) {
      values = [...categories, name];
    }
    setCategoryState({ source: categoryParam, values });
  }

  // The category bar opens one category, replacing any ticked ones and
  // leaving any search or deals: "Gadgets & Accessories" is a search, so
  // going from it to Fashion must not look for "gadgets" in Fashion.
  function chooseBarCategory(nextCategory: HomeCategoryId) {
    if (nextCategory === "All") {
      setCategoryState({ source: null, values: [] });
    } else {
      setCategoryState({ source: nextCategory, values: [nextCategory] });
    }
    router.push(marketplaceCategoryHref(nextCategory));
  }

  // The category menu in the search bar only narrows this list, so the words
  // searched for and the deals stay.
  function chooseSearchCategory(nextCategory: HomeCategoryId) {
    const values = nextCategory === "All" ? [] : [nextCategory];
    setCategoryState({ source: categoryParam, values });
  }

  // Moves focus to the results (for screen readers and keyboards) and
  // scrolls them into view, so the new page starts at its first product.
  function goToPage(nextPage: number) {
    setPagination({ key: pageKey, page: nextPage });
    results.current?.focus({ preventScroll: true });
    results.current?.scrollIntoView({ block: "start" });
  }

  // A new search leaves the deals page, so results come from every product.
  function search(nextQuery: string) {
    router.push(catalogHref(nextQuery, false));
  }

  const gridColumns = showFilters ? gridStyles[layout].withFilters : gridStyles[layout].alone;

  return (
    <div className={pageStyles}>
      <MarketplaceHeader
        selectedLocation={location}
        onLocationChange={setLocation}
        locations={locations}
        bagCount={bag.itemCount}
        onOpenBag={openBag}
        search={
          // key: a new search in the address resets the field's text.
          <MarketplaceSearch
            key={query}
            defaultQuery={query}
            placeholder="Search for products, brands and stores…"
            inputLabel="Search marketplace"
            suggestionSource={suggestionSource}
            appearance="marketplace"
            showSubmit
            beforeField={<SearchCategoryMenu value={barCategory} onChange={chooseSearchCategory} />}
            onSearch={search}
            onSuggestionSelect={(suggestion) => search(suggestion.name)}
          />
        }
      >
        <MarketplaceCategoryBar selectedCategory={barCategory} onSelectCategory={chooseBarCategory} />
      </MarketplaceHeader>

      <main className="flex-1">
        <PageContainer className="pt-5 pb-10 sm:pt-6 sm:pb-16">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <Link href="/" className="rounded-xs hover:text-forest hover:underline">Home</Link>
            <ChevronRight aria-hidden="true" className="size-3" />
            {heading !== "All Products" && (
              <>
                <Link href={marketplacePageHref} className="rounded-xs hover:text-forest hover:underline">All Products</Link>
                <ChevronRight aria-hidden="true" className="size-3" />
              </>
            )}
            <span aria-current="page" className="text-foreground">{heading}</span>
          </nav>

          <div className={headingRowStyles}>
            <h1 id="catalog-title" className={headingStyles}>{heading}</h1>
            <div className={headingActionsStyles}>
              <SortingControl value={sort} onSortChange={setSort} labelInside className="max-sm:flex-1" />
              <MobileFilterButton
                activeCount={activeCount}
                expanded={isSheetOpen}
                onClick={() => setIsSheetOpen(true)}
                className="rounded-md! lg:hidden"
              />
              <button
                type="button"
                aria-expanded={showFilters}
                onClick={() => setShowFilters(!showFilters)}
                className={`${actionStyles} max-lg:hidden`}
              >
                <SlidersHorizontal aria-hidden="true" className="size-4.5" />
                {showFilters ? "Hide filters" : "Show filters"}
              </button>
            </div>
          </div>

          <div className={quickRowStyles}>
            <CatalogQuickFilters filters={quickFilters} />
            <CatalogViewButtons layout={layout} onLayoutChange={setLayout} className="max-sm:hidden" />
          </div>

          <div className={layoutStyles}>
            {showFilters && (
              <FilterSidebar
                {...filterGroupProps}
                locations={townChoices(`${townsName}-sidebar`)}
                applyPrice
                activeCount={activeCount}
                onClearAll={clearAllFilters}
                className="hidden lg:block"
              />
            )}

            {/* tabIndex={-1}: goToPage can move focus here; the outline is
                hidden because the focus only marks where reading starts.
                scroll-mt keeps it clear of the sticky header, which is
                shorter on phones. */}
            <section ref={results} tabIndex={-1} aria-labelledby="catalog-products-heading" className="min-w-0 flex-1 scroll-mt-34 focus:outline-none md:scroll-mt-44">
              <div className={resultsLineStyles}>
                <h2 id="catalog-products-heading" className="sr-only">{gridLabel}</h2>
                <ResultsSummary count={shownProducts.length} total={choiceCount} query={query} />
                <CatalogViewButtons layout={layout} onLayoutChange={setLayout} className="sm:hidden" />
              </div>

              {(hasFilters || query) && (
                <ul role="list" aria-label="Applied filters and search" className="mt-1 mb-3 flex flex-wrap items-center gap-2">
                  {query && (
                    <li>
                      <Link href={clearSearchHref} scroll={false} aria-label="Clear search" className={filterChipStyles}>
                        Clear search <X aria-hidden="true" className="size-3.5 shrink-0" />
                      </Link>
                    </li>
                  )}
                  {activeChips.map(({ id, label, remove }) => (
                    <li key={id} className="max-w-full">
                      <button type="button" aria-label={`Remove filter: ${label}`} onClick={remove} className={filterChipStyles}>
                        {/* wrap-anywhere: a long business name breaks instead of overflowing. */}
                        <span className="wrap-anywhere">{label}</span><X aria-hidden="true" className="size-3.5 shrink-0" />
                      </button>
                    </li>
                  ))}
                  {hasFilters && (
                    <li>
                      <button type="button" onClick={clearAllFilters} className={clearAllStyles}>
                        Clear all filters
                      </button>
                    </li>
                  )}
                </ul>
              )}

              {visibleProducts.length > 0 ? (
                <ul role="list" aria-label={gridLabel} className={`mt-2 grid ${gridColumns}`}>
                  {visibleProducts.map((product, index) => (
                    <li key={product.id} className="min-w-0">
                      {/* The first photo loads straight away: it is the largest thing on screen. */}
                      <MarketplaceProductCard
                        product={toMarketplaceCard(product)}
                        onAddToBag={bag.addItem}
                        preloadImage={index === 0}
                        layout={layout === "list" ? "row" : "card"}
                      />
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="py-10 sm:py-14">
                  <h3 className="font-heading text-lg font-semibold text-foreground">No products found</h3>
                  <p className="mt-1.5 mb-5 text-[15px] text-muted-foreground">Try other words, or fewer filters.</p>
                  {emptyAction}
                </div>
              )}
              {pageCount > 1 && (
                <CatalogPages
                  page={page}
                  pageCount={pageCount}
                  onPageChange={goToPage}
                  summary={`Showing ${pageStart + 1} to ${pageStart + visibleProducts.length} of ${shownProducts.length} products`}
                />
              )}
            </section>
          </div>
        </PageContainer>
      </main>

      <MarketplaceFooter />
      <MobileBottomNavigation
        activeItem="categories"
        cartCount={bag.itemCount}
        onOpenCart={openBag}
        selectedCategory={barCategory}
        onSelectCategory={chooseBarCategory}
      />
      <MobileFilterSheet
        open={isSheetOpen}
        onClose={() => setIsSheetOpen(false)}
        resultCount={shownProducts.length}
        activeCount={activeCount}
        onClearAll={clearAllFilters}
      >
        <FilterGroups {...filterGroupProps} locations={townChoices(`${townsName}-sheet`)} />
      </MobileFilterSheet>
      <MarketplaceCartWindow {...cartWindow} />
    </div>
  );
}
