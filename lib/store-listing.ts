import { discountPercentage } from "@/components/marketplace/DiscountBadge";
import type { ProductSort, SearchableStoreProduct, StoreProductCard } from "@/lib/types";

// Sorting and searching a store website's product cards (Phase 16, 16.21
// and 16.24). Kept apart from lib/store-catalog.ts on purpose: it imports
// no store data, so the pages that run in the browser can use it without
// carrying every store's products along.

function discountOf(card: StoreProductCard): number {
  return discountPercentage(card.originalPrice, card.price);
}

/** The cards in the chosen order (the marketplace's sorting choices,
    4.21). "recommended" keeps the store's own order. A copy is sorted, so
    the list passed in never changes. */
export function sortStoreProductCards(
  cards: StoreProductCard[],
  sort: ProductSort,
): StoreProductCard[] {
  const sorted = [...cards];
  if (sort === "price-low-high") {
    sorted.sort((first, second) => first.price - second.price);
  }
  if (sort === "price-high-low") {
    sorted.sort((first, second) => second.price - first.price);
  }
  if (sort === "highest-discount") {
    sorted.sort((first, second) => discountOf(second) - discountOf(first));
  }
  return sorted;
}

/** The cards whose words contain the search words, ignoring capitals and
    outer spaces: the same rule as the store page's search. No words
    match nothing, so the search page can ask for some. */
export function matchingCards(
  products: SearchableStoreProduct[],
  query: string,
): StoreProductCard[] {
  const words = query.trim().toLowerCase();
  if (words === "") {
    return [];
  }
  return products
    .filter((product) => product.searchText.includes(words))
    .map((product) => product.card);
}
