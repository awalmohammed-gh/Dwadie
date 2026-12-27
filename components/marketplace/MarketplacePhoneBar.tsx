"use client";

import { useRouter } from "next/navigation";
import { MarketplaceCartWindow } from "@/app/_components/MarketplaceCartWindow";
import { useMarketplaceBag } from "@/app/_components/useMarketplaceBag";
import {
  MobileBottomNavigation,
  type BottomNavigationItem,
} from "@/components/marketplace/MobileBottomNavigation";
import { marketplaceCategoryHref } from "@/lib/marketplace";
import type { CartShop } from "@/lib/types";

// The phone's bottom bar with its own cart window (17.53), for pages that don't
// have the marketplace's cart: Account's, and a page that is still loading.

type MarketplacePhoneBarProps = {
  shops: CartShop[];
  activeItem?: BottomNavigationItem;
};

export function MarketplacePhoneBar({ shops, activeItem }: MarketplacePhoneBarProps) {
  const router = useRouter();
  const { bag, openBag, cartWindow } = useMarketplaceBag(shops);

  return (
    <>
      <MobileBottomNavigation
        activeItem={activeItem}
        cartCount={bag.itemCount}
        onOpenCart={openBag}
        onSelectCategory={(category) => router.push(marketplaceCategoryHref(category))}
      />
      <MarketplaceCartWindow {...cartWindow} />
    </>
  );
}
