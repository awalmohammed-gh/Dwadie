import { expect, test } from "@playwright/test";
import { storeCategoryLinks, storeProductCards } from "@/lib/store-catalog";
import { moreStoreProducts, storeDeals, storeHeroBanners } from "@/lib/store-home";
import { websiteFor } from "@/lib/store-website";
import { sampleStorefronts } from "@/lib/storefront";
import type { StorefrontStore, StoreProductCard } from "@/lib/types";

// The marketplace rows on a store's homepage, built from its own products
// (17.33, 17.34).

function sampleStore(storeSlug: string): StorefrontStore {
  const store = sampleStorefronts.find(({ slug }) => slug === storeSlug);
  if (store === undefined) {
    throw new Error(`No sample store called ${storeSlug}`);
  }
  return store;
}

function cardsOf(storeSlug: string): StoreProductCard[] {
  return storeProductCards(sampleStore(storeSlug));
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

test("the banners beside the hero are the vendor's own when there are any", () => {
  const store = sampleStore("kojosgadgets");
  const banners = storeHeroBanners(store, websiteFor(store), storeCategoryLinks(store));
  expect(banners.map(({ heading, href }) => [heading, href])).toEqual([
    ["Audio essentials", "/kojosgadgets/collections/audio"],
    ["Stay connected", "/kojosgadgets/collections/phones"],
  ]);
});

test("a category fills the place beside one banner, unless it leads to the same page", () => {
  const store = sampleStore("kojosgadgets");
  const website = websiteFor(store);
  const oneBanner = { ...website, heroTiles: website.heroTiles?.slice(0, 1) };
  const categories = storeCategoryLinks(store);
  const audioFirst = [...categories].sort(
    (first, second) => Number(second.slug === "audio") - Number(first.slug === "audio"),
  );
  const banners = storeHeroBanners(store, oneBanner, audioFirst);
  expect(banners.map(({ href }) => href)).toEqual([
    "/kojosgadgets/collections/audio",
    audioFirst[1]?.href,
  ]);
});

test("without banners of its own, a store shows its first two categories", () => {
  const store = sampleStore("amasfashion");
  const categories = storeCategoryLinks(store);
  const banners = storeHeroBanners(store, websiteFor(store), categories);
  expect(banners.map(({ href }) => href)).toEqual(
    categories.slice(0, 2).map(({ href }) => href),
  );

  // Two categories would only repeat the category tiles under the hero.
  expect(storeHeroBanners(store, websiteFor(store), categories.slice(0, 2))).toEqual([]);
});

test("deals are discounted and in stock, the largest discount first", () => {
  const cards = cardsOf("kojosgadgets");
  expect(storeDeals(cards).map(({ slug }) => slug)).toEqual([
    "wireless-earbuds",
    "bluetooth-speaker",
    "smartwatch",
    "over-ear-headphones",
    "usbc-fast-charger",
    "smart-phone-pro",
  ]);

  const soldOut = cards.map((card) => ({ ...card, outOfStock: true }));
  expect(storeDeals(soldOut)).toEqual([]);
});

test("more products never repeats the row above, and needs four", () => {
  const cards = cardsPriced([1, 2, 3, 4, 5, 6, 7, 8]);
  const shown = cards.slice(0, 4);
  expect(moreStoreProducts(cards, shown)).toEqual(cards.slice(4));
  expect(moreStoreProducts(cards, cards.slice(0, 5))).toEqual([]);
});
