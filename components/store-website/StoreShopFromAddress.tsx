"use client";

import { Suspense, useState, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
import {
  activeFilterCount,
  chosenShopCards,
  everyProduct,
  readShopChoices,
  shopChoicesHref,
  shopPage,
  type ShopChoices,
} from "@/lib/store-shop";
import type { StoreProductCard } from "@/lib/types";

// What a shop page does, without how it looks: it reads the filters, the order
// and the page from the address (lib/store-shop.ts), finds the products that
// fit, and writes the address again when the shopper changes something.
// BeautyShop, FragranceShop, BoutiqueShop and TechShop share it.
//
// Client Component: it reads and changes the address.

export type StoreShopState = {
  choices: ShopChoices;
  /** Changes some choices and goes back to the first page. */
  change: (changed: Partial<ShopChoices>) => void;
  /** Every product again, in the order and view chosen before. */
  clearFilters: () => void;
  /** The products that fit, and the page of them being shown. */
  chosen: StoreProductCard[];
  shown: ReturnType<typeof shopPage>;
  filterCount: number;
};

type StoreShopFromAddressProps = {
  /** Every product of the page, before the filters. */
  cards: StoreProductCard[];
  /** The page's address without any choices. */
  pageHref: string;
  /** How many products one page shows. Leave out for eight. */
  perPage?: number;
  /** Draws the page. */
  children: (shop: StoreShopState) => ReactNode;
};

export function StoreShopFromAddress(props: StoreShopFromAddressProps) {
  // Until the address is read, everything shows in the store's own order.
  return (
    <Suspense fallback={props.children(shopState(props, everyProduct, () => {}))}>
      <ShopWithAddress {...props} />
    </Suspense>
  );
}

function ShopWithAddress(props: StoreShopFromAddressProps) {
  const address = useSearchParams().toString();

  // The address follows a moment after a choice, so the choice itself is shown
  // until it does: a ticked box never flickers. Once the address has changed,
  // whoever changed it, it is right again.
  const [lastAddress, setLastAddress] = useState(address);
  const [justChosen, setJustChosen] = useState<ShopChoices>();
  if (address !== lastAddress) {
    setLastAddress(address);
    setJustChosen(undefined);
  }

  const choices = justChosen ?? readShopChoices(new URLSearchParams(address));
  return props.children(shopState(props, choices, setJustChosen));
}

function shopState(
  { cards, pageHref, perPage }: StoreShopFromAddressProps,
  choices: ShopChoices,
  onChoose: (choices: ShopChoices) => void,
): StoreShopState {
  // The address changes at once, without loading the page again. Next.js
  // gives the new one to useSearchParams.
  function change(changed: Partial<ShopChoices>) {
    const nextChoices = { ...choices, page: 1, ...changed };
    onChoose(nextChoices);
    window.history.replaceState(null, "", shopChoicesHref(pageHref, nextChoices));
  }

  const chosen = chosenShopCards(cards, choices);
  return {
    choices,
    change,
    clearFilters: () => change({ ...everyProduct, sort: choices.sort, view: choices.view }),
    chosen,
    shown: shopPage(chosen, choices.page, perPage),
    filterCount: activeFilterCount(choices),
  };
}
