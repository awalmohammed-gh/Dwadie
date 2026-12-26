"use client";

// The marketplace catalog page (/marketplace). Every published product of
// every store, with search, categories, filters, sorting and pages of 24.
//
// What lives in the address (so it can be shared and the back button works):
//   ?q=kente      the search words
//   ?deals=1      only products on sale ("Deals & offers")
//   ?category=X   a category picked on another page, e.g. the product page
// What lives in state (the shopper's choices on this visit): the categories
// ticked, the location, the filters, "On sale", the sort and the page.
//
// Client Component: it keeps those choices. It reads the address with
// useSearchParams, so the page file wraps it in Suspense as Next.js needs.
// All the matching rules live in lib/marketplace-filters.ts, so the sidebar,
// the phone sheet and the grid always agree.

import { useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight, SearchX, Tag, X } from "lucide-react";
import { MarketplaceCartWindow } from "@/app/_components/MarketplaceCartWindow";
import { MarketplaceCategoryBar } from "@/app/_components/MarketplaceCategoryBar";
import { MarketplaceFooter } from "@/app/_components/MarketplaceFooter";
import { MarketplaceHeader } from "@/app/_components/MarketplaceHeader";
import { MarketplaceProductCard } from "@/app/_components/MarketplaceProductCard";
import { useMarketplaceBag } from "@/app/_components/useMarketplaceBag";
import { PageContainer } from "@/components/layout/PageContainer";
import { FilterCheckbox } from "@/components/marketplace/FilterCheckbox";
import { FilterGroups, FilterSidebar } from "@/components/marketplace/FilterSidebar";
import { MarketplaceSearch } from "@/components/marketplace/MarketplaceSearch";
import { MobileBottomNavigation } from "@/components/marketplace/MobileBottomNavigation";
import { MobileFilterButton } from "@/components/marketplace/MobileFilterButton";
import { MobileFilterSheet } from "@/components/marketplace/MobileFilterSheet";
import { isOutOfStock } from "@/components/marketplace/ProductAvailability";
import { ResultsSummary } from "@/components/marketplace/ResultsSummary";
import { SortingControl } from "@/components/marketplace/SortingControl";
import { EmptyState } from "@/components/ui/EmptyState";
import { formatCedis } from "@/lib/format-price";
import { allOfGhana } from "@/lib/locations";
import { toMarketplaceCard } from "@/lib/marketplace-card";
import { marketplaceCategories, marketplaceCategoryHref, marketplaceDealsHref, marketplacePageHref } from "@/lib/marketplace";
import { countActiveFilters, countAvailable, countBusinesses, emptyFilters, findProducts } from "@/lib/marketplace-filters";
import type { CartShop, HomeCategoryId, MarketplaceFilters, MarketplaceListing, ProductSort, SuggestionSource } from "@/lib/types";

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

// Products per page.
const pageSize = 24;

// The most page number buttons shown at once.
const maxPageButtons = 5;

// The categories a shopper can tick ("All" is not a category to tick).
const filterCategories = marketplaceCategories.filter((category) => category !== "All");

// ── Styles ───────────────────────────────────────────────────

// The page: a warm off-white. Below 1024px the bottom navigation (68px plus
// the phone's home bar) covers the end of the page, so that much space is
// added at the bottom. From 1024px the bottom navigation is hidden.
const pageStyles =
  "flex min-h-full flex-col bg-[#f8f8f4] " +
  "pb-[calc(4.25rem+env(safe-area-inset-bottom))] lg:pb-0";

// A white outlined button with green bold text ("Shop deals", "Reset filters").
const actionStyles =
  "inline-flex min-h-10 items-center justify-center gap-2 rounded-lg " +
  "border border-primary/20 bg-surface px-3.5 " +
  "text-sm font-bold text-primary " +
  "hover:border-primary/50 hover:bg-primary-soft";

// "Shop deals" is a little smaller on phones so it fits beside the heading.
// From 640px it spans the heading and the line under it.
const dealsLinkStyles = `${actionStyles} max-sm:min-h-9 max-sm:px-2.5 max-sm:text-xs sm:row-span-2 sm:self-center`;

// The heading row: the heading takes the space left, "Shop deals" its own width.
const headingRowStyles = "mt-2 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 gap-y-1 sm:gap-x-4";

// The filters and products. Phones and tablets: one column. From 1024px:
// the sidebar at its own width on the left and the products filling the rest.
const layoutStyles =
  "gap-5 pt-4 pb-8 sm:pt-5 sm:pb-12 " +
  "lg:grid lg:grid-cols-[auto_minmax(0,1fr)] lg:items-start lg:gap-6";

// The sidebar shows from 1024px only. It sticks below the sticky header
// (top-36, 144px) and scrolls inside itself when it is taller than the screen.
const sidebarStyles =
  "hidden lg:block " +
  "lg:sticky lg:top-36 lg:max-h-[calc(100dvh-10rem)] lg:overflow-y-auto lg:overscroll-contain";

// The toolbar above the grid: count, filter button and sort.
// Phones: the count on its own row, then the button and sort side by side.
// From 1024px: one row, count on the left and sort on the right.
const toolbarStyles =
  "grid grid-cols-[auto_minmax(0,1fr)] items-center gap-2 " +
  "rounded-xl border border-border bg-surface px-2.5 py-2 sm:px-3 " +
  "lg:flex lg:justify-between";

// A filter chip: a soft green pill with an X.
const filterChipStyles =
  "inline-flex min-h-9 max-w-full items-center gap-1.5 rounded-full " +
  "border border-primary/15 bg-primary-soft px-3 " +
  "text-left text-xs font-semibold text-primary hover:bg-muted";

// "Clear all filters": an underlined text button after the chips.
const clearAllStyles = "inline-flex min-h-9 items-center rounded-xs px-2 text-xs font-bold text-primary underline underline-offset-3";

// The products: 2 columns on phones, 3 from 640px, 4 from 1280px.
const productGridStyles =
  "mt-3 grid grid-cols-2 gap-2.5 " +
  "sm:mt-4 sm:grid-cols-3 sm:gap-4 " +
  "xl:grid-cols-4 xl:gap-5";

// The page buttons: white outlined squares. The current page is solid green.
const pageButtonStyles =
  "inline-flex min-h-10 min-w-10 items-center justify-center gap-1 rounded-lg " +
  "border border-border bg-surface px-2 text-sm font-semibold text-primary " +
  "enabled:hover:border-primary/50 disabled:opacity-40";
const currentPageButtonStyles = "grid min-h-10 min-w-10 place-items-center rounded-lg bg-primary text-sm font-bold text-surface";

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

// The page numbers to show as buttons: up to five, with the current page in
// the middle where possible. For example, page 7 of 20 shows 5, 6, 7, 8, 9;
// page 1 shows 1 to 5; page 20 shows 16 to 20.
function visiblePageNumbers(page: number, pageCount: number): number[] {
  const buttonCount = Math.min(pageCount, maxPageButtons);
  const lastPossibleFirst = pageCount - buttonCount + 1;
  const first = Math.max(1, Math.min(page - 2, lastPossibleFirst));
  return Array.from({ length: buttonCount }, (_, index) => first + index);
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
  const [filters, setFilters] = useState<MarketplaceFilters>(emptyFilters);
  const [sort, setSort] = useState<ProductSort>("recommended");
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [onSale, setOnSale] = useState(false);
  const [pagination, setPagination] = useState({ key: "", page: 1 });
  const results = useRef<HTMLElement>(null);
  const { bag, openBag, cartWindow } = useMarketplaceBag(shops);

  // ── The list shown ──
  let catalog = products;
  if (dealsOnly || onSale) {
    catalog = products.filter(isOnSale);
  }
  const choices = { category: categories, location, query };
  const shownProducts = findProducts(catalog, choices, filters, sort);
  // Before the filters, for "3 of 5 products".
  const choiceCount = findProducts(catalog, choices, emptyFilters, "recommended").length;
  const activeCount = countActiveFilters(filters) + categories.length + Number(onSale);
  const inLocation = location !== allOfGhana;
  const hasFilters = activeCount > 0 || inLocation;

  // The category bar highlights a category only when exactly one is ticked.
  let barCategory: HomeCategoryId = "All";
  if (categories.length === 1 && categories[0] !== undefined) {
    barCategory = categories[0];
  }

  // ── Heading ──
  let heading = "All Products";
  if (query) {
    heading = "Search results";
  } else if (dealsOnly) {
    heading = "Deals & offers";
  }
  const isMainCatalog = !query && !dealsOnly;

  let dealsLinkLabel = "Shop deals";
  if (dealsOnly) {
    dealsLinkLabel = "All products";
  }

  let clearSearchHref = marketplacePageHref;
  if (dealsOnly) {
    clearSearchHref = marketplaceDealsHref;
  }

  let gridLabel = heading;
  if (query) {
    gridLabel = `Products for ${query}`;
  }

  // ── Pages ──
  // The page number is stored with a "key" made of every choice. When any
  // choice changes the key no longer matches, so the list starts again at
  // page 1 without an effect. Math.min keeps the page in range if the list
  // got shorter.
  const pageCount = Math.ceil(shownProducts.length / pageSize);
  const pageKey = JSON.stringify([query, dealsOnly, categories, location, filters, onSale, sort]);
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
        count={findProducts(products.filter(isOnSale), choices, filters, "recommended").length}
        onChange={(event) => setOnSale(event.target.checked)}
      />
    );
  }
  const filterGroupProps = {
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

  // The empty state offers to reset the filters, or with none on, to browse
  // everything.
  let emptyAction = <Link href={marketplacePageHref} className={actionStyles}>Browse all products</Link>;
  if (hasFilters) {
    emptyAction = <button type="button" onClick={clearAllFilters} className={actionStyles}>Reset filters</button>;
  }

  // "Clear all" in the sidebar and sheet: the filters, but not the location,
  // which is chosen in the header.
  function clearFilters() {
    setFilters(emptyFilters);
    setCategoryState({ source: categoryParam, values: [] });
    setOnSale(false);
  }

  // "Clear all filters" above the grid: everything, the location too.
  function clearAllFilters() {
    clearFilters();
    setLocation(allOfGhana);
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
    setCategoryState({ source: nextCategory, values: [nextCategory] });
    router.push(marketplaceCategoryHref(nextCategory));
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
            onSearch={search}
            onSuggestionSelect={(suggestion) => search(suggestion.name)}
          />
        }
      >
        <MarketplaceCategoryBar selectedCategory={barCategory} onSelectCategory={chooseBarCategory} />
      </MarketplaceHeader>

      <main className="flex-1">
        <div className="border-b border-border bg-surface">
          <PageContainer className="py-4 sm:py-5">
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
              <Link href="/" className="rounded-xs hover:text-primary hover:underline">Home</Link>
              <ChevronRight aria-hidden="true" className="size-3" />
              <Link href={marketplacePageHref} className="rounded-xs hover:text-primary hover:underline">Marketplace</Link>
              <ChevronRight aria-hidden="true" className="size-3" />
              <span aria-current="page">{heading}</span>
            </nav>
            <div className={headingRowStyles}>
              <h1 id="catalog-title" className="font-heading text-2xl leading-tight font-extrabold tracking-tight text-primary sm:text-[2rem]">{heading}</h1>
              {/* scroll={false}: switching between deals and all products
                  keeps the page where it is. */}
              <Link href={catalogHref(query, !dealsOnly)} onClick={() => setOnSale(false)} className={dealsLinkStyles} scroll={false}>
                <Tag aria-hidden="true" className="size-4" />
                {dealsLinkLabel}
              </Link>
              {isMainCatalog && (
                <p className="col-span-2 text-sm text-muted-foreground sm:col-span-1">
                  Discover quality products from trusted local businesses across Ghana.
                </p>
              )}
            </div>
          </PageContainer>
        </div>

        <PageContainer className={layoutStyles}>
          <FilterSidebar
            {...filterGroupProps}
            compact
            activeCount={activeCount}
            onClearAll={clearFilters}
            className={sidebarStyles}
          />

          {/* tabIndex={-1}: goToPage can move focus here; the outline is
              hidden because the focus only marks where reading starts.
              scroll-mt keeps it clear of the sticky header, which is
              taller below 768px. */}
          <section ref={results} tabIndex={-1} aria-labelledby="catalog-products-heading" className="min-w-0 scroll-mt-52 focus:outline-none md:scroll-mt-44">
            <h2 id="catalog-products-heading" className="sr-only">Products</h2>
            <div className={toolbarStyles}>
              <ResultsSummary count={shownProducts.length} total={choiceCount} query={query} className="col-span-2 min-w-0" />
              {/* Tighter on very small phones (below 380px) so it fits beside the sort. */}
              <MobileFilterButton
                activeCount={activeCount}
                expanded={isSheetOpen}
                onClick={() => setIsSheetOpen(true)}
                className="max-[380px]:gap-1.5 max-[380px]:px-2.5 lg:hidden"
              />
              <SortingControl value={sort} onSortChange={setSort} compactOnMobile className="min-w-0 justify-self-end" />
            </div>

            {(hasFilters || query) && (
              <ul role="list" aria-label="Applied filters and search" className="mt-3 flex flex-wrap items-center gap-2">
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
              <ul role="list" aria-label={gridLabel} className={productGridStyles}>
                {visibleProducts.map((product, index) => (
                  <li key={product.id} className="min-w-0">
                    {/* The first photo loads straight away: it is the largest thing on screen. */}
                    <MarketplaceProductCard product={toMarketplaceCard(product)} onAddToBag={bag.addItem} preloadImage={index === 0} />
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState
                icon={<SearchX />}
                title="No products found"
                description="Try a different search or broaden your filters."
                action={emptyAction}
                className="mt-4 rounded-xl border border-border bg-surface"
              />
            )}
            {pageCount > 1 && (
              <nav aria-label="Product pages" className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                <p className="text-xs text-muted-foreground" role="status">
                  Showing {pageStart + 1} to {pageStart + visibleProducts.length} of {shownProducts.length}
                </p>
                <div className="flex items-center gap-1.5">
                  <button type="button" aria-label="Previous page" disabled={page === 1} onClick={() => goToPage(page - 1)} className={pageButtonStyles}>
                    <ChevronLeft aria-hidden="true" className="size-4" />
                    <span className="hidden sm:inline">Previous</span>
                  </button>
                  {visiblePageNumbers(page, pageCount).map((number) => {
                    const isCurrent = number === page;
                    let buttonStyles = pageButtonStyles;
                    if (isCurrent) {
                      buttonStyles = currentPageButtonStyles;
                    }
                    return (
                      <button
                        key={number}
                        type="button"
                        aria-label={`Page ${number}`}
                        aria-current={isCurrent ? "page" : undefined}
                        onClick={() => goToPage(number)}
                        className={buttonStyles}
                      >
                        {number}
                      </button>
                    );
                  })}
                  <button type="button" aria-label="Next page" disabled={page === pageCount} onClick={() => goToPage(page + 1)} className={pageButtonStyles}>
                    <span className="hidden sm:inline">Next</span>
                    <ChevronRight aria-hidden="true" className="size-4" />
                  </button>
                </div>
              </nav>
            )}
          </section>
        </PageContainer>
      </main>

      <MarketplaceFooter />
      <MobileBottomNavigation
        activeItem="home"
        cartCount={bag.itemCount}
        onOpenBag={openBag}
        destinations={{ businesses: "/#featured-businesses", account: "/sign-in" }}
        className="lg:hidden"
      />
      <MobileFilterSheet
        open={isSheetOpen}
        onClose={() => setIsSheetOpen(false)}
        resultCount={shownProducts.length}
        activeCount={activeCount}
        onClearAll={clearFilters}
      >
        <FilterGroups {...filterGroupProps} />
      </MobileFilterSheet>
      <MarketplaceCartWindow {...cartWindow} />
    </div>
  );
}
