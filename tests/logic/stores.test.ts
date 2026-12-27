import { existsSync } from "node:fs";
import { expect, test } from "@playwright/test";
import {
  findProducts,
  emptyFilters,
  type MarketplaceChoices,
} from "@/lib/marketplace-filters";
import { allCategories } from "@/components/marketplace/MarketplaceCategories";
import { allOfGhana } from "@/lib/locations";
import { marketplaceProducts } from "@/lib/marketplace-listings";
import { storeCategoryLinks, toStoreProductCard } from "@/lib/store-catalog";
import { storeColours } from "@/lib/store-colours";
import { websiteFor } from "@/lib/store-website";
import {
  descriptionParts,
  firstSelection,
  isValueAvailable,
  productPhotos,
  productPrice,
  quickAddFor,
  sampleStorefronts,
  storefrontProducts,
  variantForSelection,
} from "@/lib/storefront";
import type { StoreWebsiteDestination } from "@/lib/types";
import { formatWhatsAppNumber } from "@/lib/whatsapp";

// Every store's products and website must fit together: no featured product
// that isn't sold, no button to a missing page, no missing picture.

for (const store of sampleStorefronts) {
  test(`${store.name}: everything its website points to exists`, () => {
    const website = websiteFor(store);
    const products = storefrontProducts(store);
    const productSlugs = products.map((product) => product.slug);
    const categorySlugs = storeCategoryLinks(store).map((category) => category.slug);

    expect(new Set(productSlugs).size, "two products share an address").toBe(productSlugs.length);
    expect(productSlugs).toEqual(expect.arrayContaining(website.featuredProductSlugs));
    expect(productSlugs).toEqual(expect.arrayContaining(website.newArrivalSlugs ?? []));
    expect(categorySlugs).toEqual(expect.arrayContaining(website.featuredCategorySlugs));

    const banners = [
      website.promotion,
      website.secondPromotion,
      ...(website.heroTiles ?? []),
    ];

    const destinations: (StoreWebsiteDestination | undefined)[] = [
      website.hero.action.to,
      website.hero.secondaryAction?.to,
      ...banners.map((banner) => banner?.action.to),
    ];
    for (const destination of destinations) {
      if (destination?.page === "product") {
        expect(productSlugs).toContain(destination.productSlug);
      }
      if (destination?.page === "collection") {
        expect(categorySlugs).toContain(destination.categorySlug);
      }
    }

    const pictures = [
      store.logoSrc,
      store.coverSrc,
      website.hero.image?.src,
      ...banners.map((banner) => banner?.image?.src),
      website.story.image?.src,
      ...products.flatMap(productPhotos),
    ];
    for (const picture of pictures) {
      if (picture !== undefined) {
        expect(existsSync(`public${picture}`), `${picture} is missing`).toBe(true);
      }
    }
  });

  test(`${store.name}: can take orders and is readable`, () => {
    expect(formatWhatsAppNumber(store.whatsAppNumber)).toBeDefined();

    const { brandColours } = websiteFor(store);
    const colours = storeColours(brandColours);
    expect(colours.primaryIsVendors).toBe(brandColours?.primary !== undefined);
    expect(colours.accentIsVendors).toBe(brandColours?.accent !== undefined);
  });
}

const amasFashion = sampleStorefronts[0];
if (amasFashion === undefined) {
  throw new Error("There are no sample stores");
}
const products = storefrontProducts(amasFashion);

function productNamed(slug: string) {
  const product = products.find((candidate) => candidate.slug === slug);
  if (product === undefined) {
    throw new Error(`Ama's Fashion has no ${slug}`);
  }
  return product;
}

test("a size that ran out can't be chosen", () => {
  const dress = productNamed("ankara-dress");
  const selection = firstSelection(dress);
  expect(variantForSelection(dress, selection)?.available).toBe(true);
  expect(isValueAvailable(dress, selection, "Size", "M")).toBe(true);
  expect(isValueAvailable(dress, selection, "Size", "XL")).toBe(false);
});

test("one tap adds only products with nothing to choose", () => {
  expect(quickAddFor(amasFashion, productNamed("ankara-dress"))).toBeUndefined();
  expect(quickAddFor(amasFashion, productNamed("adinkra-earrings"))?.item).toMatchObject({
    productSlug: "adinkra-earrings",
    variantName: "",
    quantity: 1,
  });
});

test("an option at the sale price keeps the full price to cross out", () => {
  const sneakers = sampleStorefronts
    .flatMap(storefrontProducts)
    .find((product) => product.slug === "classic-low-sneakers");
  if (sneakers === undefined) {
    throw new Error("Hood Hub has no classic-low-sneakers");
  }
  const variant = variantForSelection(sneakers, firstSelection(sneakers));
  expect(productPrice(sneakers, variant)).toEqual({ current: 320, original: 400 });

  // An option with a price of its own shows only that price.
  const dearer = { id: "v", name: "46", price: 350, available: true };
  expect(productPrice(sneakers, dearer)).toEqual({ current: 350 });
  expect(productPrice({ ...sneakers, discountPrice: undefined }, dearer)).toEqual({ current: 350 });
});

test("a description's summary and details", () => {
  expect(descriptionParts("Short words.\n\nMore words.\n\nThe end.")).toEqual({
    summary: "Short words.",
    details: "More words.\n\nThe end.",
  });
  const whole = { summary: "Only this.", details: "Only this." };
  expect(descriptionParts(" Only this. ")).toEqual(whole);
  const longStart = `${"word ".repeat(40)}.\n\nMore.`;
  expect(descriptionParts(longStart).summary).toBe(longStart);
  expect(descriptionParts("")).toEqual({ summary: "", details: "" });
});

test("the marketplace's search, filters and sorting", () => {
  const all = marketplaceProducts();
  const everything: MarketplaceChoices = { category: allCategories, location: allOfGhana, query: "" };
  const find = (
    choices: Partial<MarketplaceChoices>,
    filters = emptyFilters,
    sort: Parameters<typeof findProducts>[3] = "recommended",
  ) => findProducts(all, { ...everything, ...choices }, filters, sort);

  expect(find({})).toHaveLength(all.length);
  expect(find({ query: "no such thing" })).toEqual([]);

  const kente = find({ query: " KENTE " });
  expect(kente.length).toBeGreaterThan(0);
  expect(kente.every((product) => /kente/i.test(`${product.name} ${product.businessName}`))).toBe(true);

  const cheapest = find({}, { ...emptyFilters, price: { min: 50, max: 200 } }, "price-low-high");
  const prices = cheapest.map((product) => product.price);
  expect(prices.length).toBeGreaterThan(1);
  expect(prices).toEqual([...prices].sort((a, b) => a - b));
  expect(prices.every((price) => price >= 50 && price <= 200)).toBe(true);

  const inStock = find({}, { ...emptyFilters, hideOutOfStock: true });
  expect(inStock.length).toBeLessThan(all.length);
});

test("a store's product card lists only the sizes that can be bought", () => {
  const store = sampleStorefronts.find((one) => one.slug === "amasfashion")!;
  const sizesOf = (slug: string) =>
    storefrontProducts(store)
      .filter((product) => product.slug === slug)
      .map((product) => toStoreProductCard(store, product).sizeOptions);

  // The dress also comes in XL, which is sold out.
  expect(sizesOf("ankara-dress")).toEqual([["S", "M", "L"]]);
  expect(sizesOf("adinkra-earrings")).toEqual([undefined]);
});
