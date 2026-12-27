"use client";

// The marketplace homepage (/), top to bottom as in the owner's design
// (17.42). The page file (app/page.tsx) builds every row on the server from
// the stores' own data (lib/marketplace-listings.ts) and hands them in; this
// component runs in the browser because it keeps the shopper's choices: the
// delivery location, the cart and whether every store is showing.
//
// Choosing a location swaps the rows for the stores and products there.
// Categories open the marketplace page.

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Flame, RotateCcw } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { MobileBottomNavigation } from "@/components/marketplace/MobileBottomNavigation";
import { allOfGhana } from "@/lib/locations";
import {
  lowPriceLimit,
  lowPricesHref,
  marketplaceCategoryHref,
  marketplacePageHref,
} from "@/lib/marketplace";
import type { CartShop, HomeBusinessCard, HomeCategoryBox, HomeCategoryId, HomeProduct } from "@/lib/types";
import { HomeProductCard } from "./HomeProductCard";
import { MarketplaceBusinessCard } from "./MarketplaceBusinessCard";
import { MarketplaceCartWindow } from "./MarketplaceCartWindow";
import { MarketplaceCategoryBar } from "./MarketplaceCategoryBar";
import { MarketplaceDeals } from "./MarketplaceDeals";
import { MarketplaceDirectBanner } from "./MarketplaceDirectBanner";
import { MarketplaceFooter } from "./MarketplaceFooter";
import { MarketplaceHeader } from "./MarketplaceHeader";
import { MarketplaceHeroSlides } from "./MarketplaceHeroSlides";
import { MarketplaceLowPrices } from "./MarketplaceLowPrices";
import { MarketplacePromoBanners } from "./MarketplacePromoBanners";
import { MarketplaceSectionHeader } from "./MarketplaceSectionHeader";
import { MarketplaceSellerBanner } from "./MarketplaceSellerBanner";
import { MarketplaceTowns } from "./MarketplaceTowns";
import { MarketplaceTrustStrip } from "./MarketplaceTrustStrip";
import { ProductCarousel } from "./ProductCarousel";
import { useMarketplaceBag } from "./useMarketplaceBag";

type MarketplaceClientProps = {
  /** Every store, the featured ones first. */
  stores: HomeBusinessCard[];
  categoryBoxes: HomeCategoryBox[];
  bestSellers: HomeProduct[];
  trendingProducts: HomeProduct[];
  /** "Under GH₵100". */
  lowPriceProducts: HomeProduct[];
  newArrivals: HomeProduct[];
  /** Every product on the marketplace, for a location. */
  products: HomeProduct[];
  /** Every store, to name and send the cart's orders (cartShops). */
  shops: CartShop[];
};

/** How many stores "Featured Brand Stores" shows on laptops. Phones and
    tablets slide through all of them. */
const featuredStoreCount = 4;

// ── Styles ───────────────────────────────────────────────────

// Space between the sections: 44px on phones, 56px from 1024px.
const pageStyles = "space-y-11 pt-5 pb-14 lg:space-y-14 lg:pt-8 lg:pb-20";

// Space inside a grid of cards, the same for products and stores.
const cardGapStyles = "mt-5 grid gap-3 lg:gap-5";

// Products in a chosen place: 2 columns on phones, 3 from 640px, 6 from 1024px.
const productGridStyles = `${cardGapStyles} grid-cols-2 sm:grid-cols-3 lg:grid-cols-6`;
// Stores: one under another on phones, 2 columns from 640px, 4 from 1024px.
const storeGridStyles = `${cardGapStyles} sm:grid-cols-2 lg:grid-cols-4`;

// Sections a link can jump to stop below the sticky header, which is shorter
// on phones.
const jumpTargetStyles = "scroll-mt-34 md:scroll-mt-46";

// "Show all of Ghana": a white button with a light edge.
const resetButtonStyles =
  "inline-flex min-h-11 items-center gap-2 rounded-lg border border-border bg-surface px-4 " +
  "text-sm font-semibold text-forest hover:bg-primary-soft";

const emptyMessageStyles =
  "rounded-xl border border-border bg-surface p-6 text-sm text-muted-foreground";

function StoreCards({ stores }: { stores: HomeBusinessCard[] }) {
  return stores.map((store) => <MarketplaceBusinessCard key={store.id} business={store} />);
}

export function MarketplaceClient({
  stores,
  categoryBoxes,
  bestSellers,
  trendingProducts,
  lowPriceProducts,
  newArrivals,
  products,
  shops,
}: MarketplaceClientProps) {
  const router = useRouter();
  const [selectedLocation, setSelectedLocation] = useState<string>(allOfGhana);
  const [showAllStores, setShowAllStores] = useState(false);
  const { bag, openBag, cartWindow } = useMarketplaceBag(shops);

  const techDiscount = categoryBoxes.find(({ category }) => category === "Electronics")?.biggestDiscount;

  function openCategory(category: HomeCategoryId) {
    router.push(marketplaceCategoryHref(category));
  }

  // The rows change with the location, so jump back to the top to show them.
  function chooseLocation(location: string) {
    setSelectedLocation(location);
    window.scrollTo({ top: 0 });
  }

  let content = (
    <PageContainer className={pageStyles}>
      <div className="space-y-5 lg:space-y-9">
        {/* The page's own title. The banner's titles change. */}
        <h1 className="sr-only">Dwadie, Ghana&apos;s marketplace for local sellers</h1>
        <MarketplaceHeroSlides techDiscount={techDiscount} />
        <MarketplaceTrustStrip />
      </div>

      <section id="shop-by-category" aria-labelledby="deals-heading" className={jumpTargetStyles}>
        <MarketplaceDeals boxes={categoryBoxes} />
      </section>

      <section id="best-sellers" aria-labelledby="best-sellers-heading" className={jumpTargetStyles}>
        <MarketplaceSectionHeader
          id="best-sellers-heading"
          icon={<Flame aria-hidden="true" className="size-6 fill-[#f08a24] text-[#e2571f]" />}
          title={<>Top Selling Products <span className="max-sm:sr-only">| Best Sellers</span></>}
          description="Popular picks from stores across Ghana"
          actionLabel="See all"
          actionSubject="best sellers"
          actionHref={marketplacePageHref}
        />
        <ProductCarousel subject="best sellers">
          {bestSellers.map((product) => (
            <li key={product.id}><HomeProductCard product={product} /></li>
          ))}
        </ProductCarousel>
      </section>

      <MarketplacePromoBanners />

      <section id="trending-products" aria-labelledby="trending-heading" className={jumpTargetStyles}>
        <MarketplaceSectionHeader
          id="trending-heading"
          title="Trending Products"
          actionLabel="See all"
          actionSubject="products"
          actionHref={marketplacePageHref}
        />
        <ProductCarousel subject="trending products">
          {trendingProducts.map((product) => (
            <li key={product.id}><HomeProductCard product={product} onAddToCart={bag.addItem} showTown /></li>
          ))}
        </ProductCarousel>
      </section>

      <MarketplaceDirectBanner />

      <section id="featured-businesses" aria-labelledby="stores-heading" className={jumpTargetStyles}>
        <MarketplaceSectionHeader
          id="stores-heading"
          title="Featured Brand Stores"
          actionLabel={showAllStores ? "Show fewer" : "See all"}
          actionSubject="stores"
          onActionClick={() => setShowAllStores(!showAllStores)}
        />
        {showAllStores && (
          <div className={storeGridStyles}><StoreCards stores={stores} /></div>
        )}
        {!showAllStores && (
          <ProductCarousel subject="stores" cards="store">
            {stores.map((store, index) => (
              <li key={store.id} className={index < featuredStoreCount ? "" : "lg:hidden"}><MarketplaceBusinessCard business={store} /></li>
            ))}
          </ProductCarousel>
        )}
      </section>

      {lowPriceProducts.length > 0 && (
        <section aria-labelledby="low-prices-heading">
          <MarketplaceSectionHeader
            id="low-prices-heading"
            title={`Under GH₵${lowPriceLimit}`}
            actionLabel="See all"
            actionSubject={`under GH₵${lowPriceLimit}`}
            actionHref={lowPricesHref}
          />
          <MarketplaceLowPrices products={lowPriceProducts} />
        </section>
      )}

      <section id="new-arrivals" aria-labelledby="new-arrivals-heading" className={jumpTargetStyles}>
        <MarketplaceSectionHeader
          id="new-arrivals-heading"
          title="New Arrivals"
          actionLabel="See all"
          actionSubject="products"
          actionHref={marketplacePageHref}
        />
        <ProductCarousel subject="new arrivals">
          {newArrivals.map((product) => (
            <li key={product.id}><HomeProductCard product={product} onAddToCart={bag.addItem} isNew /></li>
          ))}
        </ProductCarousel>
      </section>

      <section aria-labelledby="towns-heading">
        <MarketplaceSectionHeader id="towns-heading" title="Shop by Region / Town" />
        <MarketplaceTowns stores={stores} onChoose={chooseLocation} />
      </section>

      <MarketplaceSellerBanner />
    </PageContainer>
  );

  if (selectedLocation !== allOfGhana) {
    const localStores = stores.filter((store) => store.location === selectedLocation);
    const localProducts = products.filter((product) => product.location === selectedLocation);

    content = (
      <PageContainer className="space-y-10 pt-8 pb-14 lg:space-y-14 lg:pt-10 lg:pb-20">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
          <h1 className="font-heading text-2xl font-extrabold tracking-tight text-foreground">
            Shops in {selectedLocation}
          </h1>
          <button type="button" onClick={() => chooseLocation(allOfGhana)} className={resetButtonStyles}>
            <RotateCcw aria-hidden="true" className="size-4" /> Show all of Ghana
          </button>
        </div>
        {localStores.length > 0 && (
          <section aria-labelledby="local-stores-heading">
            <MarketplaceSectionHeader id="local-stores-heading" title="Stores" />
            <div className={storeGridStyles}><StoreCards stores={localStores} /></div>
          </section>
        )}
        {localProducts.length > 0 && (
          <section aria-labelledby="local-products-heading">
            <MarketplaceSectionHeader id="local-products-heading" title="Products" />
            <div className={productGridStyles}>
              {localProducts.map((product) => (
                <HomeProductCard key={product.id} product={product} onAddToCart={bag.addItem} />
              ))}
            </div>
          </section>
        )}
        {localStores.length === 0 && localProducts.length === 0 && (
          <p className={emptyMessageStyles}>No shops here yet. Try another place.</p>
        )}
      </PageContainer>
    );
  }

  return (
    <div className="flex min-h-full flex-1 flex-col bg-surface">
      <MarketplaceHeader
        selectedLocation={selectedLocation}
        onLocationChange={chooseLocation}
        bagCount={bag.itemCount}
        onOpenBag={openBag}
      >
        <MarketplaceCategoryBar selectedCategory="All" onSelectCategory={openCategory} />
      </MarketplaceHeader>

      <main className="flex-1">{content}</main>

      <MarketplaceFooter />
      <MobileBottomNavigation
        activeItem="home"
        cartCount={bag.itemCount}
        onOpenCart={openBag}
        onSelectCategory={openCategory}
      />
      <MarketplaceCartWindow {...cartWindow} />
    </div>
  );
}
