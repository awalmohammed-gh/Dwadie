"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MarketplaceCartWindow } from "@/app/_components/MarketplaceCartWindow";
import { MarketplaceCategoryBar } from "@/app/_components/MarketplaceCategoryBar";
import { MarketplaceFooter } from "@/app/_components/MarketplaceFooter";
import { MarketplaceHeader } from "@/app/_components/MarketplaceHeader";
import { MarketplaceProductCard } from "@/app/_components/MarketplaceProductCard";
import { useMarketplaceBag } from "@/app/_components/useMarketplaceBag";
import { PageContainer } from "@/components/layout/PageContainer";
import { MobileBottomNavigation } from "@/components/marketplace/MobileBottomNavigation";
import { allOfGhana } from "@/lib/locations";
import { marketplaceCategoryHref, marketplacePageHref } from "@/lib/marketplace";
import type { CartShop, HomeCategoryId, HomeProduct } from "@/lib/types";
import { readServerWishlists, readWishlists, subscribeToWishlists } from "@/lib/wishlist-store";

// The Favorites page: the saved products as catalog cards, so they can go
// straight in the bag. Taking a heart off removes the card.
//
// Client Component: the saved products are in the shopper's browser.

type FavoritesViewProps = {
  /** Every product on the marketplace. */
  products: HomeProduct[];
  /** Every store, to name and send the bag's orders (cartShops). */
  shops: CartShop[];
};

// ── Styles ───────────────────────────────────────────────────

// 2 columns on phones, 3 from 640px, 5 from 1024px.
const gridStyles = "mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5";

const emptyBoxStyles = "mt-5 rounded-xl bg-sand px-5 py-10 text-center";

const browseLinkStyles =
  "mt-4 inline-flex min-h-11 items-center rounded-full bg-forest px-6 " +
  "text-sm font-bold text-surface hover:bg-primary-hover";

export function FavoritesView({ products, shops }: FavoritesViewProps) {
  const router = useRouter();
  const [location, setLocation] = useState<string>(allOfGhana);
  const { bag, openBag, cartWindow } = useMarketplaceBag(shops);
  const wishlists = useSyncExternalStore(subscribeToWishlists, readWishlists, readServerWishlists);

  function openCategory(category: HomeCategoryId) {
    router.push(marketplaceCategoryHref(category));
  }

  const saved = products.filter((product) =>
    wishlists[product.vendorSlug]?.includes(product.productSlug),
  );
  let shown = saved;
  if (location !== allOfGhana) {
    shown = saved.filter((product) => product.location === location);
  }

  let emptyMessage = "Tap the heart on a product to save it here.";
  if (saved.length > 0) {
    emptyMessage = `None of your favorites are from ${location}.`;
  }

  return (
    <div className="flex min-h-full flex-1 flex-col bg-surface">
      <MarketplaceHeader
        selectedLocation={location}
        onLocationChange={setLocation}
        bagCount={bag.itemCount}
        onOpenBag={openBag}
      >
        <MarketplaceCategoryBar selectedCategory="All" onSelectCategory={openCategory} />
      </MarketplaceHeader>

      <main className="flex-1">
        <PageContainer className="py-7 lg:py-9">
          <h1 className="font-heading text-2xl font-extrabold tracking-tight text-forest sm:text-[2rem]">
            Your favorites
          </h1>
          {shown.length > 0 && (
            <div className={gridStyles}>
              {shown.map((product) => (
                <MarketplaceProductCard key={product.id} product={{ ...product, town: product.location }} onAddToBag={bag.addItem} />
              ))}
            </div>
          )}
          {shown.length === 0 && (
            <div className={emptyBoxStyles}>
              <p className="text-base text-foreground">{emptyMessage}</p>
              <Link href={marketplacePageHref} className={browseLinkStyles}>Browse products</Link>
            </div>
          )}
        </PageContainer>
      </main>

      <MarketplaceFooter />
      <MobileBottomNavigation
        activeItem="wishlist"
        cartCount={bag.itemCount}
        onOpenCart={openBag}
        onSelectCategory={openCategory}
      />
      <MarketplaceCartWindow {...cartWindow} />
    </div>
  );
}
