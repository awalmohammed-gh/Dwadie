import {
  featuredBusinesses,
  marketplaceCategories,
  moreBusinesses,
} from "@/lib/marketplace";
import { formatCedis } from "@/lib/format-price";
import { townOf } from "@/lib/store-website";
import {
  findStorefront,
  findStorefrontProduct,
  productPhotos,
  productPrice,
  quickAddFor,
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
  MarketplaceProduct,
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

/** The products in "Shop products", in order. */
const shopProductReferences: ProductReference[] = [
  { storeSlug: "amasfashion", productSlug: "ankara-dress" },
  { storeSlug: "amaskitchen", productSlug: "jollof-party-pack" },
  { storeSlug: "kojosgadgets", productSlug: "wireless-earbuds" },
  { storeSlug: "abenasnaturals", productSlug: "shea-butter" },
  { storeSlug: "bolgaweavers", productSlug: "woven-basket" },
  { storeSlug: "hoodhub", productSlug: "smock-shirt" },
];

/** The products in "Recently added products", in order. The Kente Tunic
    is Ama's Fashion's, as in the dashboard (it was shown as Hood Hub's). */
const recentlyAddedReferences: ProductReference[] = [
  { storeSlug: "amasfashion", productSlug: "adinkra-earrings" },
  { storeSlug: "amasfashion", productSlug: "kente-top" },
  { storeSlug: "bolgaweavers", productSlug: "wooden-utensil-set" },
  { storeSlug: "abenasnaturals", productSlug: "brightening-face-cream" },
  { storeSlug: "bolgaweavers", productSlug: "woven-fan" },
  { storeSlug: "amasfashion", productSlug: "kente-tunic" },
];

/** The products in "More products to explore", in order. */
const moreProductReferences: ProductReference[] = [
  { storeSlug: "bolgaweavers", productSlug: "kente-handbag" },
  { storeSlug: "kofissnacks", productSlug: "gari-5kg" },
  { storeSlug: "bolgaweavers", productSlug: "woven-stool" },
  { storeSlug: "amaskitchen", productSlug: "sobolo-drink" },
  { storeSlug: "naaksbeads", productSlug: "beaded-necklace" },
  { storeSlug: "goldcoastchocolate", productSlug: "cocoa-powder" },
  { storeSlug: "hoodhub", productSlug: "leather-sandals" },
  { storeSlug: "bolgaweavers", productSlug: "earthenware-pot" },
  { storeSlug: "abenasnaturals", productSlug: "shea-oil" },
  { storeSlug: "bolgaweavers", productSlug: "kente-cushion" },
  { storeSlug: "kojosgadgets", productSlug: "bluetooth-speaker" },
  { storeSlug: "kofissnacks", productSlug: "plantain-chips" },
];

/** A store's product as a homepage card, or undefined when it cannot show:
    the store or product is gone or not published, it has no photo, or its
    category is not a marketplace one. */
function toHomeProduct(reference: ProductReference): HomeProduct | undefined {
  const store = findStorefront(reference.storeSlug);
  if (store === undefined) {
    return undefined;
  }

  const product = findStorefrontProduct(store, reference.productSlug);
  if (product === undefined) {
    return undefined;
  }

  const imageSrc = productPhotos(product)[0];
  const category = marketplaceCategoryOf(store, product);
  if (imageSrc === undefined || category === undefined) {
    return undefined;
  }

  // The price the shopper pays now: the discount price when there is one.
  const price = productPrice(product, undefined).current;

  return {
    id: `${store.slug}-${product.slug}`,
    name: product.name,
    vendorName: store.name,
    productHref: marketplaceProductHref(store, product.slug),
    vendorHref: storefrontHref(store),
    price: formatCedis(price),
    location: townOf(store.location),
    category,
    imageSrc,
    quickAdd: quickAddFor(store, product),
  };
}

/** Homepage cards for these references, skipping any that cannot show. */
function homeProductsFor(references: ProductReference[]): HomeProduct[] {
  const products: HomeProduct[] = [];
  for (const reference of references) {
    const product = toHomeProduct(reference);
    if (product !== undefined) {
      products.push(product);
    }
  }
  return products;
}

/** "Shop products" on the marketplace homepage. */
export function shopProducts(): HomeProduct[] {
  return homeProductsFor(shopProductReferences);
}

/** "Recently added products" on the marketplace homepage. */
export function recentlyAddedProducts(): HomeProduct[] {
  return homeProductsFor(recentlyAddedReferences);
}

/** "More products to explore" on the marketplace homepage. */
export function moreProductsToExplore(): HomeProduct[] {
  return homeProductsFor(moreProductReferences);
}

/** A business card with its store website's address (16.38). A business
    whose store has no website is left out. */
function toBusinessCards(businesses: HomeBusiness[]): HomeBusinessCard[] {
  const cards: HomeBusinessCard[] = [];
  for (const business of businesses) {
    const store = findStorefront(business.storeSlug);
    if (store !== undefined) {
      cards.push({ ...business, storeHref: storefrontHref(store) });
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
function toMarketplaceProduct(
  store: StorefrontStore,
  product: VendorProduct,
): MarketplaceProduct {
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
    category: marketplaceCategoryOf(store, product),
    town: townOf(store.location),
    imageSrc: productPhotos(product)[0],
    price: price.current,
    originalPrice: price.original,
    stockCount,
    href: marketplaceProductHref(store, product.slug),
    quickAdd: quickAddFor(store, product),
  };
}

/** Every published product of every store, store by store, for the
    /marketplace page. */
export function marketplaceProducts(): MarketplaceProduct[] {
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
