import { expect, test } from "@playwright/test";
import { formatCedis } from "@/lib/format-price";
import { homeTowns } from "@/lib/marketplace";
import {
  bestSellingHomeProducts,
  featuredBusinessCards,
  featuredCollection,
  homeCategoryBoxes,
  lowPriceHomeProducts,
  marketplaceHomeProducts,
  marketplaceProducts,
  moreBusinessCards,
  newArrivalHomeProducts,
  trendingHomeProducts,
} from "@/lib/marketplace-listings";
import { priceSliderStops } from "@/lib/marketplace-filters";
import { sampleStorefronts } from "@/lib/storefront";

// The marketplace homepage's rows, built from the stores' own products (17.30).

test("the catalog marks the homepage's best sellers and new arrivals, and no others", () => {
  const products = marketplaceProducts();
  const marked = (chosen: typeof products) => chosen.map(({ name }) => name).sort();
  expect(marked(products.filter(({ isBestSeller }) => isBestSeller))).toEqual(
    bestSellingHomeProducts().map(({ name }) => name).sort(),
  );
  expect(marked(products.filter(({ isNewArrival }) => isNewArrival))).toEqual(
    newArrivalHomeProducts().map(({ name }) => name).sort(),
  );
});

test("the catalog's banner shows the basket's own price", () => {
  const basket = marketplaceProducts().find(({ productSlug }) => productSlug === "woven-basket");
  expect(featuredCollection()?.price).toBe(formatCedis(basket?.price ?? 0));
});

test("the price slider reaches the dearest product, and not far past it", () => {
  const products = marketplaceProducts();
  const dearest = Math.max(...products.map(({ price }) => price));
  const stops = priceSliderStops(products);
  expect(stops[0]).toBe(0);
  expect(stops.at(-1)).toBeGreaterThanOrEqual(dearest);
  expect(stops.at(-2)).toBeLessThan(dearest);
});

test("each category card has fours of different products and its own biggest discount", () => {
  const boxes = homeCategoryBoxes();
  expect(boxes).toHaveLength(5);
  for (const { category, products, biggestDiscount } of boxes) {
    expect(products.length).toBeGreaterThanOrEqual(4);
    expect(products.length % 4).toBe(0);
    expect(new Set(products.map(({ id }) => id)).size).toBe(products.length);

    const discounts = marketplaceHomeProducts()
      .filter((product) => product.category === category && product.inStock)
      .map(({ discountPercent }) => discountPercent ?? 0);
    expect(biggestDiscount ?? 0).toBe(Math.max(...discounts));
  }
});

test("the sliding rows have more than the six that show, each product once", () => {
  for (const products of [bestSellingHomeProducts(), trendingHomeProducts(), newArrivalHomeProducts()]) {
    expect(products.length).toBeGreaterThan(6);
    expect(new Set(products.map(({ id }) => id)).size).toBe(products.length);
    for (const { inStock, whatsAppHref } of products) {
      expect(inStock).toBe(true);
      expect(whatsAppHref).toBeDefined();
    }
  }
});

test("Under GH₵100: cheaper than that, lowest first, in stock and no food", () => {
  const products = lowPriceHomeProducts();
  const prices = products.map(({ price }) => Number(price.replace(/[^\d.]/g, "")));
  expect(products).toHaveLength(8);
  expect(Math.max(...prices)).toBeLessThan(100);
  expect(prices).toEqual([...prices].sort((a, b) => a - b));
  for (const product of products) {
    expect(product.inStock).toBe(true);
    expect(["Food & Drinks", "Groceries"]).not.toContain(product.category);
  }
});

test("every store is on the homepage, and every town has its stores", () => {
  const stores = [...featuredBusinessCards(), ...moreBusinessCards()];
  expect(stores.map(({ storeSlug }) => storeSlug).sort()).toEqual(
    sampleStorefronts.map(({ slug }) => slug).sort(),
  );
  const towns = [...new Set(marketplaceHomeProducts().map(({ location }) => location))];
  expect(homeTowns.map(({ name }) => name).sort()).toEqual(towns.sort());
});
