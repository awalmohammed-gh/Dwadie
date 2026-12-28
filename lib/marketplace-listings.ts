import { discountPercentage } from "@/components/marketplace/DiscountBadge";
import {
  featuredBusinesses,
  lowPriceLimit,
  marketplaceCategories,
  moreBusinesses,
} from "@/lib/marketplace";
import { formatCedis } from "@/lib/format-price";
import { townOf } from "@/lib/store-website";
import {
  categoryOfVendorProduct,
  findMarketplaceProduct,
  findStorefront,
  isOpen,
  openStorefronts,
  productOptionsMessage,
  productPhotos,
  productPrice,
  quickAddFor,
  sampleStorefronts,
  singleCartItem,
  storefrontHref,
  storeMarketplaceProducts,
} from "@/lib/storefront";
import { buildOrderMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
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
  const storeCategory = categoryOfVendorProduct(store, product);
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

/** "Best Sellers" on the homepage. Chosen by hand: the backend will put the
    products with the most orders here. */
const bestSellerReferences: ProductReference[] = [
  { storeSlug: "kojosgadgets", productSlug: "smart-phone-pro" },
  { storeSlug: "hoodhub", productSlug: "smock-shirt" },
  { storeSlug: "bolgaweavers", productSlug: "woven-basket" },
  { storeSlug: "abenasnaturals", productSlug: "brightening-face-cream" },
  { storeSlug: "hoodhub", productSlug: "leather-sandals" },
  { storeSlug: "naaksbeads", productSlug: "beaded-necklace" },
  { storeSlug: "kojosgadgets", productSlug: "smartwatch" },
  { storeSlug: "scentatelier", productSlug: "amber-no-08" },
  { storeSlug: "bolgaweavers", productSlug: "woven-stool" },
];

/** "New Arrivals" on the homepage. Chosen by hand: the sample products have
    no dates. */
const newArrivalReferences: ProductReference[] = [
  { storeSlug: "hoodhub", productSlug: "structured-city-bag" },
  { storeSlug: "bolgaweavers", productSlug: "nesting-basket-pair" },
  { storeSlug: "scentatelier", productSlug: "emerald-wood" },
  { storeSlug: "abenasnaturals", productSlug: "everyday-routine-set" },
  { storeSlug: "kojosgadgets", productSlug: "charger-and-cable-set" },
  { storeSlug: "kofissnacks", productSlug: "plantain-chips" },
  { storeSlug: "bolgaweavers", productSlug: "woven-planter" },
  { storeSlug: "goldcoastchocolate", productSlug: "cocoa-powder" },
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
    const product = store && findMarketplaceProduct(store, reference.productSlug);
    if (store && product) {
      const card = toHomeProduct(store, product);
      if (card) products.push(card);
    }
  }
  return products;
}

/** The rows of products on the homepage (17.63). */
export type HomeProductRows = {
  deals: HomeProduct[];
  bestSellers: HomeProduct[];
  fashion: HomeProduct[];
  electronics: HomeProduct[];
  /** "Under GH₵100". */
  lowPrices: HomeProduct[];
  newArrivals: HomeProduct[];
};

/** "Today's Deals": how many it shows, and the most from one store, so a
    single store never fills it. */
const dealCount = 10;
const dealsPerStore = 2;

/** "Under GH₵100": the same two numbers. */
const lowPriceCount = 8;
const lowPricesPerStore = 3;

/** Fashion and Electronics each show four, beside a photo. */
const departmentCount = 4;

/** The homepage leaves food out of "Under GH₵100" (the owner's choice). */
const foodCategories: HomeCategoryId[] = ["Food & Drinks", "Groceries"];

/** A card's price as a number, to sort by and to compare. */
function priceNumber(product: HomeProduct): number {
  return Number(product.price.replace(/[^\d.]/g, ""));
}

/** The first products of a list, with only so many from one store. */
function fewFromEachStore(products: HomeProduct[], perStore: number): HomeProduct[] {
  const chosen: HomeProduct[] = [];
  for (const product of products) {
    const fromSameStore = chosen.filter(({ vendorSlug }) => vendorSlug === product.vendorSlug);
    if (fromSameStore.length < perStore) {
      chosen.push(product);
    }
  }
  return chosen;
}

/** Every row of products on the homepage. A product is in one row only: a
    row takes its products from those the rows before it left. The two rows
    chosen by hand go first. */
export function homeProductRows(): HomeProductRows {
  const shownIds = new Set<string>();

  /** Fills a row: the first products that no other row has yet. */
  function fillRow(products: HomeProduct[], most: number): HomeProduct[] {
    const row = products.filter(({ id }) => !shownIds.has(id)).slice(0, most);
    row.forEach(({ id }) => shownIds.add(id));
    return row;
  }

  const bestSellers = fillRow(homeProductsFor(bestSellerReferences), bestSellerReferences.length);
  const newArrivals = fillRow(homeProductsFor(newArrivalReferences), newArrivalReferences.length);

  /** The products that are left, in stock. */
  function unused(): HomeProduct[] {
    return marketplaceHomeProducts().filter(({ id, inStock }) => inStock && !shownIds.has(id));
  }

  // The biggest discounts first.
  const reduced = unused()
    .filter(({ discountPercent }) => discountPercent !== undefined)
    .sort((a, b) => (b.discountPercent ?? 0) - (a.discountPercent ?? 0));
  const deals = fillRow(fewFromEachStore(reduced, dealsPerStore), dealCount);

  // The lowest prices first.
  const cheap = unused()
    .filter((product) => priceNumber(product) < lowPriceLimit && !foodCategories.includes(product.category))
    .sort((a, b) => priceNumber(a) - priceNumber(b));
  const lowPrices = fillRow(fewFromEachStore(cheap, lowPricesPerStore), lowPriceCount);

  const fashion = fillRow(unused().filter(({ category }) => category === "Fashion"), departmentCount);
  const electronics = fillRow(unused().filter(({ category }) => category === "Electronics"), departmentCount);

  return { deals, bestSellers, fashion, electronics, lowPrices, newArrivals };
}

/** Every product with a homepage card, for the deals, the location filter
    and the Favorites page. */
export function marketplaceHomeProducts(): HomeProduct[] {
  return sampleStorefronts.flatMap((store) =>
    storeMarketplaceProducts(store).flatMap((product) => {
      const card = toHomeProduct(store, product);
      return card ? [card] : [];
    }),
  );
}

/** How many of its products a store's card shows. */
const storeCardProducts = 3;

/** A business card with its store website's address (16.38) and its first
    products in stock (17.63). A business whose store has no website, or isn't
    open yet (17.37), is left out. */
function toBusinessCards(businesses: HomeBusiness[]): HomeBusinessCard[] {
  const cards: HomeBusinessCard[] = [];
  for (const business of businesses) {
    const store = findStorefront(business.storeSlug);
    if (store !== undefined && isOpen(store)) {
      const products = storeMarketplaceProducts(store)
        .flatMap((product) => toHomeProduct(store, product) ?? [])
        .filter(({ inStock }) => inStock)
        .slice(0, storeCardProducts)
        .map(({ id, name, price, imageSrc, productHref }) => ({ id, name, price, imageSrc, productHref }));
      cards.push({ ...business, storeHref: storefrontHref(store), verified: store.verified, products });
    }
  }
  return cards;
}

/** The homepage's first stores. */
export function featuredBusinessCards(): HomeBusinessCard[] {
  return toBusinessCards(featuredBusinesses);
}

/** The stores after the first ones. */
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

/** Every product sold on the marketplace, store by store, for the
    /marketplace page. */
export function marketplaceProducts(): MarketplaceListing[] {
  function isListed(references: ProductReference[], listing: MarketplaceListing): boolean {
    return references.some(
      ({ storeSlug, productSlug }) => storeSlug === listing.vendorSlug && productSlug === listing.productSlug,
    );
  }

  return sampleStorefronts.flatMap((store) =>
    storeMarketplaceProducts(store).map((product) => {
      const listing = toMarketplaceProduct(store, product);
      return {
        ...listing,
        isBestSeller: isListed(bestSellerReferences, listing),
        isNewArrival: isListed(newArrivalReferences, listing),
      };
    }),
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

    for (const product of storeMarketplaceProducts(store)) {
      products.push({
        kind: "product",
        name: product.name,
        category: marketplaceCategoryOf(store, product) ?? store.category,
      });
    }
  }

  return { products, businesses };
}
