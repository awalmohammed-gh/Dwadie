import { expect, test } from "@playwright/test";
import { storeCategoryLinks, storeProductCards } from "@/lib/store-catalog";
import {
  cardsInTurns,
  categoryTiles,
  filledCategoryRow,
  footerCategoryLinks,
  kindOfCategory,
  kindSections,
  menuBarLinks,
  severalKinds,
  storeKinds,
  takeTurns,
} from "@/lib/store-kinds";
import { isCategoryPage, isCurrentLink, storeShopHref } from "@/lib/store-website";
import { findStorefront } from "@/lib/storefront";
import type { StoreCategoryLink, StoreProductCard, StorefrontStore } from "@/lib/types";

// The kinds of products a store sells (17.38): its homepage sections, menus and
// lists of categories.

function store(slug: string): StorefrontStore {
  const found = findStorefront(slug);
  if (found === undefined) {
    throw new Error(`There is no store "${slug}"`);
  }
  return found;
}

const bolga = store("bolgaweavers");

/** Categories for a made-up shop, e.g. { Beauty: ["Soap", "Oils"] }. */
function categoriesOf(namesByKind: Record<string, string[]>): StoreCategoryLink[] {
  return Object.entries(namesByKind).flatMap(([kind, names]) =>
    names.map((name) => {
      const slug = name.toLowerCase();
      return { name, slug, kind, href: `/bolgaweavers/collections/${slug}`, productCount: 2 };
    }),
  );
}

/** Products of a category, called "Soap 1", "Soap 2" and so on. */
function cardsOf(category: string, count: number): StoreProductCard[] {
  const [example] = storeProductCards(bolga);
  if (example === undefined) {
    throw new Error("Bolga Weavers has no products");
  }
  return Array.from({ length: count }, (_, index) => ({
    ...example,
    name: `${category} ${index + 1}`,
    slug: `${category}-${index + 1}`.toLowerCase(),
    category,
  }));
}

const names = (items: { name: string }[]) => items.map(({ name }) => name);

test("a store's kinds come from its categories, its own first", () => {
  const kinds = storeKinds(bolga, storeCategoryLinks(bolga));
  expect(names(kinds)).toEqual(["Arts & Crafts", "Home & Living", "Fashion"]);
  expect(kinds[1]?.href).toBe("/bolgaweavers/shop/home-living");
  expect(kinds[1]?.productCount).toBe(4);
  expect(kindOfCategory(kinds, "home-goods")?.name).toBe("Home & Living");
});

test("Other comes last, with a name shoppers understand", () => {
  const kinds = storeKinds(bolga, categoriesOf({ Other: ["Gifts"], Beauty: ["Soap"] }));
  expect(names(kinds)).toEqual(["Beauty", "More products"]);
});

test("a store with one kind is not grouped", () => {
  const ama = store("amasfashion");
  const categories = storeCategoryLinks(ama);
  const cards = storeProductCards(ama);
  expect(severalKinds(ama, categories)).toEqual([]);
  expect(kindSections(ama, categories, cards, [])).toEqual([]);
  expect(cardsInTurns(ama, categories, cards)).toEqual(cards);
  // Only the first few of a long list.
  expect(names(menuBarLinks(ama, categories))).toEqual(names(categories).slice(0, 5));
  expect(names(menuBarLinks(ama, categories.slice(0, 6)))).toEqual(names(categories).slice(0, 6));
});

test("one or two chosen categories get others beside them", () => {
  const all = storeCategoryLinks(store("amasfashion"));
  const [first, second, third, fourth] = all;
  if (!first || !second || !third || !fourth) {
    throw new Error("Ama's Fashion has too few categories");
  }
  expect(filledCategoryRow([fourth], all)).toEqual([fourth, first, second]);
  expect(filledCategoryRow([third, first, fourth, second], all)).toHaveLength(4);
  expect(filledCategoryRow([], [first])).toEqual([first]);
});

test("a mixed row takes turns between the kinds", () => {
  expect(takeTurns([["a1", "a2", "a3"], ["b1"], ["c1", "c2"]])).toEqual([
    "a1", "b1", "c1", "a2", "c2", "a3",
  ]);
  expect(takeTurns([])).toEqual([]);

  const categories = categoriesOf({ Beauty: ["Soap"], Electronics: ["Phones"] });
  const cards = [...cardsOf("Soap", 3), ...cardsOf("Phones", 1), ...cardsOf("Hidden", 1)];
  expect(names(cardsInTurns(bolga, categories, cards))).toEqual([
    "Soap 1", "Phones 1", "Soap 2", "Soap 3", "Hidden 1",
  ]);
});

test("each kind has a homepage section, with products not shown yet first", () => {
  const categories = categoriesOf({ Beauty: ["Soap"], Electronics: ["Phones"], Fashion: ["Bags"] });
  const soap = cardsOf("Soap", 6);
  const cards = [...soap, ...cardsOf("Phones", 2), ...cardsOf("Bags", 1)];
  const sections = kindSections(bolga, categories, cards, soap.slice(0, 2));

  expect(names(sections)).toEqual(["Beauty", "Electronics", "More from the shop"]);
  expect(names(sections[0]?.cards ?? [])).toEqual(["Soap 3", "Soap 4", "Soap 5", "Soap 6"]);
  // A kind with one product shares the last section, which leads to the shop.
  expect(names(sections[2]?.cards ?? [])).toEqual(["Bags 1"]);
  expect(sections[2]?.href).toBe("/bolgaweavers/shop");
});

test("a section shows something from each of its categories", () => {
  const categories = categoriesOf({ Beauty: ["Soap", "Oils"], Electronics: ["Phones"] });
  const cards = [...cardsOf("Soap", 3), ...cardsOf("Oils", 3), ...cardsOf("Phones", 2)];
  const [beauty] = kindSections(bolga, categories, cards, []);
  expect(names(beauty?.cards ?? [])).toEqual(["Soap 1", "Oils 1", "Soap 2", "Oils 2"]);
});

test("at most five kinds have a section, and none repeats a small shop", () => {
  const kindNames = ["Beauty", "Electronics", "Fashion", "Groceries", "Food & Drinks", "Home & Living"];
  const categories = categoriesOf(Object.fromEntries(kindNames.map((kind) => [kind, [`${kind} A`]])));
  const cards = kindNames.flatMap((kind) => cardsOf(`${kind} A`, 2));
  const sections = kindSections(bolga, categories, cards, []);
  expect(names(sections)).toEqual([...kindNames.slice(0, 5), "More from the shop"]);

  // The sixth kind is already in the rows above, so no row repeats it.
  const withoutSixth = kindSections(bolga, categories, cards, cardsOf("Home & Living A", 2));
  expect(names(withoutSixth)).toEqual(kindNames.slice(0, 5));

  // Every product is already in the rows above.
  expect(kindSections(bolga, categories, cards, cards)).toEqual([]);
});

test("tiles end with all categories only when some are left out", () => {
  const categories = categoriesOf({ Beauty: ["A", "B", "C", "D", "E"] });
  expect(categoryTiles(categories, categories, 6)).toEqual({ shown: categories });
  const four = categoryTiles(categories, categories, 4);
  expect(names(four.shown)).toEqual(["A", "B", "C"]);
  expect(four.allCount).toBe(5);
  // The vendor chose two of the five: another fills the row.
  const chosen = categoryTiles(categories.slice(3), categories, 4);
  expect(names(chosen.shown)).toEqual(["D", "E", "A"]);
  expect(chosen.allCount).toBe(5);
});

test("a long list is shortened in the menu bar and the footer", () => {
  const many = categoriesOf({ Beauty: Array.from({ length: 20 }, (_, index) => `C${index + 1}`) });
  expect(menuBarLinks(bolga, many)).toHaveLength(5);
  const footer = footerCategoryLinks(bolga, many);
  expect(footer).toHaveLength(7);
  expect(footer.at(-1)).toEqual({ label: "All categories", href: "/bolgaweavers/collections" });
  // One category is the whole shop.
  expect(footerCategoryLinks(bolga, many.slice(0, 1))).toHaveLength(1);
});

test("a kind's page is marked in the menu as a category, not as the shop", () => {
  const kindPage = "/bolgaweavers/shop/fashion";
  expect(isCategoryPage(bolga, kindPage)).toBe(true);
  expect(isCategoryPage(bolga, "/bolgaweavers/collections")).toBe(true);
  expect(isCategoryPage(bolga, "/bolgaweavers/shop")).toBe(false);
  expect(isCurrentLink(bolga, kindPage, storeShopHref(bolga))).toBe(false);
});
