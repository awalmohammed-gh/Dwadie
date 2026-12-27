import { expect, test } from "@playwright/test";
import { largestQuantity } from "@/lib/cart";
import { shopperDetails } from "@/lib/product-details";
import { mostToChoose, stockLeft, stockNote } from "@/lib/product-stock";
import type { VendorProductOptionGroup, VendorProductVariant } from "@/lib/types";

// What a product's page tells shoppers: its stock and its details (18.3).

const size: VendorProductOptionGroup = { id: "size", name: "Size", values: ["S", "M"] };
const color: VendorProductOptionGroup = { id: "color", name: "Color", values: ["Gold"] };
const small: VendorProductVariant = { id: "s", name: "S", price: 10, available: true, stock: 2 };

test("stock is the chosen option's, or the product's own", () => {
  expect(stockLeft({ optionGroups: [size], stock: 40 }, small)).toBe(2);
  expect(stockLeft({ optionGroups: [size], stock: 40 }, undefined)).toBeUndefined();
  expect(stockLeft({ optionGroups: [], stock: 40 }, undefined)).toBe(40);
  expect(stockLeft({ optionGroups: [] }, undefined)).toBeUndefined();
});

test("the number shows only when few are left", () => {
  const plain = { optionGroups: [] };
  expect(stockNote(plain, 6, 1)).toEqual({ text: "In stock", isLow: false });
  expect(stockNote(plain, 5, 1)).toEqual({ text: "Only 5 left", isLow: true });
  // All of them are chosen, so the page says why the quantity stops.
  expect(stockNote(plain, 6, 6)?.text).toBe("Only 6 left");
  // Not counted, or none left: the page doesn't guess.
  expect(stockNote(plain, undefined, 1)).toBeUndefined();
  expect(stockNote(plain, 0, 1)).toBeUndefined();
});

test("the number says what it counts", () => {
  const words = (...optionGroups: VendorProductOptionGroup[]) =>
    stockNote({ optionGroups }, 2, 1)?.text;
  expect(words(size)).toBe("Only 2 left in this size");
  expect(words({ ...size, name: "Bottle size" })).toBe("Only 2 left in this size");
  expect(words(color)).toBe("Only 2 left of this option");
  expect(words(size, color)).toBe("Only 2 left of this option");
});

test("the quantity stops at what is left", () => {
  expect(mostToChoose(3)).toBe(3);
  expect(mostToChoose(200)).toBe(largestQuantity);
  expect(mostToChoose(undefined)).toBe(largestQuantity);
  expect(mostToChoose(0)).toBe(1);
});

test("details are split into a list and longer text", () => {
  const details = [
    { name: "Material", value: "Cotton" },
    { name: "Size", value: "S and M" },
    { name: "Care", value: "  " },
    { name: "Ingredients", value: "Shea butter" },
    { name: "Story", value: "Woven over three days by two people, then washed and dried in the shade." },
  ];
  const { short, long } = shopperDetails({ details, optionGroups: [size] });
  // The size is chosen on the page, and the care question has no answer.
  expect(short.map(({ name }) => name)).toEqual(["Material"]);
  expect(long.map(({ name }) => name)).toEqual(["Ingredients", "Story"]);
  expect(shopperDetails({ optionGroups: [] })).toEqual({ short: [], long: [] });
});
