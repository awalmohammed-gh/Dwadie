// The rules of the dashboard's Products page (18.1): finding, sorting,
// counting, publishing, copying, deleting and downloading the vendor's
// products. Every change gives a new list, so the page only shows it.

import { sampleStoreSlug } from "@/lib/sample-store";
import { productStatusLabels, sampleVendorProducts } from "@/lib/products";
import type {
  ProductPlace,
  ProductStockLevel,
  VendorProduct,
  VendorProductStatus,
} from "@/lib/types";

// ── Stock ────────────────────────────────────────────────────

/** With this many left or fewer, the vendor is told stock is low. */
export const lowStockLimit = 5;

/** How many are left, all options together. Undefined when the vendor
    doesn't count them. */
export function stockCount(product: VendorProduct): number | undefined {
  if (product.variants.length === 0) {
    return product.stock;
  }

  let total = 0;
  for (const { stock } of product.variants) {
    // One option that isn't counted: the total isn't known either.
    if (stock === undefined) {
      return undefined;
    }
    total += stock;
  }
  return total;
}

export function stockLevel(product: VendorProduct): ProductStockLevel {
  const count = stockCount(product);
  if (product.availability === "out_of_stock" || count === 0) {
    return "out";
  }
  if (count !== undefined && count <= lowStockLimit) {
    return "low";
  }
  return "in";
}

/** The stock in words, e.g. "24 in stock". */
export function stockText(product: VendorProduct): string {
  const count = stockCount(product);
  const level = stockLevel(product);
  if (level === "out") {
    return "Out of stock";
  }
  if (count === undefined) {
    return "In stock";
  }
  return level === "low" ? `Only ${count} left` : `${count} in stock`;
}

/** The options that ran out while others are left, e.g. "XL is out". */
export function soldOutOptionsText(product: VendorProduct): string | undefined {
  const soldOut = product.variants.filter(({ available, stock }) => !available || stock === 0);
  if (soldOut.length === 0 || stockLevel(product) === "out") {
    return undefined;
  }
  if (soldOut.length === 1) {
    return `${soldOut[0]?.name} is out`;
  }
  return `${soldOut.length} options are out`;
}

// ── Where products are sold ──────────────────────────────────

export const productPlaceLabels: Record<ProductPlace, string> = {
  everywhere: "Shop and marketplace",
  shop: "Shop only",
  marketplace: "Marketplace only",
};

/** The page shoppers see, or undefined when there is none.

    TEMPORARY until the backend: the pages are built from the sample
    products, so a product added, copied or published here has no page yet. */
export function publicProductHref(product: VendorProduct): string | undefined {
  const hasPage = sampleVendorProducts.some(
    ({ slug, status }) => slug === product.slug && status === "published",
  );
  if (!hasPage || product.status !== "published") {
    return undefined;
  }
  if (product.soldIn === "marketplace") {
    return `/marketplace/${sampleStoreSlug}/${product.slug}`;
  }
  return `/${sampleStoreSlug}/products/${product.slug}`;
}

/** The address of the product's main photo, if it has one. */
export function mainPhoto({ images }: VendorProduct): string | undefined {
  const main = images.find(({ isPrimary }) => isPrimary) ?? images[0];
  return main?.url;
}

// ── Finding and sorting ──────────────────────────────────────

export type ProductFilters = {
  query: string;
  category: string;
  status: VendorProductStatus | "all";
  stock: ProductStockLevel | "all";
};

export const noProductFilters: ProductFilters = {
  query: "",
  category: "all",
  status: "all",
  stock: "all",
};

/** The products that fit every filter. */
export function filterVendorProducts(
  products: VendorProduct[],
  { query, category, status, stock }: ProductFilters,
): VendorProduct[] {
  const words = query.trim().toLowerCase();

  return products.filter((product) => {
    const fitsWords = [product.name, product.category, product.slug, product.sku ?? ""].some(
      (text) => text.toLowerCase().includes(words),
    );
    const fitsCategory = category === "all" || product.category === category;
    const fitsStatus = status === "all" || product.status === status;
    const fitsStock = stock === "all" || stockLevel(product) === stock;
    return fitsWords && fitsCategory && fitsStatus && fitsStock;
  });
}

/** How many products each status has, and all together. */
export function countByStatus(
  products: VendorProduct[],
): Record<VendorProductStatus | "all", number> {
  const counts = { all: products.length, published: 0, draft: 0, archived: 0 };
  for (const { status } of products) {
    counts[status] += 1;
  }
  return counts;
}

export type ProductOrder =
  | "newest"
  | "updated"
  | "name"
  | "lowest-price"
  | "highest-price"
  | "lowest-stock";

/** What a shopper pays before choosing an option. */
export function priceToPay(product: VendorProduct): number {
  return product.discountPrice ?? product.price;
}

/** For "Least stock first": out of stock counts as 0, and products that
    aren't counted come last. */
function stockForOrder(product: VendorProduct): number {
  if (stockLevel(product) === "out") {
    return 0;
  }
  return stockCount(product) ?? Number.MAX_SAFE_INTEGER;
}

const compareProducts: Record<
  Exclude<ProductOrder, "newest">,
  (a: VendorProduct, b: VendorProduct) => number
> = {
  updated: (a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt),
  name: (a, b) => a.name.localeCompare(b.name, "en"),
  "lowest-price": (a, b) => priceToPay(a) - priceToPay(b),
  "highest-price": (a, b) => priceToPay(b) - priceToPay(a),
  "lowest-stock": (a, b) => stockForOrder(a) - stockForOrder(b),
};

/** The products in the chosen order. "Newest" is the list's own order: a new
    product is put first. */
export function sortVendorProducts(
  products: VendorProduct[],
  order: ProductOrder,
): VendorProduct[] {
  return order === "newest" ? products : [...products].sort(compareProducts[order]);
}

// ── Changing products ────────────────────────────────────────

/** What a product still needs before it can be published, e.g. "a price". */
export function missingToPublish(product: VendorProduct): string | undefined {
  const missing: string[] = [];
  if (product.category === "") {
    missing.push("a category");
  }
  if (!(product.price > 0)) {
    missing.push("a price");
  }
  return missing.length > 0 ? missing.join(" and ") : undefined;
}

/** Publishes or unpublishes the chosen products. A product that isn't ready
    to publish stays as it is, and is given back in `notReady`. */
export function changeStatus(
  products: VendorProduct[],
  ids: string[],
  status: "published" | "draft",
  updatedAt: string,
): { products: VendorProduct[]; changed: VendorProduct[]; notReady: VendorProduct[] } {
  const changed: VendorProduct[] = [];
  const notReady: VendorProduct[] = [];

  const nextProducts = products.map((product) => {
    if (!ids.includes(product.id) || product.status === status) {
      return product;
    }
    if (status === "published" && missingToPublish(product) !== undefined) {
      notReady.push(product);
      return product;
    }
    const changedProduct: VendorProduct = { ...product, status, updatedAt };
    changed.push(changedProduct);
    return changedProduct;
  });

  return { products: nextProducts, changed, notReady };
}

/** `wanted`, or the first of "wanted-2", "wanted-3" and so on that is free. */
export function freeName(wanted: string, taken: string[]): string {
  let name = wanted;
  for (let number = 2; taken.includes(name); number += 1) {
    name = `${wanted}-${number}`;
  }
  return name;
}

/** A draft copy of a product, with its own name and address. The product code
    stays with the original: two products can't share one. */
export function copyProduct(
  products: VendorProduct[],
  product: VendorProduct,
  updatedAt: string,
): VendorProduct {
  const slug = freeName(
    `${product.slug}-copy`,
    products.map((other) => other.slug),
  );
  const id = freeName(
    `prod-${slug}`,
    products.map((other) => other.id),
  );
  return {
    ...product,
    id,
    slug,
    name: `Copy of ${product.name}`,
    sku: undefined,
    status: "draft",
    updatedAt,
  };
}

// ── Dates ────────────────────────────────────────────────────

const dayMonthYear = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

/** "24 Dec 2026" from a product's updatedAt. */
export function updatedOnText(updatedAt: string): string {
  return dayMonthYear.format(new Date(updatedAt));
}

// ── Downloading the list ─────────────────────────────────────

/** One value of the file. Quotes keep commas and line breaks inside it. A
    value a spreadsheet would run as a formula starts with ' instead. */
function csvValue(value: string | number): string {
  const text = String(value);
  const isFormula = typeof value === "string" && /^[=+\-@\t\r]/.test(value);
  return `"${(isFormula ? `'${text}` : text).replaceAll('"', '""')}"`;
}

/** The products as a file that opens in Excel or Google Sheets. */
export function productsAsCsv(products: VendorProduct[]): string {
  const headings = [
    "Product",
    "Product code (SKU)",
    "Category",
    "Price (GHS)",
    "Discount price (GHS)",
    "Stock",
    "Status",
    "Sold in",
    "Last updated",
  ];
  const rows = products.map((product) => [
    product.name,
    product.sku ?? "",
    product.category,
    product.price,
    product.discountPrice ?? "",
    stockCount(product) ?? stockText(product),
    productStatusLabels[product.status],
    productPlaceLabels[product.soldIn],
    updatedOnText(product.updatedAt),
  ]);
  return [headings, ...rows].map((row) => row.map(csvValue).join(",")).join("\r\n");
}
