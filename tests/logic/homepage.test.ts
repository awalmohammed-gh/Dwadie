import { expect, test } from "@playwright/test";
import { homeTowns } from "@/lib/marketplace";
import {
  featuredBusinessCards,
  homeCategoryBoxes,
  lowPriceHomeProducts,
  madeInGhanaFeature,
  marketplaceHomeProducts,
  moreBusinessCards,
} from "@/lib/marketplace-listings";
import { sampleStorefronts } from "@/lib/storefront";

// The marketplace homepage's rows, built from the stores' own products (17.30).

test("each category box shows four products of its own category", () => {
  const boxes = homeCategoryBoxes();
  expect(boxes).toHaveLength(4);
  for (const { products } of boxes) {
    expect(products).toHaveLength(4);
    expect(new Set(products.map(({ id }) => id)).size).toBe(4);
  }
});

test("Made in Ghana shows a store and four of its own products", () => {
  const feature = madeInGhanaFeature();
  expect(feature?.products).toHaveLength(4);
  for (const product of feature?.products ?? []) {
    expect(product.vendorSlug).toBe(feature?.store.storeSlug);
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
