import { discountPercentage } from "@/components/marketplace/DiscountBadge";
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
  isOpen,
  openStorefronts,
  productOptionsMessage,
  productPhotos,
  productPrice,
  quickAddFor,
  sampleStorefronts,
  singleCartItem,
  storefrontCategoryDetails,
  storefrontHref,
  storefrontProducts,
} from "@/lib/storefront";
import { buildOrderMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import type {
  BusinessSuggestion,
  HomeBusiness,
  HomeBusinessCard,
  HomeCategoryBox,
  HomeCategoryId,
  HomeProduct,
  HomeStoreFeature,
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

/** The rest of the "Trending products" row, after the sample store's own
    most viewed products. */
const trendingProductReferences: ProductReference[] = [
  { storeSlug: "kojosgadgets", productSlug: "everyday-work-laptop" },
  { storeSlug: "bolgaweavers", productSlug: "kente-handbag" },
  { storeSlug: "abenasnaturals", productSlug: "shea-oil" },
  { storeSlug: "bolgaweavers", productSlug: "woven-stool" },
  { storeSlug: "hoodhub", productSlug: "leather-sandals" },
  { storeSlug: "amaskitchen", productSlug: "jollof-party-pack" },
];

/** How many products the trending row shows, and the most it takes from
    one store, so a single store never fills it. */
const trendingLimit = 6;
const trendingPerStore = 2;

/** Editorial order for the demo catalog, which has no published dates. */
const newArrivalReferences: ProductReference[] = [
  { storeSlug: "amasfashion", productSlug: "kente-tunic" },
  { storeSlug: "kojosgadgets", productSlug: "bluetooth-speaker" },
  { storeSlug: "hoodhub", productSlug: "structured-city-bag" },
  { storeSlug: "abenasnaturals", productSlug: "brightening-face-cream" },
  { storeSlug: "naaksbeads", productSlug: "beaded-necklace" },
  { storeSlug: "kofissnacks", productSlug: "plantain-chips" },
  { storeSlug: "kojosgadgets", productSlug: "smart-phone-pro" },
];

/** The WhatsApp link on a homepage card: an order for one, or, when there
    are sizes or colours to choose, a message that asks about them. */
function productWhatsAppHref(store: StorefrontStore, product: VendorProduct): string | undefined {
  if (product.availability === "out_of_stock") {
    return undefined;
  }
  let message = buildOrderMessage({ storeName: store.name, items: [singleCartItem(product)] });
  if (product.optionGroups.length > 0) {
    message = productOptionsMessage(store, product.name);
  }
  return buildWhatsAppUrl(store.whatsAppNumber, message);
}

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
    originalPrice: hasDiscount ? formatCedis(original) : undefined,
    discountPercent: hasDiscount ? discountPercentage(original, current) : undefined,
    inStock: product.availability !== "out_of_stock",
    location: townOf(store.location),
    category,
    imageSrc,
    quickAdd: quickAddFor(store, product),
    whatsAppHref: productWhatsAppHref(store, product),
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

/** "Trending products" on the homepage: the sample store's most viewed
    products (from the dashboard's sample figures) first, then the list
    above. Each product shows once, and each store at most twice. */
export function trendingHomeProducts(): HomeProduct[] {
  const demoStore = findStorefront(sampleStoreSlug);
  const demoProducts = demoStore ? storefrontProducts(demoStore) : [];
  const viewed = sampleTopProducts.flatMap(({ name }) => {
    const match = demoProducts.find((product) => product.name === name);
    return match ? [{ storeSlug: sampleStoreSlug, productSlug: match.slug }] : [];
  });

  const trending: HomeProduct[] = [];
  for (const product of homeProductsFor([...viewed, ...trendingProductReferences])) {
    const isRepeated = trending.some((shown) => shown.id === product.id);
    const fromSameStore = trending.filter((shown) => shown.vendorSlug === product.vendorSlug);
    if (!isRepeated && fromSameStore.length < trendingPerStore) {
      trending.push(product);
    }
  }
  return trending.slice(0, trendingLimit);
}

/** "New arrivals" on the homepage. */
export function newArrivalHomeProducts(): HomeProduct[] {
  return homeProductsFor(newArrivalReferences);
}

/** The four products in each category box, chosen to show pieces the other
    rows don't (17.30). */
const categoryBoxReferences: {
  category: HomeCategoryBox["category"];
  products: ProductReference[];
}[] = [
  {
    category: "Fashion",
    products: [
      { storeSlug: "hoodhub", productSlug: "smock-shirt" },
      { storeSlug: "hoodhub", productSlug: "leather-sandals" },
      { storeSlug: "bolgaweavers", productSlug: "kente-handbag" },
      { storeSlug: "amasfashion", productSlug: "kente-tunic" },
    ],
  },
  {
    category: "Beauty",
    products: [
      { storeSlug: "abenasnaturals", productSlug: "gentle-botanical-cleanser" },
      { storeSlug: "abenasnaturals", productSlug: "curl-nourish-butter" },
      { storeSlug: "abenasnaturals", productSlug: "brightening-face-cream" },
      { storeSlug: "abenasnaturals", productSlug: "shea-butter" },
    ],
  },
  {
    category: "Electronics",
    products: [
      { storeSlug: "kojosgadgets", productSlug: "smart-phone-pro" },
      { storeSlug: "kojosgadgets", productSlug: "everyday-work-laptop" },
      { storeSlug: "kojosgadgets", productSlug: "usbc-fast-charger" },
      { storeSlug: "kojosgadgets", productSlug: "bluetooth-speaker" },
    ],
  },
  {
    category: "Home & Living",
    products: [
      { storeSlug: "bolgaweavers", productSlug: "woven-stool" },
      { storeSlug: "bolgaweavers", productSlug: "earthenware-pot" },
      { storeSlug: "bolgaweavers", productSlug: "kente-cushion" },
      { storeSlug: "bolgaweavers", productSlug: "wooden-utensil-set" },
    ],
  },
];

/** The category boxes on the homepage. A box with nothing to show is left
    out. */
export function homeCategoryBoxes(): HomeCategoryBox[] {
  return categoryBoxReferences
    .map(({ category, products }) => ({ category, products: homeProductsFor(products) }))
    .filter(({ products }) => products.length > 0);
}

const madeInGhanaProducts: ProductReference[] = [
  { storeSlug: "bolgaweavers", productSlug: "woven-basket" },
  { storeSlug: "bolgaweavers", productSlug: "woven-fan" },
  { storeSlug: "bolgaweavers", productSlug: "earthenware-pot" },
  { storeSlug: "bolgaweavers", productSlug: "wooden-utensil-set" },
];

/** "Made in Ghana" on the homepage: Bolga Weavers and four of its pieces.
    Undefined when the store has no website. */
export function madeInGhanaFeature(): HomeStoreFeature | undefined {
  const details = findStorefront("bolgaweavers");
  const store = featuredBusinessCards().find(({ storeSlug }) => storeSlug === details?.slug);
  if (details === undefined || store === undefined) {
    return undefined;
  }
  return {
    store,
    description: details.description,
    products: homeProductsFor(madeInGhanaProducts),
  };
}

/** The most a product in the "Under GH₵100" row costs, in cedis, and how many
    the row shows. */
const lowPriceLimit = 100;
const lowPriceCount = 8;

/** The homepage leaves food out of this row (the owner's choice). */
const foodCategories: HomeCategoryId[] = ["Food & Drinks", "Groceries"];

/** "Under GH₵100" on the homepage, lowest price first. */
export function lowPriceHomeProducts(): HomeProduct[] {
  const found: { price: number; card: HomeProduct }[] = [];
  for (const store of sampleStorefronts) {
    for (const product of storefrontProducts(store)) {
      const price = productPrice(product, undefined).current;
      const card = toHomeProduct(store, product);
      if (card?.inStock && price < lowPriceLimit && !foodCategories.includes(card.category)) {
        found.push({ price, card });
      }
    }
  }
  return found
    .sort((a, b) => a.price - b.price)
    .slice(0, lowPriceCount)
    .map(({ card }) => card);
}

/** Every product with a homepage card, for the deals, the location filter
    and the Favorites page. */
export function marketplaceHomeProducts(): HomeProduct[] {
  return sampleStorefronts.flatMap((store) =>
    storefrontProducts(store).flatMap((product) => {
      const card = toHomeProduct(store, product);
      return card ? [card] : [];
    }),
  );
}

/** A business card with its store website's address (16.38). A business
    whose store has no website, or isn't open yet (17.37), is left out. */
function toBusinessCards(businesses: HomeBusiness[]): HomeBusinessCard[] {
  const cards: HomeBusinessCard[] = [];
  for (const business of businesses) {
    const store = findStorefront(business.storeSlug);
    if (store !== undefined && isOpen(store)) {
      cards.push({ ...business, storeHref: storefrontHref(store), verified: store.verified });
    }
  }
  return cards;
}

/** "Featured stores" on the marketplace homepage. */
export function featuredBusinessCards(): HomeBusinessCard[] {
  return toBusinessCards(featuredBusinesses);
}

/** The other stores, shown by "View all stores". */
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
    quickAdd: quickAddFor(store, product),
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
    open stores themselves, whose suggestions lead to their websites. */
export function marketplaceSuggestionSource(): SuggestionSource {
  const products: ProductSuggestion[] = [];
  const businesses: BusinessSuggestion[] = [];

  for (const store of openStorefronts()) {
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
