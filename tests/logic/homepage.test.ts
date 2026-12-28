import { expect, test } from "@playwright/test";
import { homeCategories, homeTowns } from "@/lib/marketplace";
import {
  featuredBusinessCards,
  homeProductRows,
  marketplaceHomeProducts,
  marketplaceProducts,
  moreBusinessCards,
} from "@/lib/marketplace-listings";
import { priceSliderStops } from "@/lib/marketplace-filters";
import { sampleStorefronts } from "@/lib/storefront";

// The marketplace homepage's rows, built from the stores' own products (17.30, 17.63).

const rows = homeProductRows();

test("the catalog marks the homepage's best sellers and new arrivals, and no others", () => {
  const products = marketplaceProducts();
  const marked = (chosen: typeof products) => chosen.map(({ name }) => name).sort();
  expect(marked(products.filter(({ isBestSeller }) => isBestSeller))).toEqual(
    rows.bestSellers.map(({ name }) => name).sort(),
  );
  expect(marked(products.filter(({ isNewArrival }) => isNewArrival))).toEqual(
    rows.newArrivals.map(({ name }) => name).sort(),
  );
});

test("the price slider reaches the dearest product, and not far past it", () => {
  const products = marketplaceProducts();
  const dearest = Math.max(...products.map(({ price }) => price));
  const stops = priceSliderStops(products);
  expect(stops[0]).toBe(0);
  expect(stops.at(-1)).toBeGreaterThanOrEqual(dearest);
  expect(stops.at(-2)).toBeLessThan(dearest);
});

test("no product is in two rows, and everything in them can be bought", () => {
  const products = Object.values(rows).flat();
  expect(new Set(products.map(({ id }) => id)).size).toBe(products.length);
  for (const { inStock, quickAdd, whatsAppHref } of products) {
    expect(inStock).toBe(true);
    expect(quickAdd ?? whatsAppHref).toBeDefined();
  }
});

test("Today's Deals: only reduced products, the biggest discount first, at most two from a store", () => {
  const discounts = rows.deals.map(({ discountPercent }) => discountPercent ?? 0);
  expect(discounts.length).toBeGreaterThan(6);
  expect(Math.min(...discounts)).toBeGreaterThan(0);
  expect(discounts).toEqual([...discounts].sort((a, b) => b - a));
  for (const { vendorSlug } of rows.deals) {
    expect(rows.deals.filter((product) => product.vendorSlug === vendorSlug).length).toBeLessThanOrEqual(2);
  }
});

test("Fashion and Electronics each show four of their own products", () => {
  expect(rows.fashion.map(({ category }) => category)).toEqual(Array(4).fill("Fashion"));
  expect(rows.electronics.map(({ category }) => category)).toEqual(Array(4).fill("Electronics"));
});

test("Under GH₵100: cheaper than that, lowest first and no food", () => {
  const prices = rows.lowPrices.map(({ price }) => Number(price.replace(/[^\d.]/g, "")));
  expect(prices.length).toBeGreaterThan(5);
  expect(Math.max(...prices)).toBeLessThan(100);
  expect(prices).toEqual([...prices].sort((a, b) => a - b));
  for (const { category } of rows.lowPrices) {
    expect(["Food & Drinks", "Groceries"]).not.toContain(category);
  }
});

test("each category on the homepage has products, and each store's card up to three", () => {
  const sold = new Set(marketplaceHomeProducts().map(({ category }) => category));
  for (const { category } of homeCategories) {
    expect(sold).toContain(category);
  }
  for (const { products } of [...featuredBusinessCards(), ...moreBusinessCards()]) {
    expect(products.length).toBeGreaterThan(0);
    expect(products.length).toBeLessThanOrEqual(3);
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
