import { expect, test } from "@playwright/test";
import {
  changeStatus,
  copyProduct,
  countByStatus,
  filterVendorProducts,
  freeName,
  noProductFilters,
  productsAsCsv,
  publicProductHref,
  soldOutOptionsText,
  sortVendorProducts,
  stockLevel,
  stockText,
  updatedOnText,
} from "@/lib/product-list";
import { marketplaceProducts } from "@/lib/marketplace-listings";
import { sampleVendorProducts } from "@/lib/products";
import {
  findMarketplaceProduct,
  findStorefront,
  findStorefrontProduct,
} from "@/lib/storefront";
import type { VendorProduct } from "@/lib/types";

// The rules of the dashboard's Products page (18.1), and where shoppers find
// a product that is sold in one place only.

const now = "2026-12-27T10:00:00Z";

function product(id: string): VendorProduct {
  const found = sampleVendorProducts.find((item) => item.id === id);
  if (found === undefined) {
    throw new Error(`There is no product "${id}"`);
  }
  return found;
}

const earrings = product("prod-adinkra-earrings");
const dress = product("prod-ankara-dress");

function names(products: VendorProduct[]): string[] {
  return products.map(({ name }) => name);
}

test("stock is counted over every option, and warns when it is low", () => {
  expect(stockText(dress)).toBe("19 in stock");
  expect(soldOutOptionsText(dress)).toBe("XL is out");

  expect(stockText({ ...earrings, stock: 6 })).toBe("6 in stock");
  expect(stockText({ ...earrings, stock: 5 })).toBe("Only 5 left");
  expect(stockText({ ...earrings, stock: 0 })).toBe("Out of stock");
  // Not counted: only what the vendor said is known.
  expect(stockText({ ...earrings, stock: undefined })).toBe("In stock");
  expect(stockLevel({ ...earrings, availability: "out_of_stock" })).toBe("out");
});

test("the filters work alone and together", () => {
  function found(filters: Partial<typeof noProductFilters>): string[] {
    return names(filterVendorProducts(sampleVendorProducts, { ...noProductFilters, ...filters }));
  }
  expect(found({})).toHaveLength(sampleVendorProducts.length);
  expect(found({ query: "  EARRINGS " })).toEqual(["Adinkra Earrings"]);
  expect(found({ stock: "low" })).toEqual(["Adinkra Earrings"]);
  expect(found({ status: "draft" })).toEqual(["Kente Structured Tote"]);
  expect(found({ category: "Bags & Accessories", status: "published" })).toEqual([
    "Leather Tote Bag",
    "Mini Shoulder Bag",
  ]);
  expect(found({ query: "dress", status: "draft" })).toEqual([]);
  expect(countByStatus(sampleVendorProducts)).toEqual({
    all: 19,
    published: 17,
    draft: 1,
    archived: 1,
  });
});

test("the list can be put in order without changing it", () => {
  const before = names(sampleVendorProducts);
  expect(names(sortVendorProducts(sampleVendorProducts, "newest"))).toEqual(before);
  expect(names(sortVendorProducts(sampleVendorProducts, "name"))).toEqual([...before].sort());
  // The price a shopper pays: the earrings cost GH₵140 with their discount.
  expect(names(sortVendorProducts(sampleVendorProducts, "lowest-price")).slice(0, 2)).toEqual([
    "Adinkra Earrings",
    "Kente Top",
  ]);
  expect(names(sortVendorProducts(sampleVendorProducts, "highest-price")).slice(0, 2)).toEqual([
    "Leather Tote Bag",
    "Royal Ceremonial Kente Stole",
  ]);

  const notCounted = { ...dress, name: "Not counted", variants: [], stock: undefined };
  const byStock = names(sortVendorProducts([notCounted, ...sampleVendorProducts], "lowest-stock"));
  expect(byStock.slice(2, 3)).toEqual(["Adinkra Earrings"]);
  // After everything that is counted.
  expect(byStock.indexOf("Not counted")).toBeGreaterThan(byStock.indexOf("Ankara Dress"));
  expect(names(sampleVendorProducts)).toEqual(before);
});

test("a product without a category or price can't be published", () => {
  const unfinished = { ...earrings, id: "unfinished", status: "draft" as const, category: "", price: 0 };
  const tote = product("prod-kente-handbag");
  const result = changeStatus([unfinished, tote, dress], ["unfinished", tote.id, dress.id], "published", now);

  expect(names(result.changed)).toEqual(["Kente Structured Tote"]);
  expect(result.notReady).toEqual([unfinished]);
  expect(result.products.map(({ status }) => status)).toEqual(["draft", "published", "published"]);
  // Only what changed gets a new date.
  expect(result.products.map(({ updatedAt }) => updatedAt === now)).toEqual([false, true, false]);
});

test("every copy is a draft with its own name in web addresses", () => {
  const first = copyProduct(sampleVendorProducts, dress, now);
  const second = copyProduct([first, ...sampleVendorProducts], dress, now);
  expect(first).toMatchObject({ name: "Copy of Ankara Dress", slug: "ankara-dress-copy", status: "draft" });
  expect(second.slug).toBe("ankara-dress-copy-2");
  expect(new Set([dress.id, first.id, second.id]).size).toBe(3);
  expect(freeName("a", ["a", "a-2"])).toBe("a-3");

  // No page is built for a copy, so the list doesn't link to one.
  const pageOf = (product: VendorProduct) =>
    publicProductHref("amasfashion", sampleVendorProducts, product);
  expect(pageOf({ ...first, status: "published" })).toBeUndefined();
  expect(pageOf(dress)).toBe("/amasfashion/products/ankara-dress");
});

test("the downloaded list is safe to open in a spreadsheet", () => {
  const tricky = { ...earrings, name: '=SUM(1), "gold"', updatedAt: "2026-12-24T23:59:00Z" };
  const [headings, row, ...others] = productsAsCsv([tricky]).split("\r\n");
  expect(headings).toContain('"Product","Product code (SKU)","Category","Price (GHS)"');
  expect(row).toBe(
    `"'=SUM(1), ""gold""","AF-JWL-001","${earrings.category}","160","140","4","Published","Shop and marketplace","24 Dec 2026"`,
  );
  expect(others).toEqual([]);
  expect(updatedOnText("2026-01-02T00:00:00Z")).toBe("2 Jan 2026");
});

test("a product sold in the shop only isn't on the marketplace", () => {
  const store = findStorefront("amasfashion");
  if (store === undefined) {
    throw new Error("Ama's Fashion is missing");
  }
  expect(findStorefrontProduct(store, "kente-top")).toBeDefined();
  expect(findMarketplaceProduct(store, "kente-top")).toBeUndefined();
  expect(marketplaceProducts().some(({ name }) => name === "Kente Top")).toBe(false);
  expect(marketplaceProducts().some(({ name }) => name === "Kente Tunic")).toBe(true);
});
