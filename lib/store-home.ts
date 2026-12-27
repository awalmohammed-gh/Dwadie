import { discountPercentage } from "@/components/marketplace/DiscountBadge";
import type { StoreCategoryLink, StoreProductCard } from "@/lib/types";

// The rows that make a store's homepage feel like a marketplace (17.33):
// departments with their products, deals, and low prices. Any template can
// use them; the Tech template is the first.
//
// Everything is worked out from the store's own products and prices. A row
// without enough products is left out, so a small shop never looks half
// empty.

// ── Departments ──────────────────────────────────────────────

export type StoreDepartment = {
  category: StoreCategoryLink;
  cards: StoreProductCard[];
};

/** Each category with its first products, those in stock first. */
export function storeDepartments(
  categories: StoreCategoryLink[],
  cards: StoreProductCard[],
  mostProducts: number,
): StoreDepartment[] {
  return categories.map((category) => {
    const inCategory = cards.filter((card) => card.category === category.name);
    const inStock = inCategory.filter((card) => !card.outOfStock);
    const soldOut = inCategory.filter((card) => card.outOfStock);
    return { category, cards: [...inStock, ...soldOut].slice(0, mostProducts) };
  });
}

// ── Deals ────────────────────────────────────────────────────

/** Products in stock with a real discount, the largest discount first. */
export function storeDeals(cards: StoreProductCard[]): StoreProductCard[] {
  function discountOf(card: StoreProductCard): number {
    return discountPercentage(card.originalPrice, card.price);
  }

  return cards
    .filter((card) => !card.outOfStock && discountOf(card) >= 1)
    .sort((first, second) => discountOf(second) - discountOf(first));
}

// ── Low prices ───────────────────────────────────────────────

export type StoreLowPrices = {
  /** Every product shown costs less than this, in cedis. */
  limit: number;
  cards: StoreProductCard[];
};

const priceLimits = [50, 100, 200, 300, 500, 1000, 2000, 5000];
const fewestLowPrices = 4;
const mostLowPrices = 8;

/** The store's cheapest products, under the lowest round price that at least
    four of them are below. Undefined when there are too few, or when the row
    would only repeat the whole shop. */
export function storeLowPrices(cards: StoreProductCard[]): StoreLowPrices | undefined {
  const inStock = cards.filter((card) => !card.outOfStock);

  for (const limit of priceLimits) {
    const cheaper = inStock.filter((card) => card.price < limit);
    if (cheaper.length === inStock.length) {
      return undefined;
    }
    if (cheaper.length >= fewestLowPrices) {
      const cheapestFirst = cheaper.sort((first, second) => first.price - second.price);
      return { limit, cards: cheapestFirst.slice(0, mostLowPrices) };
    }
  }
  return undefined;
}

// ── More products ────────────────────────────────────────────

const fewestMoreProducts = 4;
const mostMoreProducts = 8;

/** Products the homepage's main row leaves out, when there are enough of
    them for a row of their own. */
export function moreStoreProducts(
  cards: StoreProductCard[],
  alreadyShown: StoreProductCard[],
): StoreProductCard[] {
  const shownSlugs = alreadyShown.map((card) => card.slug);
  const others = cards.filter((card) => !shownSlugs.includes(card.slug));
  if (others.length < fewestMoreProducts) {
    return [];
  }
  return others.slice(0, mostMoreProducts);
}
