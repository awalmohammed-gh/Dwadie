"use client";

// The marketplace bag, shared by every marketplace page (homepage, catalog,
// product page): the shopper's saved cart from every store (useAllCarts),
// and whether the cart window that shows it is open. The stores' own pages use
// the same carts, so the bag is never lost on a reload.

import { useState } from "react";
import { useAllCarts } from "@/components/cart/useCart";
import type { CartShop } from "@/lib/types";

export function useMarketplaceBag(shops: CartShop[]) {
  const [open, setOpen] = useState(false);
  const bag = useAllCarts(shops);

  return {
    bag,
    openBag: () => setOpen(true),
    /** Everything MarketplaceCartWindow needs. */
    cartWindow: { open, bag, onClose: () => setOpen(false) },
  };
}
