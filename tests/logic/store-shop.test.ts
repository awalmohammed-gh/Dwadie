import { expect, test } from "@playwright/test";
import {
  activeFilterCount,
  chosenShopCards,
  everyProduct,
  highestShopPrice,
  readShopChoices,
  shopChoicesHref,
  shopPage,
  type ShopChoices,
} from "@/lib/store-shop";
import { storeProductCards } from "@/lib/store-catalog";
import { sampleStorefronts } from "@/lib/storefront";
import type { StoreProductCard } from "@/lib/types";

// A Beauty shop's filters, order and pages (17.35).

const beautyStore = sampleStorefronts.find(({ slug }) => slug === "abenasnaturals");
const cards = beautyStore === undefined ? [] : storeProductCards(beautyStore);

function chosenSlugs(changed: Partial<ShopChoices>): string[] {
  return chosenShopCards(cards, { ...everyProduct, ...changed }).map(({ slug }) => slug);
}

test("the choices come back from the address they are written in", () => {
  const choices: ShopChoices = {
    price: { min: 60, max: 99.5 },
    inStockOnly: true,
    offersOnly: true,
    sort: "price-low-high",
    page: 2,
  };
  const href = shopChoicesHref("/abenasnaturals/shop", choices);
  expect(href).toBe(
    "/abenasnaturals/shop?min=60&max=99.5&stock=1&offers=1&sort=price-low-high&page=2",
  );
  expect(readShopChoices(new URL(href, "https://example.com").searchParams)).toEqual(choices);
  expect(activeFilterCount(choices)).toBe(3);
  expect(shopChoicesHref("/abenasnaturals/shop", everyProduct)).toBe("/abenasnaturals/shop");
});

test("an address that makes no sense shows everything", () => {
  const address = new URLSearchParams("min=-5&max=abc&stock=yes&sort=random&page=0.5");
  expect(readShopChoices(address)).toEqual(everyProduct);
});

test("products can be filtered by price, offers and stock", () => {
  expect(chosenSlugs({ price: { min: 130 } })).toEqual([
    "overnight-face-cream",
    "everyday-routine-set",
    "oil-and-cream-duo",
  ]);
  expect(chosenSlugs({ offersOnly: true, price: { max: 65 } })).toEqual(["shea-butter", "shea-oil"]);

  const soldOut = cards.map((card, index) => ({ ...card, outOfStock: index > 0 }));
  expect(chosenShopCards(soldOut, { ...everyProduct, inStockOnly: true })).toHaveLength(1);
});

test("the highest discount comes first when asked for", () => {
  expect(chosenSlugs({ sort: "highest-discount" })[0]).toBe("shea-butter");
});

test("a page has eight products, and one past the end is the last", () => {
  const first = shopPage(cards, 1);
  expect([first.first, first.last, first.pageCount]).toEqual([1, 8, 2]);

  const past = shopPage(cards, 9);
  expect([past.page, past.first, past.last]).toEqual([2, 9, cards.length]);
  expect(past.cards).toHaveLength(cards.length - 8);
});

test("the price slider ends just above the dearest product", () => {
  expect(highestShopPrice(cards)).toBe(300);
  const free = { ...(cards[0] as StoreProductCard), price: 0 };
  expect(highestShopPrice([free])).toBe(50);
});
