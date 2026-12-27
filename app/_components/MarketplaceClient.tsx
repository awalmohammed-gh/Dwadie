"use client";

// The marketplace homepage (/), top to bottom as in the owner's design
// (17.23), with more to look at since 17.30. The page file (app/page.tsx)
// builds every row on the server from the stores' own data
// (lib/marketplace-listings.ts) and hands them in; this component runs in the
// browser because it keeps the shopper's choices: the delivery location, the
// bag and whether every store is showing.
//
// Choosing a location swaps the rows for the stores and products there.
// Categories open the marketplace page.

import { useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { MapPin, Package, RotateCcw, Tag, TrendingUp, Zap } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { allOfGhana } from "@/lib/locations";
import { marketplaceCategoryHref, marketplaceDealsHref, marketplacePageHref } from "@/lib/marketplace";
import type {
  CartShop,
  HomeBusinessCard,
  HomeCategoryBox,
  HomeProduct,
  HomeStoreFeature,
} from "@/lib/types";
import { HomeProductCard } from "./HomeProductCard";
import { MarketplaceCartWindow } from "./MarketplaceCartWindow";
import { MarketplaceBusinessCard } from "./MarketplaceBusinessCard";
import { MarketplaceCategoryBar } from "./MarketplaceCategoryBar";
import { MarketplaceCategoryBoxes } from "./MarketplaceCategoryBoxes";
import { MarketplaceFooter } from "./MarketplaceFooter";
import { MarketplaceHeader } from "./MarketplaceHeader";
import { MarketplaceHeroBanner } from "./MarketplaceHeroBanner";
import { MarketplaceLowPrices } from "./MarketplaceLowPrices";
import { MarketplaceMadeInGhana } from "./MarketplaceMadeInGhana";
import { MarketplacePromoBanners } from "./MarketplacePromoBanners";
import { MarketplaceSectionHeader } from "./MarketplaceSectionHeader";
import { MarketplaceSellerBanner } from "./MarketplaceSellerBanner";
import { MarketplaceTowns } from "./MarketplaceTowns";
import { MarketplaceTrustStrip } from "./MarketplaceTrustStrip";
import { useMarketplaceBag } from "./useMarketplaceBag";

type MarketplaceClientProps = {
  /** The five stores in "Featured stores". */
  featuredBusinesses: HomeBusinessCard[];
  /** The stores "View all stores" adds. */
  moreBusinesses: HomeBusinessCard[];
  categoryBoxes: HomeCategoryBox[];
  /** Left out when its store has no website. */
  madeInGhana?: HomeStoreFeature;
  /** "Under GH₵100". */
  lowPriceProducts: HomeProduct[];
  trendingProducts: HomeProduct[];
  newArrivals: HomeProduct[];
  /** Every product on the marketplace, for the deals and a location. */
  products: HomeProduct[];
  /** Every store, to name and send the bag's orders (cartShops). */
  shops: CartShop[];
};

const dealsLimit = 6;

// ── Styles ───────────────────────────────────────────────────

// Space between the sections: 36px on phones, 44px from 1024px. The hero and
// the strip under it belong together, so they sit closer.
const pageStyles = "space-y-9 pt-4 pb-12 lg:space-y-11 lg:pt-5 lg:pb-16";
const heroGroupStyles = "space-y-3 xl:space-y-4";

// Space inside a row of cards, the same for products and stores: 16px to 20px
// under the heading, then 12px to 16px between the cards.
const cardGapStyles = "mt-4 grid gap-x-2.5 gap-y-4 sm:gap-3 lg:mt-5 xl:gap-4";

// Six products: 2 columns on phones, 3 from 640px, 6 from 1024px.
const productGridStyles = `${cardGapStyles} grid-cols-2 sm:grid-cols-3 lg:grid-cols-6`;

// New arrivals: seven smaller cards in one row from 1280px. Narrower screens
// show six, so no row is left with one card. The seven sit closer together
// (the ! overrides the usual gap), so a long price fits beside its button.
const newArrivalsGridStyles =
  `${productGridStyles} xl:grid-cols-7 xl:gap-2.5! max-xl:*:nth-7:hidden`;

// Stores: the first four on phones and tablets, all five from 1024px. "View
// all stores" shows every store, five to a row.
const featuredStoresGridStyles =
  `${cardGapStyles} grid-cols-2 lg:grid-cols-5 max-lg:*:nth-5:hidden`;
const allStoresGridStyles = `${cardGapStyles} grid-cols-2 lg:grid-cols-5`;

// Sections a link can jump to stop below the sticky header, which is taller
// below 768px, where the search has its own line.
const jumpTargetStyles = "scroll-mt-52 md:scroll-mt-44";

const sectionIconStyles = "size-6";

// "Show all of Ghana": a white pill with a light edge.
const resetButtonStyles =
  "inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-surface px-4 " +
  "text-sm font-semibold text-primary hover:bg-primary-soft";

const emptyMessageStyles =
  "rounded-xl border border-border bg-surface p-6 text-sm text-muted-foreground";

// ── Today's deals rotation ───────────────────────────────────

// Today's number, counted in whole days since 1 January 1970 (UTC). Ghana
// uses UTC all year, so the row changes at midnight in Ghana.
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

/** The same products with each shop's first one in front, then each shop's
    second, and so on, so a shop with many deals doesn't crowd out the others. */
function shopsTakingTurns(products: HomeProduct[]): HomeProduct[] {
  const withTurns = products.map((product, index) => {
    const earlier = products.slice(0, index);
    const turn = earlier.filter((other) => other.vendorSlug === product.vendorSlug).length;
    return { product, turn };
  });
  return withTurns.sort((a, b) => a.turn - b.turn).map(({ product }) => product);
}

/** The discounted products in stock, biggest discount first. Each day the
    list starts one product further along and wraps round, so a longer list
    shows different deals each day. */
function dealsForDay(products: HomeProduct[], day: number): HomeProduct[] {
  const deals = products
    .filter((product) => product.discountPercent !== undefined && product.inStock)
    .sort((a, b) => (b.discountPercent ?? 0) - (a.discountPercent ?? 0));
  if (deals.length <= dealsLimit) {
    return deals;
  }
  const start = day % deals.length;
  const fromToday = [...deals.slice(start), ...deals.slice(0, start)];
  return shopsTakingTurns(fromToday).slice(0, dealsLimit);
}

// ── Rows of cards ────────────────────────────────────────────

function ProductGrid({ products, className }: { products: HomeProduct[]; className: string }) {
  return (
    <div className={className}>
      {products.map((product) => <HomeProductCard key={product.id} product={product} />)}
    </div>
  );
}

function StoreGrid({ stores, className }: { stores: HomeBusinessCard[]; className: string }) {
  return (
    <div className={className}>
      {stores.map((store) => <MarketplaceBusinessCard key={store.id} business={store} />)}
    </div>
  );
}

export function MarketplaceClient({
  featuredBusinesses,
  moreBusinesses,
  categoryBoxes,
  madeInGhana,
  lowPriceProducts,
  trendingProducts,
  newArrivals,
  products,
  shops,
}: MarketplaceClientProps) {
  const router = useRouter();
  const [selectedLocation, setSelectedLocation] = useState<string>(allOfGhana);
  const [showAllStores, setShowAllStores] = useState(false);
  const { bag, openBag, cartWindow } = useMarketplaceBag(shops);
  const day = useSyncExternalStore(subscribeToMarketplaceDay, readMarketplaceDay, readInitialMarketplaceDay);

  const allStores = [...featuredBusinesses, ...moreBusinesses];
  const deals = dealsForDay(products, day);

  let shownStores = featuredBusinesses;
  let storesGridStyles = featuredStoresGridStyles;
  let storesAction = "View all";
  if (showAllStores) {
    shownStores = allStores;
    storesGridStyles = allStoresGridStyles;
    storesAction = "Show fewer";
  }

  // The rows change with the location, so jump back to the top to show them.
  function chooseLocation(location: string) {
    setSelectedLocation(location);
    window.scrollTo({ top: 0 });
  }

  let content = (
    <PageContainer className={pageStyles}>
      <div className={heroGroupStyles}>
        <MarketplaceHeroBanner />
        <MarketplaceTrustStrip />
      </div>

      <section id="shop-by-category" aria-label="Shop by category" className={jumpTargetStyles}>
        <MarketplaceCategoryBoxes boxes={categoryBoxes} />
      </section>

      <section aria-labelledby="deals-heading">
        <MarketplaceSectionHeader
          id="deals-heading"
          look="bar"
          icon={<Zap aria-hidden="true" className={`${sectionIconStyles} fill-current`} />}
          title="Today's deals"
          description="Limited-time offers from local sellers"
          actionLabel="View all"
          actionSubject="deals"
          actionHref={marketplaceDealsHref}
        />
        <ProductGrid products={deals} className={productGridStyles} />
      </section>

      <MarketplacePromoBanners />

      <section id="trending-products" aria-labelledby="trending-heading" className={jumpTargetStyles}>
        <MarketplaceSectionHeader
          id="trending-heading"
          icon={<TrendingUp aria-hidden="true" className={sectionIconStyles} />}
          title="Trending products"
          description="Popular picks from shoppers across Ghana."
          actionLabel="View all"
          actionSubject="trending"
          actionHref={marketplacePageHref}
        />
        <ProductGrid products={trendingProducts} className={productGridStyles} />
      </section>

      {madeInGhana !== undefined && <MarketplaceMadeInGhana feature={madeInGhana} />}

      <section id="featured-businesses" aria-labelledby="stores-heading" className={jumpTargetStyles}>
        <MarketplaceSectionHeader
          id="stores-heading"
          icon={<Tag aria-hidden="true" className={`${sectionIconStyles} -scale-x-100`} />}
          title="Featured stores"
          description="Trusted independent businesses on Dwadie."
          actionLabel={storesAction}
          actionSubject="stores"
          onActionClick={() => setShowAllStores(!showAllStores)}
        />
        <StoreGrid stores={shownStores} className={storesGridStyles} />
      </section>

      {lowPriceProducts.length > 0 && <MarketplaceLowPrices products={lowPriceProducts} />}

      <section id="new-arrivals" aria-labelledby="new-arrivals-heading" className={jumpTargetStyles}>
        <MarketplaceSectionHeader
          id="new-arrivals-heading"
          icon={<Package aria-hidden="true" className={sectionIconStyles} />}
          title="New arrivals"
          description="Recently added products from local businesses."
          actionLabel="View all"
          actionSubject="new arrivals"
          actionHref={marketplacePageHref}
        />
        <ProductGrid products={newArrivals} className={newArrivalsGridStyles} />
      </section>

      <section aria-labelledby="towns-heading">
        <MarketplaceSectionHeader
          id="towns-heading"
          icon={<MapPin aria-hidden="true" className={sectionIconStyles} />}
          title="Shop by town"
          description="See the stores near you, or far from you."
        />
        <MarketplaceTowns stores={allStores} onChoose={chooseLocation} />
      </section>

      <MarketplaceSellerBanner />
    </PageContainer>
  );

  if (selectedLocation !== allOfGhana) {
    const localStores = allStores.filter((store) => store.location === selectedLocation);
    const localProducts = products.filter((product) => product.location === selectedLocation);

    content = (
      <PageContainer className="space-y-10 pt-8 pb-14 lg:space-y-14 lg:pt-10 lg:pb-20">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
          <h1 className="font-heading text-2xl font-extrabold tracking-tight text-forest">
            Shops in {selectedLocation}
          </h1>
          <button type="button" onClick={() => chooseLocation(allOfGhana)} className={resetButtonStyles}>
            <RotateCcw aria-hidden="true" className="size-4" /> Show all of Ghana
          </button>
        </div>
        {localStores.length > 0 && (
          <section aria-labelledby="local-stores-heading">
            <MarketplaceSectionHeader id="local-stores-heading" title="Stores" />
            <StoreGrid stores={localStores} className={allStoresGridStyles} />
          </section>
        )}
        {localProducts.length > 0 && (
          <section aria-labelledby="local-products-heading">
            <MarketplaceSectionHeader id="local-products-heading" title="Products" />
            <ProductGrid products={localProducts} className={productGridStyles} />
          </section>
        )}
        {localStores.length === 0 && localProducts.length === 0 && (
          <p className={emptyMessageStyles}>No shops here yet. Try another place.</p>
        )}
      </PageContainer>
    );
  }

  return (
    <div className="flex min-h-full flex-col bg-surface">
      <MarketplaceHeader
        selectedLocation={selectedLocation}
        onLocationChange={chooseLocation}
        bagCount={bag.itemCount}
        onOpenBag={openBag}
      >
        <MarketplaceCategoryBar
          selectedCategory="All"
          onSelectCategory={(category) => router.push(marketplaceCategoryHref(category))}
        />
      </MarketplaceHeader>

      <main className="flex-1">{content}</main>

      <MarketplaceFooter />
      <MarketplaceCartWindow {...cartWindow} />
    </div>
  );
}
