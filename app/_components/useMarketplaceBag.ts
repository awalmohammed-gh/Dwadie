"use client";

// The marketplace bag, shared by every marketplace page (homepage, catalog,
// product page): the shopper's saved cart from every store (useAllCarts),
// and whether the cart window that shows it is open. The stores' own pages use
// the same carts, so the bag is never lost on a reload.
//
// The window is for phones and tablets. From 1024px "Cart" links to the cart
// page instead (17.43).

import { useEffect, useState } from "react";
import { useAllCarts } from "@/components/cart/useCart";
import type { CartShop } from "@/lib/types";

export function useMarketplaceBag(shops: CartShop[]) {
  const [open, setOpen] = useState(false);
  const bag = useAllCarts(shops);

  // A tablet turned on its side can pass 1024px (Tailwind's lg) while the
  // window is open, so it closes there.
  useEffect(() => {
    const laptopWidth = window.matchMedia("(min-width: 64rem)");
    function closeOnLaptops() {
      if (laptopWidth.matches) {
        setOpen(false);
      }
    }
    laptopWidth.addEventListener("change", closeOnLaptops);
    return () => laptopWidth.removeEventListener("change", closeOnLaptops);
  }, []);

  return {
    bag,
    openBag: () => setOpen(true),
    /** Everything MarketplaceCartWindow needs. */
    cartWindow: { open, bag, onClose: () => setOpen(false) },
  };
}
