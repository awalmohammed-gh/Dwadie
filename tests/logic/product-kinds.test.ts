import { existsSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { sampleCategories } from "@/lib/categories";
import {
  categoriesForKinds,
  checkNewCategory,
  checkSells,
  kindsInWords,
  productKinds,
  sampleProductPhotos,
  toggleKind,
  type KindsChoice,
} from "@/lib/product-kinds";
import { recommendedHeroStyles, storeHeroDesigns, templateHeroStyle } from "@/lib/store-heroes";
import { storeTemplateList } from "@/lib/store-templates";

// What a vendor sells, and what follows from it (17.36).

const nothing: KindsChoice = { category: "", sells: [] };

test("the kinds are the marketplace's categories and Other", () => {
  const names = productKinds.map(({ name }) => name);
  const categories = sampleCategories.map(({ name }) => name);
  expect([...names].sort()).toEqual([...categories, "Other"].sort());
});

test("no two kinds suggest the same store category", () => {
  const suggested = productKinds.flatMap(({ starterCategories }) => starterCategories);
  expect(new Set(suggested).size).toBe(suggested.length);
});

test("every photo of a kind exists", () => {
  const photos = productKinds.flatMap(({ imageSrc, sampleProducts }) =>
    imageSrc === undefined ? sampleProducts : [imageSrc, ...sampleProducts],
  );
  expect(photos.filter((photo) => !existsSync(`public${photo}`))).toEqual([]);
});

test("the first kind chosen is the main one, and the next takes over", () => {
  const beauty = toggleKind(nothing, "Beauty");
  expect(beauty).toEqual({ category: "Beauty", sells: ["Beauty"] });

  const both = toggleKind(beauty, "Fashion");
  expect(both).toEqual({ category: "Beauty", sells: ["Fashion", "Beauty"] });
  expect(kindsInWords(both)).toBe("Beauty and Fashion");

  expect(toggleKind(both, "Beauty")).toEqual({ category: "Fashion", sells: ["Fashion"] });
  expect(toggleKind(beauty, "Beauty")).toEqual(nothing);
  expect(checkSells([])).toBeDefined();
});

test("sample photos show every kind, the main one first", () => {
  const choice = { category: "Beauty", sells: ["Fashion", "Beauty"] };
  const [first, second] = sampleProductPhotos(choice, 2);
  expect(productKinds.find(({ name }) => name === "Beauty")?.sampleProducts).toContain(first);
  expect(productKinds.find(({ name }) => name === "Fashion")?.sampleProducts).toContain(second);
});

test("store categories follow the kinds and keep the vendor's own", () => {
  const own = { name: "shoes", kind: "Beauty" };
  const categories = [...categoriesForKinds([], [], ["Beauty"]), own];

  // "Shoes" is there already, so it is not suggested again.
  const withFashion = categoriesForKinds(categories, ["Beauty"], ["Fashion", "Beauty"]);
  const names = withFashion.map(({ name }) => name);
  expect(names).toContain("Women's Wear");
  expect(names).not.toContain("Shoes");

  const withoutFashion = categoriesForKinds(withFashion, ["Fashion", "Beauty"], ["Beauty"]);
  expect(withoutFashion).toEqual(categories);

  expect(checkNewCategory(categories, " SHOES ")).toBe("You already have this category.");
  expect(checkNewCategory(categories, "a")).toBeDefined();
  expect(checkNewCategory(categories, "Gift Sets")).toBeUndefined();
});

test("every template recommends two different openings, its own first", () => {
  expect(storeHeroDesigns).toHaveLength(4);
  for (const { id } of storeTemplateList) {
    for (const kindCount of [1, 3]) {
      const [first, second] = recommendedHeroStyles(id, "general", kindCount);
      expect(first).toBe(templateHeroStyle(id, "general"));
      expect(second).not.toBe(first);
    }
  }
});
