import { expect, test } from "@playwright/test";
import { storeCategoryLinks, storeProductCards } from "@/lib/store-catalog";
import {
  moreStoreProducts,
  storeDeals,
  storeDepartments,
  storeLowPrices,
} from "@/lib/store-home";
import { sampleStorefronts } from "@/lib/storefront";
import type { StoreProductCard } from "@/lib/types";

// The marketplace rows on a store's homepage, built from its own products
// (17.33).

function cardsOf(storeSlug: string): StoreProductCard[] {
  const store = sampleStorefronts.find(({ slug }) => slug === storeSlug);
  if (store === undefined) {
    throw new Error(`No sample store called ${storeSlug}`);
  }
  return storeProductCards(store);
}

/** Made-up products, each with only a price that matters. */
function cardsPriced(prices: number[]): StoreProductCard[] {
  const example = cardsOf("kojosgadgets")[0] as StoreProductCard;
  return prices.map((price, index) => ({
    ...example,
    slug: `product-${index}`,
    price,
    originalPrice: undefined,
    outOfStock: false,
  }));
}

test("each department shows only its own products, those in stock first", () => {
  for (const store of sampleStorefronts) {
    const cards = storeProductCards(store);
    for (const department of storeDepartments(storeCategoryLinks(store), cards, 3)) {
      expect(department.cards.length).toBeGreaterThan(0);
      expect(department.cards.length).toBeLessThanOrEqual(3);
      for (const card of department.cards) {
        expect(card.category).toBe(department.category.name);
      }
      const soldOut = department.cards.map(({ outOfStock }) => outOfStock);
      expect(soldOut).toEqual([...soldOut].sort());
    }
  }
});

test("deals are discounted and in stock, the largest discount first", () => {
  const cards = cardsOf("kojosgadgets");
  expect(storeDeals(cards).map(({ slug }) => slug)).toEqual(["wireless-earbuds", "smartwatch"]);

  const soldOut = cards.map((card) => ({ ...card, outOfStock: true }));
  expect(storeDeals(soldOut)).toEqual([]);
});

test("low prices use the lowest round price with four products under it", () => {
  const lowPrices = storeLowPrices(cardsOf("kojosgadgets"));
  expect(lowPrices?.limit).toBe(500);
  expect(lowPrices?.cards.map(({ price }) => price)).toEqual([95, 320, 350, 420]);
});

test("low prices are left out when they would repeat the shop or be too few", () => {
  expect(storeLowPrices(cardsPriced([10, 20, 30, 40, 45]))).toBeUndefined();
  expect(storeLowPrices(cardsPriced([10, 20, 9000]))).toBeUndefined();
  expect(storeLowPrices([])).toBeUndefined();
});

test("more products never repeats the row above, and needs four", () => {
  const cards = cardsPriced([1, 2, 3, 4, 5, 6, 7, 8]);
  const shown = cards.slice(0, 4);
  expect(moreStoreProducts(cards, shown)).toEqual(cards.slice(4));
  expect(moreStoreProducts(cards, cards.slice(0, 5))).toEqual([]);
});
