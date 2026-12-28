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
const gridStyles = "mt-6 grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-10 lg:grid-cols-5";

const emptyStyles = "py-10 sm:py-14";

const browseLinkStyles =
  "mt-4 inline-flex min-h-11 items-center rounded-md bg-forest px-5 " +
  "text-sm font-semibold text-surface hover:bg-primary-hover";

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
          <h1 className="font-heading text-2xl font-bold tracking-[-0.015em] text-foreground sm:text-[1.75rem]">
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
            <div className={emptyStyles}>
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
