"use client";

import { MarketplaceCategoryBar } from "@/app/_components/MarketplaceCategoryBar";
import { MarketplaceHeader } from "@/app/_components/MarketplaceHeader";
import { useMarketplaceBag } from "@/app/_components/useMarketplaceBag";
import { PageContainer } from "@/components/layout/PageContainer";
import type { BottomNavigationItem } from "@/components/marketplace/MobileBottomNavigation";
import { MarketplacePhoneBar } from "@/components/marketplace/MarketplacePhoneBar";
import { allOfGhana } from "@/lib/locations";
import type { CartShop } from "@/lib/types";

// What a marketplace page shows until it is ready (17.53): the real header and
// bottom bar, so they never leave the screen, with pale shapes between them
// where the products will be. Nothing on it can be pressed (inert): the page
// takes its place in a moment.

type MarketplaceLoadingProps = {
  shops: CartShop[];
  /** What is loading, for screen readers, e.g. "Loading products". */
  message: string;
  activeItem?: BottomNavigationItem;
};

const cardCount = 10;
const gridStyles = "mt-6 grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-5 sm:gap-y-10 lg:grid-cols-5";
const shapeStyles = "bg-muted motion-safe:animate-pulse";

function doNothing() {}

export function MarketplaceLoading({ shops, message, activeItem }: MarketplaceLoadingProps) {
  const { bag } = useMarketplaceBag(shops);

  return (
    <>
      <p role="status" className="sr-only">{message}</p>
      <div inert className="flex min-h-dvh flex-col bg-surface">
        <MarketplaceHeader
          selectedLocation={allOfGhana}
          onLocationChange={doNothing}
          bagCount={bag.itemCount}
          onOpenBag={doNothing}
        >
          <MarketplaceCategoryBar selectedCategory="All" onSelectCategory={doNothing} />
        </MarketplaceHeader>

        <PageContainer className="flex-1 py-6">
          <div className={`h-7 w-44 rounded-md ${shapeStyles}`} />
          <div className={gridStyles}>
            {Array.from({ length: cardCount }, (_, index) => (
              <div key={index}>
                <div className={`aspect-square rounded-md ${shapeStyles}`} />
                <div className={`mt-3 h-4 w-4/5 rounded ${shapeStyles}`} />
                <div className={`mt-2 h-4 w-2/5 rounded ${shapeStyles}`} />
              </div>
            ))}
          </div>
        </PageContainer>

        <MarketplacePhoneBar shops={shops} activeItem={activeItem} />
      </div>
    </>
  );
}
