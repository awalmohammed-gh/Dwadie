import { expect, test } from "@playwright/test";
import { storeProductCards } from "@/lib/store-catalog";
import {
  comparedDetails,
  detailChoicesIn,
  detailFilters,
  detailText,
  hasChosenDetails,
  keyDetails,
  listedDetails,
  notStated,
  type DetailFilterKey,
} from "@/lib/store-details";
import { sampleStorefronts } from "@/lib/storefront";
import type { StoreProductCard } from "@/lib/types";

// What a Tech shop filters, lists and compares by (17.58).

const techStore = sampleStorefronts.find(({ slug }) => slug === "kojosgadgets");
const cards = techStore === undefined ? [] : storeProductCards(techStore);

/** A sample product with other answers. */
function productWith(changed: Partial<StoreProductCard>): StoreProductCard {
  const [first] = cards;
  if (first === undefined) {
    throw new Error("Kojo's Gadgets has no products");
  }
  return { ...first, details: [], options: [], ...changed };
}

function choicesFor(key: DetailFilterKey, among: StoreProductCard[]): string[] {
  return detailFilters.flatMap((filter) =>
    filter.key === key ? detailChoicesIn(among, filter) : [],
  );
}

const laptop = productWith({
  details: [
    { name: "Brand", value: "Lenovo" },
    { name: "Storage", value: "256GB SSD" },
    { name: "Condition", value: "Refurbished" },
  ],
});
const phone = productWith({
  details: [
    { name: "Storage", value: "64 GB" },
    { name: "Condition", value: "New" },
  ],
  options: [{ name: "storage", values: ["256 GB", "1TB"] }],
});

test("the same amount written two ways is one choice, the smallest first", () => {
  expect(choicesFor("storage", [phone, laptop])).toEqual(["256 GB", "1 TB"]);
});

test("the details buyers compare most come first, in the vendor's words", () => {
  const details = [
    { name: "Brand", value: "Lenovo" },
    { name: "Condition", value: "New" },
    { name: "storage ", value: "256 GB" },
    { name: "Colour", value: "Grey" },
  ];
  expect(keyDetails(details, 2)).toEqual([
    { name: "storage ", value: "256 GB" },
    { name: "Condition", value: "New" },
  ]);
  // The rest keep the vendor's order.
  expect(keyDetails(details, 9).map(({ name }) => name)).toEqual([
    "storage ",
    "Condition",
    "Brand",
    "Colour",
  ]);
});

test("a filter has only the answers vendors gave", () => {
  expect(choicesFor("brand", [laptop, phone])).toEqual(["Lenovo"]);
  expect(choicesFor("brand", cards)).toEqual([]);
  expect(choicesFor("storage", cards)).toEqual(["128 GB", "256 GB", "512 GB"]);
});

test("a product fits when it has one of the choices in every filter", () => {
  expect(hasChosenDetails(laptop, {})).toBe(true);
  expect(hasChosenDetails(laptop, { storage: ["256 GB", "1 TB"] })).toBe(true);
  expect(hasChosenDetails(laptop, { storage: ["256 GB"], condition: ["New"] })).toBe(false);
  // What can be bought counts, not the one answer beside it.
  expect(hasChosenDetails(phone, { storage: ["64 GB"] })).toBe(false);
  expect(hasChosenDetails(productWith({}), { condition: ["New"] })).toBe(false);
});

test("the list has the details most of its products share", () => {
  expect(listedDetails(cards)).toEqual(["Battery", "Condition", "Warranty"]);
  expect(listedDetails([laptop, phone], 2)).toEqual(["Storage", "Condition"]);
  expect(listedDetails([])).toEqual([]);
});

test("products side by side show where they differ, and what is missing", () => {
  expect(detailText(phone, "Storage")).toBe("256 GB, 1TB");
  expect(comparedDetails([laptop, laptop])).toContainEqual({
    name: "Condition",
    values: ["Refurbished", "Refurbished"],
    isDifferent: false,
  });
  expect(comparedDetails([laptop, phone])).toContainEqual({
    name: "Brand",
    values: ["Lenovo", notStated],
    isDifferent: true,
  });
});
