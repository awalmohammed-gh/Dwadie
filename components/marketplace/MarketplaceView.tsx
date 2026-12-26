"use client";

// The whole marketplace page (4.27): every approved Phase 4 part in place,
// wired together so choosing, searching, filtering and sorting change the
// products shown.
//
//   header      MarketplaceHeader (4.6): logo, location, search, cart, account
//   categories  MarketplaceCategories (4.8)
//   banner      PromotionalBanner (4.9)
//   products    FilterSidebar (4.20) from 1024px, beside the heading,
//               ResultsSummary (4.24), SortingControl (4.21) and ProductGrid (4.16)
//   phones      MobileFilterButton (4.22) opening MobileFilterSheet (4.23),
//               and MobileBottomNavigation (4.26) below 1024px
//
// Client Component (MA1): it keeps the shopper's choices in state. The page
// file (app/marketplace/page.tsx) stays a Server Component and only passes
// the sample data in.
//
// All the choosing rules live in lib/marketplace-filters.ts (MA3), so the
// sidebar, the sheet and the grid always agree.

import { useId, useState } from "react";
import { useRouter } from "next/navigation";
import { useAllCarts } from "@/components/cart/useCart";
import { FilterGroups, FilterSidebar } from "@/components/marketplace/FilterSidebar";
import {
  MarketplaceCategories,
  allCategories,
} from "@/components/marketplace/MarketplaceCategories";
import { MarketplaceHeader } from "@/components/marketplace/MarketplaceHeader";
import { MobileBottomNavigation } from "@/components/marketplace/MobileBottomNavigation";
import { MobileFilterButton } from "@/components/marketplace/MobileFilterButton";
import { MobileFilterSheet } from "@/components/marketplace/MobileFilterSheet";
import { ProductGrid } from "@/components/marketplace/ProductGrid";
import { PromotionalBanner } from "@/components/marketplace/PromotionalBanner";
import { ResultsSummary } from "@/components/marketplace/ResultsSummary";
import { SortingControl } from "@/components/marketplace/SortingControl";
import { PageContainer } from "@/components/layout/PageContainer";
import { allOfGhana } from "@/lib/locations";
import {
  countActiveFilters,
  countAvailable,
  countBusinesses,
  emptyFilters,
  findProducts,
  type MarketplaceChoices,
} from "@/lib/marketplace-filters";
import type {
  CartShop,
  MarketplaceFilters,
  MarketplaceProduct,
  ProductSort,
  SearchSuggestion,
  SuggestionSource,
} from "@/lib/types";

type MarketplaceViewProps = {
  /** Every product the marketplace can show. */
  products: MarketplaceProduct[];
  /** Every store, to count what is in the shopper's carts (cartShops). */
  shops: CartShop[];
  /** The products and businesses to suggest as you type. */
  suggestionSource?: SuggestionSource;
  /** The banner's photo. */
  bannerImageSrc: string;
};

// ── Styles ───────────────────────────────────────────────────

// The page's main area. Below 1024px the bottom navigation (68px plus the
// phone's home bar space) covers the end of the page, so that space plus
// 40px is added at the bottom (MA5). From 1024px the bottom navigation is
// hidden and 64px is enough.
const mainStyles =
  "pt-4 pb-[calc(4.25rem+2.5rem+env(safe-area-inset-bottom))] md:pt-6 lg:pb-16";

// The banner, 16px under the category pills (24px from 768px).
const bannerStyles = "mt-4 md:mt-6";

// Filters and products. Phones and tablets: one column. From 1024px: the
// 256px filter sidebar on the left and the products filling the rest, 32px
// apart (MA2).
const layoutStyles = "mt-8 lg:flex lg:items-start lg:gap-8";

// The sidebar shows only from 1024px. Below that, the filter button and
// sheet take its place.
const sidebarStyles = "hidden lg:block";

// The products column. min-w-0 lets the grid shrink beside the sidebar.
const productsStyles = "min-w-0 flex-1";

// Heading and summary on the left, filter button and sort on the right.
// When they don't fit side by side, the controls drop to their own row.
const toolbarStyles = "flex flex-wrap items-end justify-between gap-x-4 gap-y-3";

// "All products" or the category: 20px semibold heading font, 24px from 768px.
const headingStyles = "font-heading text-xl font-semibold text-foreground md:text-2xl";

// The count, 4px under the heading.
const summaryStyles = "mt-1";

// Filter button and sort, 8px apart. On phones they spread across the row.
const controlsStyles = "flex w-full items-center justify-between gap-2 sm:w-auto";

// The filter button shows below 1024px only.
const filterButtonStyles = "lg:hidden";

// The grid, 16px under the toolbar.
const gridStyles = "mt-4";

// ── Component ────────────────────────────────────────────────

export function MarketplaceView({
  products,
  shops,
  suggestionSource,
  bannerImageSrc,
}: MarketplaceViewProps) {
  const headingId = useId();
  const router = useRouter();
  // Every store's cart, shared with the stores' pages and the /cart page.
  const cart = useAllCarts(shops);

  // What the shopper has chosen.
  const [category, setCategory] = useState(allCategories);
  const [location, setLocation] = useState(allOfGhana);
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<MarketplaceFilters>(emptyFilters);
  const [sort, setSort] = useState<ProductSort>("recommended");

  // The phone filter sheet.
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  // Worked out from the choices on every render, never stored, so they
  // can't fall out of step.
  const choices: MarketplaceChoices = { category, location, query };
  const shownProducts = findProducts(products, choices, filters, sort);
  // Before the filters, for "3 of 5 products" (MA7).
  const choiceCount = findProducts(products, choices, emptyFilters, sort).length;
  const businessOptions = countBusinesses(products, choices, filters);
  const availableCount = countAvailable(products, choices, filters);
  const activeCount = countActiveFilters(filters);

  // The heading names the category, so the list's name changes with it.
  let heading = category;
  if (category === allCategories) {
    heading = "All products";
  }

  // Search (MA4): Enter sets the search. Emptying the field (typing it away
  // or the ✕) clears it, so the full list comes back. Choosing a suggestion
  // searches for its name straight away.
  function changeQuery(text: string) {
    if (text.trim() === "") {
      setQuery("");
    }
  }

  function chooseSuggestion(suggestion: SearchSuggestion) {
    setQuery(suggestion.name);
  }

  function clearFilters() {
    setFilters(emptyFilters);
  }

  // A card's add to cart button: the same rule as the store pages (SV9). A
  // product with options opens its page; any other goes in its store's cart.
  function addToCart(product: MarketplaceProduct) {
    if (product.quickAdd !== undefined) {
      cart.addItem(product.quickAdd);
      return;
    }
    if (product.href !== undefined) {
      router.push(product.href);
    }
  }

  const filterGroupProps = {
    filters,
    onFiltersChange: setFilters,
    businessOptions,
    availableCount,
  };

  return (
    <>
      <MarketplaceHeader
        cartCount={cart.itemCount}
        suggestionSource={suggestionSource}
        onSearch={setQuery}
        onQueryChange={changeQuery}
        onSuggestionSelect={chooseSuggestion}
        onLocationChange={setLocation}
      />

      <main className={mainStyles}>
        <PageContainer>
          {/* The page's heading for screen readers. The banner and the
              header already say where you are on screen. */}
          <h1 className="sr-only">Marketplace</h1>

          <MarketplaceCategories onCategoryChange={setCategory} />

          <PromotionalBanner
            title="Discover something local."
            description="Shop Ghanaian businesses."
            imageSrc={bannerImageSrc}
            preloadImage
            className={bannerStyles}
          />

          <div className={layoutStyles}>
            <FilterSidebar
              {...filterGroupProps}
              activeCount={activeCount}
              onClearAll={clearFilters}
              className={sidebarStyles}
            />

            <section aria-labelledby={headingId} className={productsStyles}>
              <div className={toolbarStyles}>
                <div>
                  <h2 id={headingId} className={headingStyles}>
                    {heading}
                  </h2>
                  <ResultsSummary
                    count={shownProducts.length}
                    total={choiceCount}
                    query={query}
                    className={summaryStyles}
                  />
                </div>

                <div className={controlsStyles}>
                  <MobileFilterButton
                    activeCount={activeCount}
                    expanded={isSheetOpen}
                    onClick={() => setIsSheetOpen(true)}
                    className={filterButtonStyles}
                  />
                  <SortingControl value={sort} onSortChange={setSort} />
                </div>
              </div>

              <ProductGrid
                products={shownProducts}
                label={heading}
                onAddProduct={addToCart}
                emptyDescription="Try another category, search or filter."
                emptyHeadingLevel={3}
                className={gridStyles}
              />
            </section>
          </div>
        </PageContainer>
      </main>

      <MobileFilterSheet
        open={isSheetOpen}
        onClose={() => setIsSheetOpen(false)}
        resultCount={shownProducts.length}
        activeCount={activeCount}
        onClearAll={clearFilters}
      >
        <FilterGroups {...filterGroupProps} />
      </MobileFilterSheet>

      <MobileBottomNavigation activeItem="home" cartCount={cart.itemCount} className="lg:hidden" />
    </>
  );
}
