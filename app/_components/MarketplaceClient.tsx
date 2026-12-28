"use client";

// The marketplace homepage (/), as redesigned in 17.63. The page file (app/page.tsx) builds every row on the server from
// the stores' own data (lib/marketplace-listings.ts) and hands them in; this
// component runs in the browser because it keeps the shopper's choices: the
// delivery location, the cart and whether every store is showing.
//
// Choosing a location swaps the rows for the stores and products there.
// Categories open the marketplace page.

import { useState } from "react";
import { useRouter } from "next/navigation";
import { PageContainer } from "@/components/layout/PageContainer";
import { MobileBottomNavigation } from "@/components/marketplace/MobileBottomNavigation";
import { allOfGhana } from "@/lib/locations";
import {
  lowPriceLimit,
  lowPricesHref,
  marketplaceCategoryHref,
  marketplaceDealsHref,
  marketplacePageHref,
} from "@/lib/marketplace";
import type { HomeProductRows } from "@/lib/marketplace-listings";
import type { CartShop, HomeBusinessCard, HomeCategoryId, HomeProduct, QuickAdd } from "@/lib/types";
import { HomeProductCard } from "./HomeProductCard";
import { MarketplaceBusinessCard } from "./MarketplaceBusinessCard";
import { MarketplaceCartWindow } from "./MarketplaceCartWindow";
import { MarketplaceCategories } from "./MarketplaceCategories";
import { MarketplaceCategoryBar } from "./MarketplaceCategoryBar";
import { MarketplaceDepartment } from "./MarketplaceDepartment";
import { MarketplaceFooter } from "./MarketplaceFooter";
import { MarketplaceHeader } from "./MarketplaceHeader";
import { MarketplaceHeroSlides } from "./MarketplaceHeroSlides";
import { MarketplaceSectionHeader } from "./MarketplaceSectionHeader";
import { MarketplaceSellerBanner } from "./MarketplaceSellerBanner";
import { MarketplaceTowns } from "./MarketplaceTowns";
import { MarketplaceTrustStrip } from "./MarketplaceTrustStrip";
import { ProductCarousel } from "./ProductCarousel";
import { useMarketplaceBag } from "./useMarketplaceBag";

type MarketplaceClientProps = {
  /** Every store, the featured ones first. */
  stores: HomeBusinessCard[];
  /** The rows of products. No product is in two of them. */
  rows: HomeProductRows;
  /** Every product on the marketplace, for a location. */
  products: HomeProduct[];
  /** Every store, to name and send the cart's orders (cartShops). */
  shops: CartShop[];
};

/** How many stores "Featured Stores" shows on laptops. Phones and
    tablets slide through all of them. */
const featuredStoreCount = 4;

// ── Styles ───────────────────────────────────────────────────

// Space between the sections: 44px on phones, 56px from 1024px.
const pageStyles = "space-y-11 pt-5 pb-14 lg:space-y-14 lg:pt-8 lg:pb-20";

// Space inside a grid of cards, the same for products and stores.
const cardGapStyles = "mt-4 grid gap-x-3 gap-y-8 lg:mt-5 lg:gap-x-5";

// Products in a chosen place: 2 columns on phones, 3 from 640px, 6 from 1024px.
const productGridStyles = `${cardGapStyles} grid-cols-2 sm:grid-cols-3 lg:grid-cols-6`;
// Stores: one under another on phones, 2 columns from 640px, 4 from 1024px.
const storeGridStyles = `${cardGapStyles} sm:grid-cols-2 lg:grid-cols-4`;

// Sections a link can jump to stop below the sticky header, which is shorter
// on phones.
const jumpTargetStyles = "scroll-mt-34 md:scroll-mt-46";

// "Show all of Ghana": a white button with a light edge.
const resetButtonStyles =
  "inline-flex min-h-11 items-center rounded-md border border-forest/45 bg-surface px-4 " +
  "text-sm font-semibold text-forest hover:border-forest hover:bg-primary-soft";

function StoreCards({ stores }: { stores: HomeBusinessCard[] }) {
  return stores.map((store) => <MarketplaceBusinessCard key={store.id} business={store} />);
}

type ProductRowProps = {
  /** The section's address on the page, e.g. "best-sellers". */
  id: string;
  title: string;
  /** The end of "See all ..." and where it leads. */
  seeAll: { subject: string; href: string };
  products: HomeProduct[];
  onAddToCart: (quickAdd: QuickAdd) => void;
};

/** A heading and one row of products to slide through. Nothing without
    products. */
function ProductRow({ id, title, seeAll, products, onAddToCart }: ProductRowProps) {
  if (products.length === 0) {
    return null;
  }

  return (
    <section id={id} aria-labelledby={`${id}-heading`} className={jumpTargetStyles}>
      <MarketplaceSectionHeader
        id={`${id}-heading`}
        title={title}
        actionLabel="See all"
        actionSubject={seeAll.subject}
        actionHref={seeAll.href}
      />
      <ProductCarousel subject={title.toLowerCase()}>
        {products.map((product) => (
          <li key={product.id} className="min-w-0">
            <HomeProductCard product={product} onAddToCart={onAddToCart} />
          </li>
        ))}
      </ProductCarousel>
    </section>
  );
}

export function MarketplaceClient({
  stores,
  rows,
  products,
  shops,
}: MarketplaceClientProps) {
  const router = useRouter();
  const [selectedLocation, setSelectedLocation] = useState<string>(allOfGhana);
  const [showAllStores, setShowAllStores] = useState(false);
  const { bag, openBag, cartWindow } = useMarketplaceBag(shops);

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
        <MarketplaceHeroSlides />
        <MarketplaceTrustStrip />
      </div>

      <section id="shop-by-category" aria-labelledby="categories-heading" className={jumpTargetStyles}>
        <MarketplaceCategories />
      </section>

      <ProductRow
        id="deals"
        title="Today's Deals"
        seeAll={{ subject: "deals", href: marketplaceDealsHref }}
        products={rows.deals}
        onAddToCart={bag.addItem}
      />

      <ProductRow
        id="best-sellers"
        title="Best Sellers"
        seeAll={{ subject: "products", href: marketplacePageHref }}
        products={rows.bestSellers}
        onAddToCart={bag.addItem}
      />

      <section id="featured-businesses" aria-labelledby="stores-heading" className={jumpTargetStyles}>
        <MarketplaceSectionHeader
          id="stores-heading"
          title="Featured Stores"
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

      {rows.fashion.length > 0 && (
        <MarketplaceDepartment
          category="Fashion"
          photo="/images/marketplace/fashion-edit.webp"
          photoPosition="object-[92%_50%]"
          products={rows.fashion}
          onAddToCart={bag.addItem}
        />
      )}
      {rows.electronics.length > 0 && (
        <MarketplaceDepartment
          category="Electronics"
          photo="/images/marketplace/electronics-desk.webp"
          photoPosition="object-[50%_50%]"
          products={rows.electronics}
          onAddToCart={bag.addItem}
        />
      )}

      <ProductRow
        id="low-prices"
        title={`Under GH₵${lowPriceLimit}`}
        seeAll={{ subject: `under GH₵${lowPriceLimit}`, href: lowPricesHref }}
        products={rows.lowPrices}
        onAddToCart={bag.addItem}
      />

      <ProductRow
        id="new-arrivals"
        title="New Arrivals"
        seeAll={{ subject: "products", href: marketplacePageHref }}
        products={rows.newArrivals}
        onAddToCart={bag.addItem}
      />

      <section aria-labelledby="towns-heading">
        <MarketplaceSectionHeader id="towns-heading" title="Shop by town" />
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
          <h1 className="font-heading text-2xl font-bold tracking-tight text-foreground">
            Shops in {selectedLocation}
          </h1>
          <button type="button" onClick={() => chooseLocation(allOfGhana)} className={resetButtonStyles}>
            Show all of Ghana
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
          <p className="text-[15px] text-muted-foreground">No shops here yet. Try another place.</p>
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
