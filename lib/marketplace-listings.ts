import { discountPercentage } from "@/components/marketplace/DiscountBadge";
import {
  featuredBusinesses,
  lowPriceLimit,
  marketplaceCategories,
  moreBusinesses,
} from "@/lib/marketplace";
import { sampleTopProducts } from "@/lib/dashboard";
import { formatCedis } from "@/lib/format-price";
import { sampleStoreSlug } from "@/lib/sample-store";
import { storeCollectionHref, townOf } from "@/lib/store-website";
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
  FeaturedCollection,
  BusinessSuggestion,
  HomeBusiness,
  HomeBusinessCard,
  HomeCategoryBox,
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
  { storeSlug: "hoodhub", productSlug: "leather-sandals" },
  { storeSlug: "abenasnaturals", productSlug: "brightening-face-cream" },
  { storeSlug: "bolgaweavers", productSlug: "woven-basket" },
  { storeSlug: "kojosgadgets", productSlug: "bluetooth-speaker" },
  { storeSlug: "naaksbeads", productSlug: "beaded-necklace" },
  { storeSlug: "abenasnaturals", productSlug: "shea-butter" },
  { storeSlug: "kojosgadgets", productSlug: "wireless-earbuds" },
  { storeSlug: "bolgaweavers", productSlug: "kente-cushion" },
];

/** The rest of the "Trending products" row, after the sample store's own
    most viewed products. */
const trendingProductReferences: ProductReference[] = [
  { storeSlug: "kojosgadgets", productSlug: "everyday-work-laptop" },
  { storeSlug: "bolgaweavers", productSlug: "kente-handbag" },
  { storeSlug: "abenasnaturals", productSlug: "shea-oil" },
  { storeSlug: "bolgaweavers", productSlug: "woven-stool" },
  { storeSlug: "hoodhub", productSlug: "leather-sandals" },
  { storeSlug: "kofissnacks", productSlug: "plantain-chips" },
  { storeSlug: "kojosgadgets", productSlug: "smartwatch" },
  { storeSlug: "hoodhub", productSlug: "structured-city-bag" },
  { storeSlug: "goldcoastchocolate", productSlug: "cocoa-powder" },
];

/** How many products the trending row shows, and the most it takes from
    one store, so a single store never fills it. */
const trendingLimit = 10;
const trendingPerStore = 2;

/** Editorial order for the demo catalog, which has no published dates. */
const newArrivalReferences: ProductReference[] = [
  { storeSlug: "amasfashion", productSlug: "kente-tunic" },
  { storeSlug: "kojosgadgets", productSlug: "bluetooth-speaker" },
  { storeSlug: "hoodhub", productSlug: "structured-city-bag" },
  { storeSlug: "abenasnaturals", productSlug: "brightening-face-cream" },
  { storeSlug: "naaksbeads", productSlug: "beaded-necklace" },
  { storeSlug: "kofissnacks", productSlug: "plantain-chips" },
  { storeSlug: "kojosgadgets", productSlug: "over-ear-headphones" },
  { storeSlug: "bolgaweavers", productSlug: "nesting-basket-pair" },
  { storeSlug: "abenasnaturals", productSlug: "everyday-routine-set" },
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

/** "Trending products" on the homepage: the sample store's most viewed
    products (from the dashboard's sample figures) first, then the list
    above. Each product shows once, and each store at most twice. */
export function trendingHomeProducts(): HomeProduct[] {
  const demoStore = findStorefront(sampleStoreSlug);
  const demoProducts = demoStore ? storeMarketplaceProducts(demoStore) : [];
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

/** "Best Sellers" on the homepage. */
export function bestSellingHomeProducts(): HomeProduct[] {
  return homeProductsFor(bestSellerReferences);
}

/** "New arrivals" on the homepage. */
export function newArrivalHomeProducts(): HomeProduct[] {
  return homeProductsFor(newArrivalReferences);
}

/** The category cards under "Today's Deals", each with the four products it
    shows first (17.42). */
const categoryBoxReferences: {
  category: HomeCategoryBox["category"];
  title: string;
  description: string;
  products: ProductReference[];
}[] = [
  {
    category: "Fashion",
    title: "Fashion",
    description: "Clothing, sandals, woven bags and Kente.",
    products: [
      { storeSlug: "hoodhub", productSlug: "smock-shirt" },
      { storeSlug: "hoodhub", productSlug: "leather-sandals" },
      { storeSlug: "bolgaweavers", productSlug: "kente-handbag" },
      { storeSlug: "amasfashion", productSlug: "kente-tunic" },
    ],
  },
  {
    category: "Beauty",
    title: "Beauty & Wellness",
    description: "Skincare, natural oils and hair care.",
    products: [
      { storeSlug: "abenasnaturals", productSlug: "gentle-botanical-cleanser" },
      { storeSlug: "abenasnaturals", productSlug: "curl-nourish-butter" },
      { storeSlug: "abenasnaturals", productSlug: "brightening-face-cream" },
      { storeSlug: "abenasnaturals", productSlug: "shea-butter" },
    ],
  },
  {
    category: "Electronics",
    title: "Electronics & Phones",
    description: "Phones, laptops, audio and accessories.",
    products: [
      { storeSlug: "kojosgadgets", productSlug: "smart-phone-pro" },
      { storeSlug: "kojosgadgets", productSlug: "everyday-work-laptop" },
      { storeSlug: "kojosgadgets", productSlug: "usbc-fast-charger" },
      { storeSlug: "kojosgadgets", productSlug: "bluetooth-speaker" },
    ],
  },
  {
    category: "Home & Living",
    title: "Home & Living",
    description: "Stools, cookware, cushions and utensils.",
    products: [
      { storeSlug: "bolgaweavers", productSlug: "woven-stool" },
      { storeSlug: "bolgaweavers", productSlug: "earthenware-pot" },
      { storeSlug: "bolgaweavers", productSlug: "kente-cushion" },
      { storeSlug: "bolgaweavers", productSlug: "wooden-utensil-set" },
    ],
  },
  {
    category: "Groceries",
    title: "Groceries & Pantry",
    description: "Gari, cocoa, snacks and fresh produce.",
    products: [
      { storeSlug: "kofissnacks", productSlug: "gari-5kg" },
      { storeSlug: "goldcoastchocolate", productSlug: "cocoa-powder" },
      { storeSlug: "kofissnacks", productSlug: "plantain-chips" },
      { storeSlug: "kofissnacks", productSlug: "tropical-fruit-box" },
    ],
  },
];

/** How many products a category card shows at a time. */
const categoryBoxSize = 4;

/** The category cards on the homepage: the four above, then the rest of the
    category in fours, for the days after. A card with fewer than four
    products is left out. */
export function homeCategoryBoxes(): HomeCategoryBox[] {
  const everything = marketplaceHomeProducts();
  const boxes: HomeCategoryBox[] = [];

  for (const { category, title, description, products } of categoryBoxReferences) {
    const inCategory = everything.filter((product) => product.category === category && product.inStock);
    const first = homeProductsFor(products);
    const others = inCategory.filter(({ id }) => !first.some((product) => product.id === id));
    const all = [...first, ...others];
    const fours = Math.floor(all.length / categoryBoxSize);
    if (fours > 0) {
      const biggestDiscount = Math.max(0, ...inCategory.map(({ discountPercent }) => discountPercent ?? 0));
      boxes.push({
        category,
        title,
        description,
        biggestDiscount: biggestDiscount > 0 ? biggestDiscount : undefined,
        products: all.slice(0, fours * categoryBoxSize),
      });
    }
  }
  return boxes;
}

/** How many products "Under GH₵100" shows. */
const lowPriceCount = 8;

/** The homepage leaves food out of this row (the owner's choice). */
const foodCategories: HomeCategoryId[] = ["Food & Drinks", "Groceries"];

/** "Under GH₵100" on the homepage, lowest price first. */
export function lowPriceHomeProducts(): HomeProduct[] {
  const found: { price: number; card: HomeProduct }[] = [];
  for (const store of sampleStorefronts) {
    for (const product of storeMarketplaceProducts(store)) {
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
    storeMarketplaceProducts(store).flatMap((product) => {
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

/** The banner at the top of /marketplace: Bolga Weavers' basket, and a bag
    from the same store beside it (17.44). Chosen by hand until the backend
    can; without the store or its products there is no banner. */
export function featuredCollection(): FeaturedCollection | undefined {
  const store = findStorefront("bolgaweavers");
  const basket = store && findMarketplaceProduct(store, "woven-basket");
  const bag = store && findMarketplaceProduct(store, "kente-handbag");
  const basketPhoto = basket && productPhotos(basket)[0];
  const bagPhoto = bag && productPhotos(bag)[0];
  if (!store || !basket || !basketPhoto || !bagPhoto) {
    return undefined;
  }
  return {
    title: "Handcrafted Bolga baskets",
    description: basket.description,
    price: formatCedis(productPrice(basket, undefined).current),
    href: storeCollectionHref(store, "baskets-fans"),
    photos: [basketPhoto, bagPhoto],
  };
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
