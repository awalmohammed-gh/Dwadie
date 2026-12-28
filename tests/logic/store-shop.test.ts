import { expect, test } from "@playwright/test";
import { coloursIn } from "@/lib/colour-names";
import { scentFamilyOf } from "@/lib/fragrance";
import {
  activeFilterCount,
  activeFilters,
  chosenShopCards,
  everyProduct,
  highestShopPrice,
  readShopChoices,
  shopChoicesHref,
  shopColours,
  shopPage,
  shopSizes,
  type ShopChoices,
} from "@/lib/store-shop";
import { storeProductCards } from "@/lib/store-catalog";
import { sampleStorefronts } from "@/lib/storefront";
import type { StoreProductCard } from "@/lib/types";

// The filters, order and pages of a Beauty (17.35), Fragrance, Boutique (17.57)
// or Tech (17.58) shop. A Tech shop's own details are in store-details.test.ts.

const beautyStore = sampleStorefronts.find(({ slug }) => slug === "abenasnaturals");
const cards = beautyStore === undefined ? [] : storeProductCards(beautyStore);

function chosenSlugs(changed: Partial<ShopChoices>): string[] {
  return chosenShopCards(cards, { ...everyProduct, ...changed }).map(({ slug }) => slug);
}

test("the choices come back from the address they are written in", () => {
  const choices: ShopChoices = {
    scents: ["Woody", "Amber"],
    sizes: ["M", "42"],
    colours: ["Burgundy"],
    details: { storage: ["256 GB", "1 TB"], condition: ["New"] },
    price: { min: 60, max: 99.5 },
    inStockOnly: true,
    offersOnly: true,
    sort: "price-low-high",
    view: "list",
    page: 2,
  };
  const href = shopChoicesHref("/abenasnaturals/shop", choices);
  expect(href).toBe(
    "/abenasnaturals/shop?scent=Woody%2CAmber&size=M%2C42&colour=Burgundy" +
      "&storage=256+GB%2C1+TB&condition=New&min=60&max=99.5" +
      "&stock=1&offers=1&sort=price-low-high&view=list&page=2",
  );
  expect(readShopChoices(new URL(href, "https://example.com").searchParams)).toEqual(choices);
  expect(activeFilterCount(choices)).toBe(11);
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

test("a perfume shop can be filtered by several scents at once", () => {
  const perfumeStore = sampleStorefronts.find(({ slug }) => slug === "scentatelier");
  const perfumes = perfumeStore === undefined ? [] : storeProductCards(perfumeStore);
  const familiesShown = (scents: string[]) =>
    new Set(chosenShopCards(perfumes, { ...everyProduct, scents }).map(scentFamilyOf));

  expect(familiesShown(["Woody"])).toEqual(new Set(["Woody"]));
  expect(familiesShown(["Citrus", "Sweet"])).toEqual(new Set(["Citrus", "Sweet"]));
  expect(familiesShown([]).size).toBeGreaterThan(2);
});

test("a clothes shop can be filtered by size and colour", () => {
  const clothesStore = sampleStorefronts.find(({ slug }) => slug === "amasfashion");
  const clothes = clothesStore === undefined ? [] : storeProductCards(clothesStore);
  const slugsShown = (changed: Partial<ShopChoices>) =>
    chosenShopCards(clothes, { ...everyProduct, ...changed }).map(({ slug }) => slug);

  expect(slugsShown({ sizes: ["42"] })).toEqual(["retro-sneakers", "casual-trainers"]);
  expect(slugsShown({ sizes: ["42"], colours: ["Burgundy"] })).toEqual(["retro-sneakers"]);
  expect(slugsShown({ sizes: ["30", "44"] })).toContain("baggy-denim-jeans");
  expect(slugsShown({ colours: ["Turquoise"] })).toEqual([]);

  // Letters from small to large, then numbers.
  expect(shopSizes(clothes).slice(0, 6)).toEqual(["S", "M", "L", "XL", "30", "32"]);
  expect(shopColours(clothes)).toContain("Burgundy");
});

test("colours are read however a vendor writes them", () => {
  expect(coloursIn("White/Burgundy")).toEqual(["White", "Burgundy"]);
  expect(coloursIn("gold and brown, BLACK")).toEqual(["Gold", "Brown", "Black"]);
  expect(coloursIn("Sand")).toEqual(["Sand"]);
  expect(coloursIn(" ")).toEqual([]);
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

test("each chosen filter can be taken away alone", () => {
  const choices: ShopChoices = {
    ...everyProduct,
    details: { storage: ["256 GB", "1 TB"] },
    price: { min: 60 },
    offersOnly: true,
  };
  const filters = activeFilters(choices);
  expect(filters.map(({ label }) => label)).toEqual([
    "Storage: 256 GB",
    "Storage: 1 TB",
    "From GH₵60.00",
    "On sale",
  ]);
  const withoutFirst = { ...choices, ...filters[0]?.without };
  expect(withoutFirst.details.storage).toEqual(["1 TB"]);
  expect(withoutFirst.price).toEqual({ min: 60 });
});
