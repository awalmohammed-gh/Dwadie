import { expect, test } from "@playwright/test";
import { sampleVendorProducts } from "@/lib/products";
import type { CategoryFormValues, VendorCategory } from "@/lib/types";
import {
  categoryToFormValues,
  createEmptyCategoryFormValues,
  moveProducts,
  sampleVendorCategories,
  validateCategoryForm,
} from "@/lib/vendor-categories";

// A shop's categories and the products in them (18.9).

const dresses = sampleCategory("cat-dresses");
const tops = sampleCategory("cat-tops-blouses");

function sampleCategory(id: string): VendorCategory {
  const category = sampleVendorCategories.find((item) => item.id === id);
  if (category === undefined) {
    throw new Error(`There is no sample category "${id}".`);
  }
  return category;
}

function namesIn(category: string, products = sampleVendorProducts) {
  return products.filter((product) => product.category === category).map(({ name }) => name);
}

function newCategory(changes: Partial<CategoryFormValues>): CategoryFormValues {
  return { ...createEmptyCategoryFormValues(), ...changes };
}

test("a renamed category takes its products along, and no others", () => {
  const moved = moveProducts(sampleVendorProducts, dresses.name, "Gowns");
  expect(namesIn(dresses.name)).not.toEqual([]);
  expect(namesIn("Gowns", moved)).toEqual(namesIn(dresses.name));
  expect(namesIn(dresses.name, moved)).toEqual([]);
  expect(namesIn(tops.name, moved)).toEqual(namesIn(tops.name));
});

test("a deleted category leaves its products without one", () => {
  const moved = moveProducts(sampleVendorProducts, dresses.name, "");
  expect(moved).toHaveLength(sampleVendorProducts.length);
  expect(namesIn("", moved)).toEqual([...namesIn(""), ...namesIn(dresses.name)]);
});

test("two categories can't share a name or an address", () => {
  const sameName = newCategory({ name: " DRESSES ", slug: "party-wear" });
  expect(validateCategoryForm(sameName, sampleVendorCategories)).toEqual({
    name: "You already have a category with this name.",
  });
  const sameAddress = newCategory({ name: "Party Wear", slug: dresses.slug });
  expect(validateCategoryForm(sameAddress, sampleVendorCategories)).toEqual({
    slug: "That category slug is already in use. Choose another.",
  });
});

test("a category being edited can keep its own name and address", () => {
  const unchanged = categoryToFormValues(dresses);
  expect(validateCategoryForm(unchanged, sampleVendorCategories, dresses)).toEqual({});
  expect(validateCategoryForm(unchanged, sampleVendorCategories, tops)).not.toEqual({});
});
