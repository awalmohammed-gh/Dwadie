import { isOutOfStock } from "@/components/marketplace/ProductAvailability";
import { discountPercentage } from "@/components/marketplace/DiscountBadge";
import { allCategories } from "@/components/marketplace/MarketplaceCategories";
import { allOfGhana } from "@/lib/locations";
import type {
  MarketplaceFilters,
  MarketplaceProduct,
  ProductSort,
} from "@/lib/types";

// Choosing which products the marketplace shows (4.20, 4.27, MA3).
// Plain functions, no React, so the page, the filter sidebar and the mobile
// filter sheet all use exactly the same rules.

/** No filters: every price, out-of-stock products shown, every business. */
export const emptyFilters: MarketplaceFilters = {
  price: {},
  hideOutOfStock: false,
  businesses: [],
};

/** What the shopper has chosen outside the filters: the category pill, the
    location and the search text. */
export type MarketplaceChoices = {
  category: string | readonly string[];
  location: string;
  query: string;
};

// ── One rule each ────────────────────────────────────────────

// "All" matches every category.
function matchesCategory(product: MarketplaceProduct, category: MarketplaceChoices["category"]): boolean {
  if (typeof category !== "string") {
    return category.length === 0 || (product.category !== undefined && category.includes(product.category));
  }
  return category === allCategories || product.category === category;
}

// "All of Ghana" matches every town.
function matchesLocation(product: MarketplaceProduct, location: string): boolean {
  return location === allOfGhana || product.town === location;
}

// The search text, ignoring capitals and extra spaces, found in the product's
// name, business or category. An empty search matches everything.
function matchesQuery(product: MarketplaceProduct, query: string): boolean {
  const search = query.trim().toLowerCase();
  if (search === "") {
    return true;
  }
  const searchable = [product.name, product.businessName, product.category]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
  return searchable.includes(search);
}

function matchesPrice(product: MarketplaceProduct, filters: MarketplaceFilters): boolean {
  const { min, max } = filters.price;
  if (min !== undefined && product.price < min) {
    return false;
  }
  if (max !== undefined && product.price > max) {
    return false;
  }
  return true;
}

// The same rule as the availability label and the disabled button (PC3).
// A product whose stock isn't tracked counts as available.
function matchesStock(product: MarketplaceProduct, filters: MarketplaceFilters): boolean {
  return !filters.hideOutOfStock || !isOutOfStock(product.stockCount);
}

// No businesses ticked means every business.
function matchesBusiness(product: MarketplaceProduct, filters: MarketplaceFilters): boolean {
  if (filters.businesses.length === 0) {
    return true;
  }
  return (
    product.businessName !== undefined &&
    filters.businesses.includes(product.businessName)
  );
}

// Everything outside the filters: category, location and search.
function matchesChoices(product: MarketplaceProduct, choices: MarketplaceChoices): boolean {
  return (
    matchesCategory(product, choices.category) &&
    matchesLocation(product, choices.location) &&
    matchesQuery(product, choices.query)
  );
}

// ── The shown list ───────────────────────────────────────────

/** The products that match every choice and filter, in the chosen order. */
export function findProducts<Product extends MarketplaceProduct>(
  products: Product[],
  choices: MarketplaceChoices,
  filters: MarketplaceFilters,
  sort: ProductSort,
): Product[] {
  const matching = products.filter(
    (product) =>
      matchesChoices(product, choices) &&
      matchesPrice(product, filters) &&
      matchesStock(product, filters) &&
      matchesBusiness(product, filters),
  );
  return sortProducts(matching, sort);
}

/** The products in the chosen order. "recommended" keeps the list's order.
    Equal prices keep their order too, so the list never jumps about. */
export function sortProducts<Product extends MarketplaceProduct>(
  products: Product[],
  sort: ProductSort,
): Product[] {
  const sorted = [...products];
  if (sort === "price-low-high") {
    sorted.sort((a, b) => a.price - b.price);
  }
  if (sort === "price-high-low") {
    sorted.sort((a, b) => b.price - a.price);
  }
  if (sort === "highest-discount") {
    sorted.sort((a, b) => discountPercentage(b.originalPrice, b.price) - discountPercentage(a.originalPrice, a.price));
  }
  return sorted;
}

// ── Counts for the filter options (FC2) ──────────────────────
// Each option's count says how many products it would show, given every
// other choice. So a count leaves out its own filter group: ticking a
// second business adds to the list, it doesn't narrow it.

/** One business and how many of its products would show. */
export type BusinessOption = {
  name: string;
  count: number;
};

/** Every business in the list, in the order they first appear, with how many
    of their products match the other choices and filters. Businesses with 0
    stay in the list, so options don't jump around (FC5). */
export function countBusinesses(
  products: MarketplaceProduct[],
  choices: MarketplaceChoices,
  filters: MarketplaceFilters,
): BusinessOption[] {
  const options: BusinessOption[] = [];
  for (const product of products) {
    const name = product.businessName;
    if (name === undefined) {
      continue;
    }
    let option = options.find((existing) => existing.name === name);
    if (option === undefined) {
      option = { name, count: 0 };
      options.push(option);
    }
    if (
      matchesChoices(product, choices) &&
      matchesPrice(product, filters) &&
      matchesStock(product, filters)
    ) {
      option.count += 1;
    }
  }
  return options;
}

/** How many products the "In stock" option would show. */
export function countAvailable(
  products: MarketplaceProduct[],
  choices: MarketplaceChoices,
  filters: MarketplaceFilters,
): number {
  return products.filter(
    (product) =>
      matchesChoices(product, choices) &&
      matchesPrice(product, filters) &&
      matchesBusiness(product, filters) &&
      !isOutOfStock(product.stockCount),
  ).length;
}

// Round amounts for the price slider. They grow further apart, because most
// products cost little and a few cost thousands.
const roundPrices = [0, 50, 100, 150, 200, 300, 500, 750, 1000, 2000, 3000, 5000, 7500, 10000, 20000, 50000];

/** The amounts the price slider stops at (17.44): the round amounts up to the
    first one that covers the dearest product. */
export function priceSliderStops(products: MarketplaceProduct[]): number[] {
  const dearest = Math.max(0, ...products.map(({ price }) => price));
  const below = roundPrices.filter((price) => price < dearest);
  const top = roundPrices.find((price) => price >= dearest) ?? Math.ceil(dearest);
  return [...below, top];
}

/** How many filters are on, for the mobile filter button's count (4.22):
    the price range counts once, "In stock" once, each business once. */
export function countActiveFilters(filters: MarketplaceFilters): number {
  let count = filters.businesses.length;
  if (filters.price.min !== undefined || filters.price.max !== undefined) {
    count += 1;
  }
  if (filters.hideOutOfStock) {
    count += 1;
  }
  return count;
}
