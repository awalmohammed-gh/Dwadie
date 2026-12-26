"use client";

// The marketplace homepage (/). The page file (app/page.tsx) builds every
// shelf on the server from the stores' own data (lib/marketplace-listings.ts)
// and hands them in; this component runs in the browser because it keeps the
// shopper's choices: the category, the location, the bag and which page of
// stores or trending products is showing.
//
// Choosing a category or a location swaps the shelves for a filtered list of
// matching businesses and products. "Reset filters" brings the shelves back.

import { useState, useSyncExternalStore } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import { BadgeCheck, ChevronLeft, ChevronRight, LayoutGrid, RotateCcw, Sparkles, Store, Tag, TrendingUp, Zap } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { marketplaceDealsHref, marketplacePageHref } from "@/lib/marketplace";
import type { CartShop, HomeBusinessCard, HomeCategoryId, HomeProduct } from "@/lib/types";
import { readServerWishlists, readWishlists, subscribeToWishlists } from "@/lib/wishlist-store";
import { MarketplaceBagDrawer } from "./MarketplaceBagDrawer";
import { MarketplaceBusinessCard } from "./MarketplaceBusinessCard";
import { MarketplaceCategoryBar } from "./MarketplaceCategoryBar";
import { MarketplaceFooter } from "./MarketplaceFooter";
import { MarketplaceHeader } from "./MarketplaceHeader";
import { MarketplaceHeroBanner } from "./MarketplaceHeroBanner";
import { MarketplaceInterestGrid } from "./MarketplaceInterestGrid";
import { MarketplaceProductCard } from "./MarketplaceProductCard";
import { MarketplaceSectionHeader } from "./MarketplaceSectionHeader";
import { MarketplaceSellerBanner } from "./MarketplaceSellerBanner";
import { MarketplaceTrustStrip } from "./MarketplaceTrustStrip";
import { useMarketplaceBag } from "./useMarketplaceBag";

type MarketplaceClientProps = {
  featuredBusinesses: HomeBusinessCard[];
  moreBusinesses: HomeBusinessCard[];
  /** Products on a timed sale. Empty until the backend sends sales. */
  flashSaleProducts: HomeProduct[];
  /** Best sellers, highest first. Empty until the backend sends sales data. */
  topSellingProducts: HomeProduct[];
  trendingProducts: HomeProduct[];
  featuredProducts: HomeProduct[];
  newArrivals: HomeProduct[];
  /** Every product on the marketplace, for filtering, deals and picks. */
  products: HomeProduct[];
  /** Every store, to name and send the bag's orders (cartShops). */
  shops: CartShop[];
};

// The location that means "no location filter".
const allLocations = "All of Ghana";

// How many cards each paged or limited shelf shows at once.
const shopsPerPage = 4;
const trendingPerPage = 6;
const dailyDealsLimit = 4;
const topSellingLimit = 4;

// ── Styles ───────────────────────────────────────────────────

// Wide product grid (trending, filtered results):
// 2 columns on phones, 3 from 640px, 6 from 1024px.
const wideProductGridStyles =
  "mt-3 grid grid-cols-2 gap-2.5 " +
  "sm:grid-cols-3 sm:gap-4 " +
  "lg:grid-cols-6";

// Standard shelf grid: 2 columns on phones, 4 from 640px.
const shelfProductGridStyles = "mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4";

// Inside a half-width panel (Top Selling): always 2 columns.
const panelProductGridStyles = "mt-3 grid grid-cols-2 gap-3";

// Business cards: 1 column on very small phones, 2 from 360px, 4 from 1024px.
const businessGridStyles = "mt-3 grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 lg:grid-cols-4";

// Business cards inside a half-width panel (Official Stores): at most 2 columns.
const panelBusinessGridStyles = "mt-3 grid grid-cols-1 gap-3 min-[360px]:grid-cols-2";

// A white box with a light edge, for Top Selling and Official Stores.
const panelStyles = "rounded-2xl border border-border bg-surface p-4 sm:p-5";

// The message shown when a shelf has nothing to show yet.
const emptyShelfStyles = "mt-3 rounded-xl border border-border bg-surface p-4 text-sm text-muted-foreground";

// An underlined green text link under a panel's message.
const panelLinkStyles = "mt-3 inline-flex min-h-9 items-center text-sm font-bold text-primary underline underline-offset-4";

// The round arrow buttons that page through stores and trending products.
const carouselButtonStyles =
  "pointer-events-auto grid size-9 place-items-center rounded-full " +
  "border border-border bg-surface text-primary shadow-sm hover:bg-primary-soft";

// Below 1024px the store arrows sit under the cards, on the right. From
// 1024px they float over the cards' left and right edges, half outside.
// pointer-events-none lets clicks pass through the empty middle of the row
// to the cards; each button turns pointer events back on.
const storeArrowsStyles =
  "mt-3 flex justify-end gap-2 " +
  "lg:pointer-events-none lg:absolute lg:-inset-x-4 lg:top-1/2 lg:mt-0 lg:-translate-y-1/2 lg:justify-between";

// The single "next" arrow for trending products: under the cards on
// phones, floating over the right edge from 1024px.
const trendingArrowStyles = "mt-2 flex justify-end lg:absolute lg:-right-4 lg:top-[42%] lg:mt-0";

// "Reset filters" in the filtered view: a white pill with a light edge.
const resetButtonStyles =
  "inline-flex min-h-10 items-center gap-2 rounded-full border border-border bg-surface px-4 " +
  "text-sm font-semibold text-primary hover:bg-primary-soft";

// ── Deals of the Day rotation ────────────────────────────────

// Today's number, counted in whole days since 1 January 1970 (UTC). Ghana
// uses UTC all year, so the shelf changes at midnight in Ghana.
function readMarketplaceDay() {
  return Math.floor(Date.now() / 86_400_000);
}

// On the server there is no "today" to agree on, so the first render uses 0
// and the browser switches to the real day straight after loading. This
// keeps the server and browser HTML the same (no hydration mismatch).
function readInitialMarketplaceDay() {
  return 0;
}

// Checks the day every 30 seconds, so a page left open past midnight moves
// on to the next day's deals.
function subscribeToMarketplaceDay(onChange: () => void) {
  const timer = window.setInterval(onChange, 1000 * 30);
  return () => window.clearInterval(timer);
}

export function MarketplaceClient({
  featuredBusinesses,
  moreBusinesses,
  flashSaleProducts,
  topSellingProducts,
  trendingProducts,
  featuredProducts,
  newArrivals,
  products,
  shops,
}: MarketplaceClientProps) {
  const [selectedLocation, setSelectedLocation] = useState(allLocations);
  const [selectedCategory, setSelectedCategory] = useState<HomeCategoryId>("All");
  const [businessPage, setBusinessPage] = useState(0);
  const [trendingPage, setTrendingPage] = useState(0);
  const [showAllBusinesses, setShowAllBusinesses] = useState(false);
  const { bag, openBag, drawer } = useMarketplaceBag(shops);
  const wishlists = useSyncExternalStore(subscribeToWishlists, readWishlists, readServerWishlists);
  const day = useSyncExternalStore(subscribeToMarketplaceDay, readMarketplaceDay, readInitialMarketplaceDay);

  const isFiltered = selectedCategory !== "All" || selectedLocation !== allLocations;

  // Featured Vendors: four stores at a time, or all of them.
  const businesses = [...featuredBusinesses, ...moreBusinesses];
  const officialStores = businesses.filter((business) => business.verified);
  const businessPageCount = Math.ceil(businesses.length / shopsPerPage);
  let visibleBusinesses = businesses.slice(businessPage * shopsPerPage, (businessPage + 1) * shopsPerPage);
  if (showAllBusinesses) {
    visibleBusinesses = businesses;
  }

  // Deals of the Day: the discounted, in-stock products, biggest discount
  // first. Each day the list starts one product further along and wraps
  // round, so a different set of four shows each day.
  const deals = products
    .filter((product) => product.originalPrice !== undefined && product.inStock)
    .sort((a, b) => (b.discountPercent ?? 0) - (a.discountPercent ?? 0));
  const dailyDealsStart = day % Math.max(deals.length, 1);
  const dailyDeals = [...deals.slice(dailyDealsStart), ...deals.slice(0, dailyDealsStart)]
    .slice(0, dailyDealsLimit);

  // Trending Products: six at a time.
  const trendingPageCount = Math.ceil(trendingProducts.length / trendingPerPage);
  const visibleTrending = trendingProducts.slice(trendingPage * trendingPerPage, (trendingPage + 1) * trendingPerPage);

  // Recommended for You: in-stock products from the categories the shopper
  // has saved to a wishlist. With nothing saved yet, products not already
  // shown higher up the page.
  const savedProducts = products.filter(
    (product) => wishlists[product.vendorSlug]?.includes(product.productSlug),
  );
  const savedIds = new Set(savedProducts.map((product) => product.id));
  const savedCategories = new Set(savedProducts.map((product) => product.category));
  const relatedProducts = products.filter(
    (product) => savedCategories.has(product.category) && product.inStock && !savedIds.has(product.id),
  );
  const displayedIds = new Set([...featuredProducts, ...newArrivals, ...visibleTrending].map((product) => product.id));
  const browsePicks = products.filter((product) =>
    product.inStock && !savedIds.has(product.id) && !displayedIds.has(product.id),
  );
  const hasSavedPicks = relatedProducts.length > 0;
  let recommendations = browsePicks.slice(0, 4);
  let recommendationsDescription = "Save products to get picks based on your interests.";
  if (hasSavedPicks) {
    recommendations = relatedProducts.slice(0, 4);
    recommendationsDescription = "Picked from categories you’ve saved.";
  }

  let featuredVendorsAction = "View all stores";
  if (showAllBusinesses) {
    featuredVendorsAction = "Show featured stores";
  }

  let filteredHeading: string = selectedCategory;
  if (selectedCategory === "All") {
    filteredHeading = "Browse marketplace";
  }

  function matchesSelection(item: { category: HomeCategoryId; location: string }) {
    const categoryMatches = selectedCategory === "All" || item.category === selectedCategory;
    const locationMatches = selectedLocation === allLocations || item.location === selectedLocation;
    return categoryMatches && locationMatches;
  }

  // The filtered view replaces the shelves, so jump back to the top to show it.
  function selectCategory(category: HomeCategoryId) {
    setSelectedCategory(category);
    window.scrollTo({ top: 0 });
  }

  function resetFilters() {
    setSelectedCategory("All");
    setSelectedLocation(allLocations);
  }

  // Moves one page of stores back (-1) or on (1), wrapping round at either end.
  function moveBusinessPage(direction: number) {
    setBusinessPage((page) => (page + direction + businessPageCount) % businessPageCount);
  }

  function toggleAllBusinesses() {
    setShowAllBusinesses(!showAllBusinesses);
    setBusinessPage(0);
  }

  function renderBusinessCards(cards: HomeBusinessCard[], gridStyles: string) {
    return (
      <div className={gridStyles}>
        {cards.map((business) => <MarketplaceBusinessCard key={business.id} business={business} />)}
      </div>
    );
  }

  // showCartLabel: the trending shelf has room for a worded "Add to Cart"
  // button; the narrower shelves show only a cart icon.
  function renderProductCards(cards: HomeProduct[], gridStyles: string, showCartLabel = false) {
    return (
      <div className={gridStyles}>
        {cards.map((product) => (
          <MarketplaceProductCard
            key={product.id}
            product={product}
            onAddToBag={bag.addItem}
            showCartLabel={showCartLabel}
          />
        ))}
      </div>
    );
  }

  // A titled shelf of up to four products, or a short message when the
  // shelf has nothing to show yet.
  function renderShelf(
    id: string,
    title: string,
    description: string,
    cards: HomeProduct[],
    {
      icon,
      actionLabel = "Browse all products",
      actionHref = marketplacePageHref,
      emptyMessage = "Browse the catalog to find more products.",
    }: { icon?: ReactNode; actionLabel?: string; actionHref?: string; emptyMessage?: string } = {},
  ) {
    return (
      <section aria-labelledby={id}>
        <MarketplaceSectionHeader
          id={id}
          icon={icon}
          title={title}
          description={description}
          actionLabel={actionLabel}
          actionHref={actionHref}
        />
        {cards.length > 0 ? (
          renderProductCards(cards, shelfProductGridStyles)
        ) : (
          <p className={emptyShelfStyles}>{emptyMessage}</p>
        )}
      </section>
    );
  }

  const filteredBusinesses = isFiltered ? businesses.filter(matchesSelection) : [];
  const filteredProducts = isFiltered ? products.filter(matchesSelection) : [];

  return (
    <div className="flex min-h-full flex-col bg-[#fbfcf9]">
      <MarketplaceHeader
        selectedLocation={selectedLocation}
        onLocationChange={setSelectedLocation}
        bagCount={bag.itemCount}
        onOpenBag={openBag}
      >
        <MarketplaceCategoryBar selectedCategory={selectedCategory} onSelectCategory={selectCategory} />
      </MarketplaceHeader>

      <main className="flex-1">
        {isFiltered ? (
          <PageContainer className="space-y-6 py-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
              <div>
                <h1 className="font-heading text-2xl font-extrabold tracking-tight text-primary">
                  {filteredHeading}
                </h1>
                <p className="mt-0.5 text-sm text-muted-foreground">{selectedLocation}</p>
              </div>
              <button type="button" onClick={resetFilters} className={resetButtonStyles}>
                <RotateCcw aria-hidden="true" className="size-4" /> Reset filters
              </button>
            </div>
            {filteredBusinesses.length > 0 && (
              <section aria-labelledby="matching-stores-heading">
                <MarketplaceSectionHeader id="matching-stores-heading" title="Matching businesses" />
                {renderBusinessCards(filteredBusinesses, businessGridStyles)}
              </section>
            )}
            {filteredProducts.length > 0 && (
              <section aria-labelledby="matching-products-heading">
                <MarketplaceSectionHeader id="matching-products-heading" title="Matching products" />
                {renderProductCards(filteredProducts, wideProductGridStyles)}
              </section>
            )}
            {filteredProducts.length === 0 && filteredBusinesses.length === 0 && (
              <p className="rounded-xl border border-border bg-surface p-6 text-sm text-muted-foreground">
                No products or shops match these filters. Try another category or location.
              </p>
            )}
          </PageContainer>
        ) : (
          <>
            {/* A soft green glow at the top of the page, behind the banner. */}
            <div className="bg-[radial-gradient(ellipse_at_top,#e6f2dc_0%,transparent_70%)]">
              <PageContainer className="space-y-3 pt-3 md:pt-4">
                <MarketplaceHeroBanner />
                <MarketplaceTrustStrip />
              </PageContainer>
            </div>
            <PageContainer className="space-y-6 pt-5 pb-8 sm:space-y-7">
              {/* scroll-mt-44: the sticky header is about 176px tall, so a
                  jump link to this section stops below it. */}
              <section id="shop-by-category" aria-labelledby="shop-by-category-heading" className="scroll-mt-44">
                <MarketplaceSectionHeader
                  id="shop-by-category-heading"
                  icon={<LayoutGrid aria-hidden="true" className="size-5 text-primary" />}
                  title="Shop by Category"
                  description="Browse products by what you’re looking for."
                />
                <MarketplaceInterestGrid onSelectInterest={selectCategory} />
              </section>

              {renderShelf("flash-sales-heading", "Flash Sales", "Limited-time offers from marketplace vendors.", flashSaleProducts, {
                icon: <Zap aria-hidden="true" className="size-5 text-[#a64b25]" />,
                actionLabel: "Browse current deals",
                actionHref: marketplaceDealsHref,
                emptyMessage: "No timed sales are scheduled right now.",
              })}
              {renderShelf("daily-deals-heading", "Deals of the Day", "Today’s picks from the products on sale.", dailyDeals, {
                icon: <Tag aria-hidden="true" className="size-5 text-[#a64b25]" />,
                actionLabel: "View all deals",
                actionHref: marketplaceDealsHref,
                emptyMessage: "No discounted products are available today.",
              })}

              <div className="grid gap-4 lg:grid-cols-2">
                <section aria-labelledby="top-selling-heading" className={panelStyles}>
                  <MarketplaceSectionHeader id="top-selling-heading" title="Top Selling Products" />
                  {topSellingProducts.length > 0 ? (
                    renderProductCards(topSellingProducts.slice(0, topSellingLimit), panelProductGridStyles)
                  ) : (
                    <div>
                      <p className="mt-2 text-sm text-muted-foreground">Sales rankings are coming soon.</p>
                      <Link href="#trending-products" className={panelLinkStyles}>
                        See trending products
                      </Link>
                    </div>
                  )}
                </section>
                <section aria-labelledby="official-stores-heading" className={panelStyles}>
                  <MarketplaceSectionHeader
                    id="official-stores-heading"
                    icon={<BadgeCheck aria-hidden="true" className="size-5 text-primary" />}
                    title="Official Stores"
                  />
                  {officialStores.length > 0 ? (
                    renderBusinessCards(officialStores, panelBusinessGridStyles)
                  ) : (
                    <div>
                      <p className="mt-2 text-sm text-muted-foreground">Verified storefronts will appear here.</p>
                      <Link href="#featured-businesses" className={panelLinkStyles}>
                        Meet featured vendors
                      </Link>
                    </div>
                  )}
                </section>
              </div>

              {renderShelf("featured-products-heading", "Featured Products", "A handpicked selection from local businesses.", featuredProducts)}

              <section id="featured-businesses" aria-labelledby="featured-businesses-heading" className="scroll-mt-44">
                <MarketplaceSectionHeader
                  id="featured-businesses-heading"
                  icon={<Store aria-hidden="true" className="size-6 text-primary" />}
                  title="Featured Vendors"
                  description="Visit independent storefronts and see what each vendor sells."
                  actionLabel={featuredVendorsAction}
                  onActionClick={toggleAllBusinesses}
                />
                {/* relative: the arrows float over this box from 1024px. */}
                <div className="relative">
                  {renderBusinessCards(visibleBusinesses, businessGridStyles)}
                  {!showAllBusinesses && businessPageCount > 1 && (
                    <div className={storeArrowsStyles}>
                      <button type="button" aria-label="Previous stores" onClick={() => moveBusinessPage(-1)} className={carouselButtonStyles}>
                        <ChevronLeft aria-hidden="true" className="size-5" />
                      </button>
                      <button type="button" aria-label="Next stores" onClick={() => moveBusinessPage(1)} className={carouselButtonStyles}>
                        <ChevronRight aria-hidden="true" className="size-5" />
                      </button>
                    </div>
                  )}
                </div>
              </section>

              {renderShelf("new-arrivals-heading", "New Arrivals", "Recently added products from local businesses.", newArrivals)}

              <section id="trending-products" aria-labelledby="trending-products-heading" className="scroll-mt-44">
                <MarketplaceSectionHeader
                  id="trending-products-heading"
                  icon={<TrendingUp aria-hidden="true" className="size-6 text-primary" />}
                  title="Trending Products"
                  description="Popular picks from shops across Ghana."
                  actionLabel="View all"
                  actionHref={marketplacePageHref}
                />
                {/* relative: the arrow floats over this box from 1024px. */}
                <div className="relative">
                  {renderProductCards(visibleTrending, wideProductGridStyles, true)}
                  {trendingPageCount > 1 && (
                    <div className={trendingArrowStyles}>
                      <button
                        type="button"
                        aria-label="Next trending products"
                        onClick={() => setTrendingPage((page) => (page + 1) % trendingPageCount)}
                        className={carouselButtonStyles}
                      >
                        <ChevronRight aria-hidden="true" className="size-5" />
                      </button>
                    </div>
                  )}
                </div>
              </section>

              <section aria-labelledby="recommended-products-heading">
                <MarketplaceSectionHeader
                  id="recommended-products-heading"
                  icon={<Sparkles aria-hidden="true" className="size-5 text-primary" />}
                  title="Recommended for You"
                  description={recommendationsDescription}
                  actionLabel="Explore products"
                  actionHref={marketplacePageHref}
                />
                {recommendations.length > 0 ? (
                  renderProductCards(recommendations, shelfProductGridStyles)
                ) : (
                  <p className="mt-3 text-sm text-muted-foreground">Explore the catalog for more products to save.</p>
                )}
              </section>

              <MarketplaceSellerBanner />
            </PageContainer>
          </>
        )}
      </main>

      <MarketplaceFooter />
      <MarketplaceBagDrawer {...drawer} />
    </div>
  );
}
