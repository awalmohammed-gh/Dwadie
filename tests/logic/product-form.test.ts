import { expect, test } from "@playwright/test";
import { kindOfCategory, questionsFor, typeOfCategory, typesOfKind } from "@/lib/product-details";
import {
  changeOptionGroups,
  chooseCategory,
  createEmptyProductFormValues,
  detailsToAsk,
  productFromForm,
  productToFormValues,
  typedCount,
  typedPrice,
  validateProductForm,
} from "@/lib/product-form";
import { productKinds } from "@/lib/product-kinds";
import { copyProduct, filterVendorProducts, noProductFilters } from "@/lib/product-list";
import { sampleVendorProducts } from "@/lib/products";
import { sampleVendorCategories } from "@/lib/vendor-categories";
import { productPrice } from "@/lib/storefront";
import type { ProductFormValues, VendorProduct } from "@/lib/types";

// The rules of the product form (18.2).

const now = "2026-12-27T10:00:00Z";

/** What the example shop sells. */
const shop = { mainKind: "Fashion", categories: sampleVendorCategories };

/** A form that is ready to publish, with some values changed. */
function form(changes: Partial<ProductFormValues> = {}): ProductFormValues {
  return {
    ...createEmptyProductFormValues(shop),
    name: "Beaded Bracelet",
    slug: "beaded-bracelet",
    category: "Dresses",
    price: "100",
    ...changes,
  };
}

function withSizes(changes: Partial<ProductFormValues> = {}): ProductFormValues {
  const values = form(changes);
  const sizes = [{ id: "size", name: "Size", values: ["S", "M"] }];
  return { ...values, ...changeOptionGroups(values, sizes) };
}

function sample(id: string): VendorProduct {
  const product = sampleVendorProducts.find((item) => item.id === id);
  if (product === undefined) {
    throw new Error(`There is no product "${id}"`);
  }
  return product;
}

test("every kind but Other has questions, types and options", () => {
  for (const { name } of productKinds) {
    const { fields, options } = questionsFor(name, "");
    expect(options.length, name).toBeGreaterThan(0);
    expect(fields.length > 0, name).toBe(name !== "Other");
    expect(typesOfKind(name).length > 0, name).toBe(name !== "Other");
  }
});

test("the questions fit the type", () => {
  const labels = (kind: string, type: string) =>
    questionsFor(kind, type).fields.map(({ label }) => label);
  expect(labels("Beauty", "Perfume")).toEqual([
    "Concentration",
    "Bottle size",
    "Who it's for",
    "Scent family",
    "Scent notes",
  ]);
  expect(labels("Fashion", "Dresses")).toContain("Fit");
  expect(labels("Fashion", "Bags")).not.toContain("Fit");
  expect(labels("Electronics", "Phones")).toContain("Warranty");
});

test("the category chooses the kind and type until the vendor does", () => {
  expect(kindOfCategory(shop, "Dresses")).toBe("Fashion");
  expect(typeOfCategory(shop, "Dresses")).toBe("Dresses");
  expect(typeOfCategory(shop, "Kente Collection")).toBe("");

  const empty = createEmptyProductFormValues(shop);
  expect(chooseCategory(shop, empty, "Dresses")).toEqual({
    category: "Dresses",
    kind: "Fashion",
    type: "Dresses",
  });
  const perfume = { ...empty, kind: "Beauty", type: "Perfume" };
  expect(chooseCategory(shop, perfume, "Dresses")).toMatchObject({ kind: "Beauty", type: "Perfume" });
});

test("only the details that are asked for are saved", () => {
  const values = form({
    kind: "Beauty",
    type: "Perfume",
    details: [
      { name: "Material", value: "Cotton" },
      { name: "Bottle size", value: " 50 ml " },
      { name: "Scent notes", value: "  " },
    ],
  });
  expect(productFromForm(values, "x", now).details).toEqual([
    { name: "Bottle size", value: "50 ml" },
  ]);

  // The bottle size is an option now, so it isn't asked twice.
  const bottles = [{ id: "a", name: "Bottle size", values: ["30 ml", "50 ml"] }];
  const withBottles = { ...values, ...changeOptionGroups(values, bottles) };
  expect(detailsToAsk(withBottles).map(({ label }) => label)).not.toContain("Bottle size");

  // "Other" keeps what the vendor wrote.
  const other = form({
    kind: "Other",
    details: [
      { name: "Pages", value: "240" },
      { name: "", value: "lost" },
    ],
  });
  expect(productFromForm(other, "x", now).details).toEqual([{ name: "Pages", value: "240" }]);
});

test("a taken web address is refused and a free one suggested", () => {
  const errors = validateProductForm(form({ slug: "kente-top" }), sampleVendorProducts, false);
  expect(errors.slug).toContain("Kente Top");
  expect(errors.freeSlug).toBe("kente-top-2");
  expect(validateProductForm(form(), sampleVendorProducts, true)).toEqual({});
});

test("a product code can't be used twice, and stays with the original", () => {
  const errors = validateProductForm(form({ sku: " af-top-001 " }), sampleVendorProducts, false);
  expect(errors.sku).toContain("Kente Top");
  expect(copyProduct(sampleVendorProducts, sample("prod-kente-top"), now).sku).toBeUndefined();

  const found = filterVendorProducts(sampleVendorProducts, {
    ...noProductFilters,
    query: "af-top",
  });
  expect(found.map(({ name }) => name)).toEqual(["Kente Top"]);
});

test("a draft may be unfinished, a published product may not", () => {
  const unfinished = form({ category: "", price: "", countsStock: true });
  expect(validateProductForm(unfinished, [], false)).toEqual({});
  expect(Object.keys(validateProductForm(unfinished, [], true)).sort()).toEqual([
    "category",
    "price",
    "stock",
  ]);
  // What is filled in has to be right, also in a draft.
  expect(validateProductForm(form({ price: "." }), [], false).price).toBeDefined();
  expect(validateProductForm(form({ discountPrice: "100" }), [], false).discountPrice).toContain(
    "lower",
  );
});

test("options need a name of their own, a good price and a count", () => {
  const values = withSizes({ countsStock: true });
  const [small, medium] = values.variants;
  if (small === undefined || medium === undefined) {
    throw new Error("The sizes are missing");
  }
  const wrong: ProductFormValues = {
    ...values,
    variants: [
      { ...small, price: "0", stock: "3" },
      { ...medium, stock: "" },
    ],
  };
  expect(validateProductForm(wrong, [], true).variants).toEqual({
    [small.id]: { price: "Enter a price above 0, or leave it empty." },
    [medium.id]: { stock: "Enter 0 or more." },
  });

  const names = ["Size", "size ", ""].map((name, index) => ({
    id: String(index),
    name,
    values: [String(index)],
  }));
  const errors = validateProductForm(form({ optionGroups: names }), [], false);
  expect(Object.keys(errors.optionGroups ?? {})).toEqual(["1", "2"]);
});

test("renaming an option or adding a value keeps prices and stock", () => {
  let values = withSizes();
  values = {
    ...values,
    variants: values.variants.map((option) => ({ ...option, price: "120", stock: "4" })),
  };
  const [group] = values.optionGroups;
  if (group === undefined) {
    throw new Error("The size is missing");
  }
  const { variants } = changeOptionGroups(values, [
    { ...group, name: "", values: ["S", "M", "L"] },
  ]);
  expect(variants.map(({ name, price, stock }) => [name, price, stock])).toEqual([
    ["S", "120", "4"],
    ["M", "120", "4"],
    ["L", "", ""],
  ]);
});

test("an option without its own price follows the product, discount included", () => {
  const product = productFromForm(withSizes({ discountPrice: "80" }), "x", now);
  expect(product.variants.map(({ price }) => price)).toEqual([80, 80]);
  expect(productPrice(product, product.variants[0])).toEqual({ current: 80, original: 100 });
  // Opened again, the price is still empty.
  expect(productToFormValues(shop, product).variants.map(({ price }) => price)).toEqual(["", ""]);
});

test("counted stock decides whether a product is in stock", () => {
  const counted = (stock: string) =>
    productFromForm(form({ countsStock: true, stock }), "x", now).availability;
  expect(counted("0")).toBe("out_of_stock");
  expect(counted("3")).toBe("in_stock");

  const values = withSizes({ countsStock: true });
  const soldOut = {
    ...values,
    variants: values.variants.map((option) => ({ ...option, stock: "0" })),
  };
  expect(productFromForm(soldOut, "x", now)).toMatchObject({
    availability: "out_of_stock",
    stock: undefined,
  });

  // Not counted: the vendor's own choice, and no number left behind.
  const uncounted = form({ availability: "out_of_stock", stock: "9" });
  expect(productFromForm(uncounted, "x", now)).toMatchObject({
    availability: "out_of_stock",
    stock: undefined,
  });
});

test("opening and saving a sample product changes nothing but the date", () => {
  for (const product of sampleVendorProducts) {
    const saved = productFromForm(productToFormValues(shop, product), product.id, product.updatedAt);
    const { kind = "Fashion", details = [] } = product;
    expect(saved, product.name).toEqual({ ...product, kind, details });
  }
});

test("prices and counts are cleaned while typing", () => {
  expect(typedPrice("GHS 12.505")).toBe("12.50");
  expect(typedPrice("12.")).toBe("12.");
  expect(typedCount("1,200 pcs")).toBe("1200");
});
