import {
  featuredBusinesses,
  marketplaceCategories,
  moreBusinesses,
} from "@/lib/marketplace";
import { sampleTopProducts } from "@/lib/dashboard";
import { formatCedis } from "@/lib/format-price";
import { sampleStoreSlug } from "@/lib/sample-store";
import { townOf } from "@/lib/store-website";
import {
  findStorefront,
  findStorefrontProduct,
  productPhotos,
  productPrice,
  sampleStorefronts,
  storefrontCategoryDetails,
  storefrontHref,
  storefrontProducts,
} from "@/lib/storefront";
import type {
  BusinessSuggestion,
  HomeBusiness,
  HomeBusinessCard,
  HomeCategoryId,
  HomeProduct,
  MarketplaceListing,
  ProductSuggestion,
  StorefrontStore,
  SuggestionSource,
  VendorProduct,
} from "@/lib/types";

// The marketplace's lists, built from the stores' own products (Phase 16,
// 16.37, decision VS11).
//
// A product has one source: the vendor's dashboard. The marketplace
// homepage, the /marketplace page, the store website and the dashboard all
// read the same product, so a price or photo changed in the dashboard
// changes everywhere. The marketplace homepage only chooses which products
// it shows, by store and product slug; everything shown comes from the
// store.
//
// Kept apart from lib/marketplace.ts, which lib/storefront.ts imports:
// importing lib/storefront.ts there would make the two files need each
// other.

// ── Addresses ────────────────────────────────────────────────

/** A product's page on the marketplace, e.g.
    "/marketplace/amasfashion/ankara-dress" (16.39). Dwadie's own page for
    the product, which names the store and leads to its website. */
export function marketplaceProductHref(store: StorefrontStore, productSlug: string): string {
  return `/marketplace/${store.slug}/${productSlug}`;
}

// ── Categories ───────────────────────────────────────────────

/** Whether some text is one of the marketplace's category names. */
function isMarketplaceCategory(
  name: string,
): name is Exclude<HomeCategoryId, "All"> {
  return name !== "All" && marketplaceCategories.some((category) => category === name);
}

/** The marketplace category a product is listed under: its store category's
    own choice (e.g. Bolga Weavers' "Bags" is "Fashion"), or else the
    store's category. Undefined when neither is a marketplace category. */
export function marketplaceCategoryOf(
  store: StorefrontStore,
  product: VendorProduct,
): Exclude<HomeCategoryId, "All"> | undefined {
  const storeCategory = storefrontCategoryDetails(store).find(
    (category) => category.name === product.category,
  );
  const name = storeCategory?.marketplaceCategory ?? store.category;
  if (isMarketplaceCategory(name)) {
    return name;
  }
  return undefined;
}

// ── The marketplace homepage (16.37) ─────────────────────────

/** A product chosen for the homepage, by its store and its own slug. */
type ProductReference = {
  storeSlug: string;
  productSlug: string;
};

/** A curated selection of products for the homepage's trending shelf. */
const trendingProductReferences: ProductReference[] = [
  { storeSlug: "amasfashion", productSlug: "ankara-dress" },
  { storeSlug: "kojosgadgets", productSlug: "wireless-earbuds" },
  { storeSlug: "bolgaweavers", productSlug: "wooden-utensil-set" },
  { storeSlug: "hoodhub", productSlug: "leather-sandals" },
  { storeSlug: "bolgaweavers", productSlug: "kente-handbag" },
  { storeSlug: "kojosgadgets", productSlug: "smartwatch" },
  { storeSlug: "amasfashion", productSlug: "adinkra-earrings" },
  { storeSlug: "amasfashion", productSlug: "kente-top" },
  { storeSlug: "bolgaweavers", productSlug: "woven-basket" },
  { storeSlug: "abenasnaturals", productSlug: "shea-butter" },
  { storeSlug: "amaskitchen", productSlug: "jollof-party-pack" },
  { storeSlug: "kojosgadgets", productSlug: "bluetooth-speaker" },
];

const featuredProductReferences: ProductReference[] = [
  { storeSlug: "bolgaweavers", productSlug: "kente-cushion" },
  { storeSlug: "naaksbeads", productSlug: "beaded-necklace" },
  { storeSlug: "bolgaweavers", productSlug: "earthenware-pot" },
  { storeSlug: "abenasnaturals", productSlug: "shea-oil" },
];

/** Editorial order for the demo catalog, which has no published dates. */
const newArrivalReferences: ProductReference[] = [
  { storeSlug: "amasfashion", productSlug: "kente-tunic" },
  { storeSlug: "kojosgadgets", productSlug: "everyday-work-laptop" },
  { storeSlug: "abenasnaturals", productSlug: "brightening-face-cream" },
  { storeSlug: "kofissnacks", productSlug: "plantain-chips" },
];

/** A store's product as a homepage card, or undefined when it cannot show:
    the store or product is gone or not published, it has no photo, or its
    category is not a marketplace one. */
function toHomeProduct(store: StorefrontStore, product: VendorProduct): HomeProduct | undefined {
  const imageSrc = productPhotos(product)[0];
  const category = marketplaceCategoryOf(store, product);
  if (imageSrc === undefined || category === undefined) {
    return undefined;
  }

  const { current, original } = productPrice(product, undefined);
  const hasDiscount = original !== undefined && original > current;

  return {
    id: `${store.slug}-${product.slug}`,
    name: product.name,
    vendorName: store.name,
    vendorSlug: store.slug,
    productSlug: product.slug,
    productHref: marketplaceProductHref(store, product.slug),
    vendorHref: storefrontHref(store),
    price: formatCedis(current),
    numericPrice: current,
    originalPrice: hasDiscount ? formatCedis(original) : undefined,
    discountPercent: hasDiscount ? Math.round((1 - current / original) * 100) : undefined,
    inStock: product.availability !== "out_of_stock",
    requiresOptions: product.optionGroups.length > 0,
    location: townOf(store.location),
    category,
    imageSrc,
  };
}

/** Homepage cards for these references, skipping any that cannot show. */
function homeProductsFor(references: ProductReference[]): HomeProduct[] {
  const products: HomeProduct[] = [];
  for (const reference of references) {
    const store = findStorefront(reference.storeSlug);
    const product = store && findStorefrontProduct(store, reference.productSlug);
    if (store && product) {
      const card = toHomeProduct(store, product);
      if (card) products.push(card);
    }
  }
  return products;
}

/** "Flash Sales" on the homepage: products on a timed sale. The sample
    stores have no timed sales, so this is empty and the shelf shows its
    "no timed sales" message. When the backend sends sales with an end
    time, build the cards here and the shelf fills in by itself. */
export function flashSaleHomeProducts(): HomeProduct[] {
  return [];
}

/** "Top Selling Products" on the homepage: best sellers, highest first.
    There is no sales data yet, so this is empty and the panel shows "Sales
    rankings are coming soon". When the backend sends order totals, rank
    the products here and the panel shows them. */
export function topSellingHomeProducts(): HomeProduct[] {
  return [];
}

/** "Trending Products" on the homepage: the sample store's most viewed
    products (from the dashboard's sample figures) first, then a curated
    list, with any product that appears twice kept once. */
export function trendingHomeProducts(): HomeProduct[] {
  const demoStore = findStorefront(sampleStoreSlug);
  const demoProducts = demoStore ? storefrontProducts(demoStore) : [];
  const viewed = sampleTopProducts.flatMap(({ name }) => {
    const match = demoProducts.find((product) => product.name === name);
    return match ? [{ storeSlug: sampleStoreSlug, productSlug: match.slug }] : [];
  });
  const products = homeProductsFor([...viewed, ...trendingProductReferences]);
  const unique = new Map(products.map((product) => [product.id, product]));
  return [...unique.values()];
}

export function featuredHomeProducts(): HomeProduct[] {
  return homeProductsFor(featuredProductReferences);
}

export function newArrivalHomeProducts(): HomeProduct[] {
  return homeProductsFor(newArrivalReferences);
}

export function marketplaceHomeProducts(): HomeProduct[] {
  return sampleStorefronts.flatMap((store) =>
    storefrontProducts(store).flatMap((product) => {
      const card = toHomeProduct(store, product);
      return card ? [card] : [];
    }),
  );
}

/** A business card with its store website's address (16.38). A business
    whose store has no website is left out. */
function toBusinessCards(businesses: HomeBusiness[]): HomeBusinessCard[] {
  const cards: HomeBusinessCard[] = [];
  for (const business of businesses) {
    const store = findStorefront(business.storeSlug);
    if (store !== undefined) {
      cards.push({ ...business, storeHref: storefrontHref(store), verified: store.verified });
    }
  }
  return cards;
}

/** "Discover businesses" on the marketplace homepage. */
export function featuredBusinessCards(): HomeBusinessCard[] {
  return toBusinessCards(featuredBusinesses);
}

/** "More businesses to discover" on the marketplace homepage. */
export function moreBusinessCards(): HomeBusinessCard[] {
  return toBusinessCards(moreBusinesses);
}

// ── The /marketplace page (16.37) ────────────────────────────

/** A store's product as a /marketplace card. Products without a
    marketplace category are still listed, under no category. */
export function toMarketplaceProduct(
  store: StorefrontStore,
  product: VendorProduct,
): MarketplaceListing {
  const price = productPrice(product, undefined);

  // Stock: the dashboard records only in or out of stock, not how many,
  // so only "out of stock" (0) is shown.
  let stockCount: number | undefined;
  if (product.availability === "out_of_stock") {
    stockCount = 0;
  }

  return {
    id: `${store.slug}-${product.slug}`,
    name: product.name,
    businessName: store.name,
    vendorSlug: store.slug,
    productSlug: product.slug,
    vendorHref: storefrontHref(store),
    category: marketplaceCategoryOf(store, product),
    town: townOf(store.location),
    imageSrc: productPhotos(product)[0],
    price: price.current,
    originalPrice: price.original,
    stockCount,
    href: marketplaceProductHref(store, product.slug),
    requiresOptions: product.optionGroups.length > 0,
  };
}

/** Every published product of every store, store by store, for the
    /marketplace page. */
export function marketplaceProducts(): MarketplaceListing[] {
  return sampleStorefronts.flatMap((store) =>
    storefrontProducts(store).map((product) => toMarketplaceProduct(store, product)),
  );
}

/** What the /marketplace search suggests: every store's products and the
    stores themselves, whose suggestions lead to their websites. */
export function marketplaceSuggestionSource(): SuggestionSource {
  const products: ProductSuggestion[] = [];
  const businesses: BusinessSuggestion[] = [];

  for (const store of sampleStorefronts) {
    businesses.push({
      kind: "business",
      name: store.name,
      category: store.category,
      town: townOf(store.location),
      href: storefrontHref(store),
    });

    for (const product of storefrontProducts(store)) {
      products.push({
        kind: "product",
        name: product.name,
        category: marketplaceCategoryOf(store, product) ?? store.category,
      });
    }
  }

  return { products, businesses };
}
