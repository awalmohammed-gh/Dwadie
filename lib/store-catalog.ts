import { coloursIn } from "@/lib/colour-names";
import { storeCollectionHref } from "@/lib/store-website";
import {
  productPhotos,
  productPrice,
  singleCartItem,
  storefrontCategoryDetails,
  storefrontProductHref,
  storefrontProducts,
} from "@/lib/storefront";
import type {
  SearchableStoreProduct,
  StoreCategoryLink,
  StorefrontStore,
  StoreProductCard,
  VendorCategory,
  VendorProduct,
} from "@/lib/types";
import { unitPriceText } from "@/lib/unit-price";

// A store's products and categories as its website lists them (Phase 16,
// 16.17 to 16.24).
//
// Everything here reads the store's dashboard data through
// lib/storefront.ts (VS11): only published products and active categories
// that have products ever appear, the same rules as the store page.

// ── Product metadata helpers ─────────────────────────────────

/** Extracts a trailing or parenthesized unit, weight or volume from a
    product name or description when actually stated (for example "5kg",
    "250g", "250ml", "1L"), without inventing measurements. The name comes
    first, then a grocery's "Weight or amount" or a perfume's "Bottle size" from
    the product form, unless the shopper chooses the size, then the description. */
export function productUnit(product: VendorProduct): string | undefined {
  const unitPattern = /\b(\d+(?:\.\d+)?\s*(?:kg|g|ml|l|L|oz|pack|pcs))\b/;
  const fromName = product.name.match(unitPattern)?.[1];
  if (fromName !== undefined) {
    return fromName.replace(/\s+/g, "");
  }
  const sizeNames = ["Weight or amount", "Bottle size"];
  const answer = product.details?.find(({ name }) => sizeNames.includes(name))?.value;
  const isChosen = product.optionGroups.some(({ name }) => sizeNames.includes(name));
  if (answer !== undefined && !isChosen) {
    return answer;
  }
  const fromDescription = product.description.match(unitPattern)?.[1];
  return fromDescription?.replace(/\s+/g, "");
}

/** "Shea Oil (250ml)" as "Shea Oil", for a design that shows the size on a
    line of its own (17.35). */
export function nameWithoutSize(name: string): string {
  return name.replace(/\s*\(\d+(?:\.\d+)?\s*(?:kg|g|ml|l|oz|pack|pcs)\)$/i, "");
}

/** Extracts up to three concise specification lines from a product's real
    description (split on sentences or semicolons) so the Tech template can
    surface factual product details when available. */
function extractProductSpecs(product: VendorProduct): string[] | undefined {
  const parts = product.description
    .split(/[.;]\s+/)
    .map((line) => line.replace(/\.$/, "").trim())
    .filter((line) => line.length >= 6 && line.length <= 58);

  if (parts.length === 0) {
    return undefined;
  }
  return parts.slice(0, 3);
}

/** The colours a product comes in: its options, or else the vendor's answer
    in the product form. Each on its own, e.g. ["White", "Burgundy"]. */
function productColours(product: VendorProduct): string[] {
  const answer = (product.details ?? []).find(({ name }) => /^colou?r$/i.test(name.trim()));
  const answers = extractColourOptions(product) ?? [answer?.value ?? ""];
  return [...new Set(answers.flatMap(coloursIn))];
}

/** Extracts available colour names when the vendor defined a Colour or
    Color option group on the product. */
function extractColourOptions(product: VendorProduct): string[] | undefined {
  const colourGroup = product.optionGroups.find((group) => {
    const normalized = group.name.trim().toLowerCase();
    return normalized === "colour" || normalized === "color" || normalized === "colours" || normalized === "colors";
  });
  if (colourGroup === undefined || colourGroup.values.length === 0) {
    return undefined;
  }
  return colourGroup.values;
}

type CardOption = NonNullable<StoreProductCard["options"]>[number];

/** What a shopper chooses, such as the size, with the values that can be
    bought: those in at least one available option. */
function optionsToBuy(product: VendorProduct): CardOption[] {
  const available = product.variants.filter((variant) => variant.available);
  return product.optionGroups.map(({ name, values }, place) => {
    // An option is named after its values in the groups' order: "White / 42".
    const toBuy = available.map((variant) => variant.name.split(" / ")[place]);
    return { name, values: values.filter((value) => toBuy.includes(value)) };
  });
}

/** The sizes a shopper can buy, when the product has sizes. */
function sizesIn(options: CardOption[]): string[] | undefined {
  return options.find(({ name }) =>
    ["size", "sizes", "bottle size"].includes(name.trim().toLowerCase()),
  )?.values;
}

// ── Product cards ────────────────────────────────────────────

/** A product as the website's product card shows it, derived strictly from
    the vendor's real dashboard product entry. */
export function toStoreProductCard(
  store: StorefrontStore,
  product: VendorProduct,
): StoreProductCard {
  const price = productPrice(product, undefined);
  const options = optionsToBuy(product);
  const kind = categoryOfProduct(store, product)?.marketplaceCategory ?? store.category;
  return {
    slug: product.slug,
    name: product.name,
    category: product.category,
    href: storefrontProductHref(store, product.slug),
    imageSrc: productPhotos(product)[0],
    price: price.current,
    originalPrice: price.original,
    outOfStock: product.availability === "out_of_stock",
    hasOptions: product.optionGroups.length > 0,
    cartItem: singleCartItem(product),
    specs: extractProductSpecs(product),
    details: product.details,
    unitLabel: productUnit(product),
    unitPrice: unitPriceText(product, price.current, kind === "Groceries"),
    colourOptions: extractColourOptions(product),
    colours: productColours(product),
    sizeOptions: sizesIn(options),
    options,
  };
}

/** Cards for every visible product of the store, in the store's order. */
export function storeProductCards(store: StorefrontStore): StoreProductCard[] {
  return storefrontProducts(store).map((product) => toStoreProductCard(store, product));
}

/** The products or categories with these slugs, in the order given. A slug
    that is not among them is skipped, so a removed product never leaves a
    broken card on the homepage. */
export function pickBySlug<Item extends { slug: string }>(
  items: Item[],
  slugs: string[],
): Item[] {
  const picked: Item[] = [];
  for (const slug of slugs) {
    const item = items.find((candidate) => candidate.slug === slug);
    if (item !== undefined) {
      picked.push(item);
    }
  }
  return picked;
}

// ── Categories ───────────────────────────────────────────────

/** The store's visible products in one category. */
function productsInCategory(
  store: StorefrontStore,
  category: VendorCategory,
): VendorProduct[] {
  return storefrontProducts(store).filter(
    (product) => product.category === category.name,
  );
}

/** A category as the website lists it, with its page, its product count
    and a photo: its own, or else its first product's. */
function toCategoryLink(
  store: StorefrontStore,
  category: VendorCategory,
): StoreCategoryLink {
  const products = productsInCategory(store, category);

  let imageSrc = category.imageSrc;
  if (imageSrc === undefined && products[0] !== undefined) {
    imageSrc = productPhotos(products[0])[0];
  }

  return {
    name: category.name,
    slug: category.slug,
    kind: category.marketplaceCategory ?? store.category,
    href: storeCollectionHref(store, category.slug),
    description: category.description.trim() !== "" ? category.description : undefined,
    productCount: products.length,
    imageSrc,
  };
}

/** Every category the website lists: active, with visible products, in
    the dashboard's order. */
export function storeCategoryLinks(store: StorefrontStore): StoreCategoryLink[] {
  return storefrontCategoryDetails(store).map((category) =>
    toCategoryLink(store, category),
  );
}

/** The listed category a product belongs to, or undefined when its
    category is hidden or has been removed. */
export function categoryOfProduct(
  store: StorefrontStore,
  product: VendorProduct,
): VendorCategory | undefined {
  return storefrontCategoryDetails(store).find(
    (category) => category.name === product.category,
  );
}

/** The store's products of one kind, such as "Electronics", by slug. */
export function productSlugsOfKind(store: StorefrontStore, kind: string): string[] {
  return storefrontProducts(store)
    .filter((product) => {
      const category = categoryOfProduct(store, product);
      return (category?.marketplaceCategory ?? store.category) === kind;
    })
    .map(({ slug }) => slug);
}

// ── Search ───────────────────────────────────────────────────

/** The words a search looks in: a product's name, category, description and
    details, such as its scent notes. In small letters. */
function searchTextOf(product: VendorProduct): string {
  const details = (product.details ?? []).map(({ value }) => value);
  return [product.name, product.category, product.description, ...details]
    .join(" ")
    .toLowerCase();
}

/** Every visible product's card with the words a search looks in. The search
    page matches them in the browser with matchingCards
    (lib/store-listing.ts). */
export function searchableStoreProducts(store: StorefrontStore): SearchableStoreProduct[] {
  return storefrontProducts(store).map((product) => ({
    card: toStoreProductCard(store, product),
    searchText: searchTextOf(product),
  }));
}
