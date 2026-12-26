"use client";

// The marketplace bag, shared by every marketplace page (homepage, catalog,
// product page). The items live in this file, outside React, so they stay
// put while the shopper moves between those pages. A full reload empties the
// bag: there is no saved bag yet.
//
// useSyncExternalStore lets each page read the items and re-render when they
// change. On the server the bag is always empty, so the first render in the
// browser matches the server's HTML.

import { useState, useSyncExternalStore } from "react";
import type { MarketplaceCardProduct } from "@/lib/types";

export type MarketplaceBagEntry = { product: MarketplaceCardProduct; quantity: number };

const emptyBag: MarketplaceBagEntry[] = [];
const listeners = new Set<() => void>();
let bagItems = emptyBag;

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

function publish(items: MarketplaceBagEntry[]) {
  bagItems = items;
  listeners.forEach((listener) => listener());
}

function readBag() {
  return bagItems;
}

function readServerBag() {
  return emptyBag;
}

export function useMarketplaceBag() {
  const [open, setOpen] = useState(false);
  const items = useSyncExternalStore(subscribe, readBag, readServerBag);

  function updateQuantity(productId: string, delta: number) {
    publish(bagItems.map((entry) => entry.product.id === productId
      ? { ...entry, quantity: entry.quantity + delta }
      : entry).filter((entry) => entry.quantity > 0));
  }

  function addToBag(product: MarketplaceCardProduct, quantity = 1) {
    if (!product.inStock || !Number.isInteger(quantity) || quantity < 1) return;
    if (bagItems.some((entry) => entry.product.id === product.id)) {
      updateQuantity(product.id, quantity);
    } else {
      publish([...bagItems, { product, quantity }]);
    }
  }

  return {
    addToBag,
    bagCount: items.reduce((count, item) => count + item.quantity, 0),
    openBag: () => setOpen(true),
    drawer: {
      open,
      items,
      onClose: () => setOpen(false),
      onUpdateQuantity: updateQuantity,
      onRemoveItem: (productId: string) => publish(bagItems.filter((entry) => entry.product.id !== productId)),
      onClearBag: () => publish(emptyBag),
    },
  };
}
