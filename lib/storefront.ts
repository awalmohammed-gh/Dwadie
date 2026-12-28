import { cartItemId } from "@/lib/cart";
import { testWhatsAppNumber } from "@/lib/marketplace";
import { sampleVendorProducts } from "@/lib/products";
import { sampleStore, sampleStoreSlug } from "@/lib/sample-store";
import { otherSampleStores } from "@/lib/sample-stores";
import { sampleVendorCategories } from "@/lib/vendor-categories";
import type {
  CartItem,
  CartShop,
  MarketplaceProduct,
  QuickAdd,
  StorefrontStore,
  VendorCategory,
  VendorProduct,
  VendorProductVariant,
} from "@/lib/types";

// The public store pages' data and the small rules they share (Phase 10).
//
// A store page shows what the vendor manages in the dashboard (SV1): the
// published products from Products and the active categories from
// Categories, so the two can never disagree. Nothing here is fetched yet;
// it reads the same sample data the dashboard uses.

// ── Stores ───────────────────────────────────────────────────

/** SAMPLE DATA (SV1): Ama's Fashion, the store the dashboard manages, so
    its "View storefront" and this page show the same shop. Its address is
    /amasfashion, matching the store link dwadie.co/amasfashion (SV2).
    No logo yet, so its initials show (SF2). Not verified: there is no
    verification yet, so the mark stays hidden (SV6). No social links:
    only real accounts belong there (3.30, SV12). Orders go to the test
    WhatsApp number until real shop data exists (FX3). */
export const amasFashion: StorefrontStore = {
  slug: sampleStoreSlug,
  name: sampleStore.name,
  coverSrc: "/images/marketplace/biz-amas-fashion.jpg",
  category: "Fashion",
  location: sampleStore.location,
  description:
    "African prints and ready-to-wear, cut and sewn in Accra. Ankara " +
    "dresses, woven Kente tops and handmade accessories for everyday " +
    "wear and special days. Order on WhatsApp and we will reply to " +
    "arrange delivery or pickup.",
  verified: false,
  whatsAppNumber: testWhatsAppNumber,
  socialLinks: [],
};

/** Every store that has a public page: Ama's Fashion first, then the
    other marketplace businesses (Phase 16, 16.35, lib/sample-stores.ts). */
export const sampleStorefronts: StorefrontStore[] = [
  amasFashion,
  ...otherSampleStores.map((sample) => sample.store),
];

/** Each store's products and categories, by the store's slug. Ama's
    Fashion's are the ones the dashboard manages; the other stores' come
    from lib/sample-stores.ts. */
const productsByStore: Record<string, VendorProduct[]> = {
  [sampleStoreSlug]: sampleVendorProducts,
};
const categoriesByStore: Record<string, VendorCategory[]> = {
  [sampleStoreSlug]: sampleVendorCategories,
};
for (const sample of otherSampleStores) {
  productsByStore[sample.store.slug] = sample.products;
  categoriesByStore[sample.store.slug] = sample.categories;
}

/** Whether customers can buy yet: from the first published product (17.37).
    Until then the store's own link shows that it is opening soon, and the
    marketplace and search engines leave it out. */
export function isOpen(store: StorefrontStore): boolean {
  return storefrontProducts(store).length > 0;
}

/** The stores to list: every open one. */
export function openStorefronts(): StorefrontStore[] {
  return sampleStorefronts.filter(isOpen);
}

/** The store with this address part, or undefined when there is none. */
export function findStorefront(slug: string): StorefrontStore | undefined {
  return sampleStorefronts.find((store) => store.slug === slug);
}

// ── Addresses ────────────────────────────────────────────────

/** The store's home page, e.g. "/amasfashion" (SV2). */
export function storefrontHref(store: StorefrontStore): string {
  return `/${store.slug}`;
}

/** A product's page, e.g. "/amasfashion/products/ankara-dress" (SV2). */
export function storefrontProductHref(
  store: StorefrontStore,
  productSlug: string,
): string {
  return `/${store.slug}/products/${productSlug}`;
}

/** The store's cart page, e.g. "/amasfashion/cart" (CA2). */
export function storefrontCartHref(store: StorefrontStore): string {
  return `/${store.slug}/cart`;
}

// ── Products and categories ──────────────────────────────────

/** Everything in the store's product list, for its own dashboard (18.5):
    drafts and archived products too. */
export function allProducts(store: StorefrontStore): VendorProduct[] {
  return productsByStore[store.slug] ?? [];
}

/** Every category of the store, hidden ones too, for its own dashboard. */
export function allCategories(store: StorefrontStore): VendorCategory[] {
  return categoriesByStore[store.slug] ?? [];
}

/** The store's published products (SV1). Drafts and archived products stay
    in the dashboard. */
export function publishedProducts(store: StorefrontStore): VendorProduct[] {
  return allProducts(store).filter((product) => product.status === "published");
}

/** The products on the store's own website. The vendor can keep a product
    to the marketplace (18.1). */
export function storefrontProducts(store: StorefrontStore): VendorProduct[] {
  return publishedProducts(store).filter((product) => product.soldIn !== "marketplace");
}

/** The store's products on the marketplace. The vendor can keep a product
    to their own shop (18.1). */
export function storeMarketplaceProducts(store: StorefrontStore): VendorProduct[] {
  return publishedProducts(store).filter((product) => product.soldIn !== "shop");
}

/** One of the store's visible products, or undefined. */
export function findStorefrontProduct(
  store: StorefrontStore,
  productSlug: string,
): VendorProduct | undefined {
  return storefrontProducts(store).find(
    (product) => product.slug === productSlug,
  );
}

/** One of the store's marketplace products, or undefined. */
export function findMarketplaceProduct(
  store: StorefrontStore,
  productSlug: string,
): VendorProduct | undefined {
  return storeMarketplaceProducts(store).find((product) => product.slug === productSlug);
}

/** The active store category a product is in, or undefined. */
export function categoryOfVendorProduct(
  store: StorefrontStore,
  product: VendorProduct,
): VendorCategory | undefined {
  return categoriesByStore[store.slug]?.find(
    ({ name, status }) => status === "active" && name === product.category,
  );
}

/** The category pills (SV8): the store's active categories that have at
    least one visible product, in the categories page's order. An empty
    category would only lead to an empty grid. */
export function storefrontCategories(store: StorefrontStore): string[] {
  return storefrontCategoryDetails(store).map((category) => category.name);
}

/** What a store that isn't open yet will sell (17.37): the active categories
    it has set up, or else what kind of store it is. */
export function plannedCategories(store: StorefrontStore): string[] {
  const names = (categoriesByStore[store.slug] ?? [])
    .filter((category) => category.status === "active")
    .map((category) => category.name);
  return names.length > 0 ? names : [store.category];
}

/** The same categories as storefrontCategories, with all their details
    (slug, description, photo), for the store website's category pages
    (Phase 16). */
export function storefrontCategoryDetails(store: StorefrontStore): VendorCategory[] {
  const categories = categoriesByStore[store.slug];
  if (categories === undefined) {
    return [];
  }

  const products = storefrontProducts(store);
  return categories.filter((category) => {
    const isActive = category.status === "active";
    const hasProducts = products.some(
      (product) => product.category === category.name,
    );
    return isActive && hasProducts;
  });
}

/** Up to `limit` other products from the same store (SV17): the same
    category first, then the rest, in the store's order. */
export function relatedProducts(
  store: StorefrontStore,
  product: VendorProduct,
  limit: number,
): VendorProduct[] {
  const others = storefrontProducts(store).filter(
    (other) => other.slug !== product.slug,
  );
  const sameCategory = others.filter(
    (other) => other.category === product.category,
  );
  const otherCategories = others.filter(
    (other) => other.category !== product.category,
  );
  return [...sameCategory, ...otherCategories].slice(0, limit);
}

// ── Photos and prices ────────────────────────────────────────

/** The product's photo addresses, the main photo first. */
export function productPhotos(product: VendorProduct): string[] {
  const primary = product.images.filter((image) => image.isPrimary);
  const others = product.images.filter((image) => !image.isPrimary);
  return [...primary, ...others].map((image) => image.url);
}

/** A description in two parts, for the marketplace's product page: a short
    summary beside the photo, and the details in the Description tab.

    When the vendor starts with a short paragraph, that is the summary and
    the rest is the details. Otherwise both are the whole text (the page
    shortens the summary to a few lines). */
export function descriptionParts(description: string): { summary: string; details: string } {
  const longestSummary = 160;
  const text = description.trim();
  const [firstParagraph = "", ...otherParagraphs] = text.split(/\n\s*\n/);
  const details = otherParagraphs.join("\n\n").trim();
  if (details === "" || firstParagraph.length > longestSummary) {
    return { summary: text, details: text };
  }
  return { summary: firstParagraph, details };
}

/** The price to show: the chosen option's price when the product has
    options; otherwise the discount price, or just the price (SV14). At the
    discount price, the full price comes along to be crossed out. */
export function productPrice(
  product: VendorProduct,
  variant: VendorProductVariant | undefined,
): { current: number; original?: number } {
  if (variant !== undefined && variant.price !== product.discountPrice) {
    return { current: variant.price };
  }
  if (product.discountPrice !== undefined) {
    return { current: product.discountPrice, original: product.price };
  }
  return { current: product.price };
}

/** A product as the approved product card (4.15) shows it (SV9). The
    business name is left out: every card on a store page is the same
    store's. The dashboard doesn't count stock, so only "out of stock"
    becomes a count (0); in stock leaves it out. */
export function toProductCard(
  store: StorefrontStore,
  product: VendorProduct,
): MarketplaceProduct {
  const price = productPrice(product, undefined);

  let stockCount: number | undefined;
  if (product.availability === "out_of_stock") {
    stockCount = 0;
  }

  return {
    id: `${store.slug}-${product.slug}`,
    name: product.name,
    category: product.category,
    imageSrc: productPhotos(product)[0],
    price: price.current,
    originalPrice: price.original,
    stockCount,
    href: storefrontProductHref(store, product.slug),
  };
}

// ── Options (sizes, colours) ─────────────────────────────────

/** The chosen value in each option group, by the group's name, e.g.
    { Size: "M" }. */
export type OptionSelection = Record<string, string>;

/** The option matching the chosen values. The dashboard names each option
    after its values in group order, joined with " / ", e.g. "M / Red". */
export function variantForSelection(
  product: VendorProduct,
  selection: OptionSelection,
): VendorProductVariant | undefined {
  const values = product.optionGroups.map((group) => selection[group.name]);
  const name = values.join(" / ");
  return product.variants.find((variant) => variant.name === name);
}

/** The values chosen at first (SV15): the first option shoppers can buy,
    so the buttons work straight away. When none can be bought, the first
    value of each group. */
export function firstSelection(product: VendorProduct): OptionSelection {
  const selection: OptionSelection = {};
  const firstAvailable = product.variants.find((variant) => variant.available);

  if (firstAvailable !== undefined) {
    const values = firstAvailable.name.split(" / ");
    product.optionGroups.forEach((group, index) => {
      selection[group.name] = values[index] ?? group.values[0] ?? "";
    });
    return selection;
  }

  for (const group of product.optionGroups) {
    selection[group.name] = group.values[0] ?? "";
  }
  return selection;
}

/** Whether a value can still be bought, given the other groups' choices:
    false when the option it makes is missing or unavailable. */
export function isValueAvailable(
  product: VendorProduct,
  selection: OptionSelection,
  groupName: string,
  value: string,
): boolean {
  const variant = variantForSelection(product, {
    ...selection,
    [groupName]: value,
  });
  if (variant === undefined) {
    return false;
  }
  return variant.available;
}

// ── WhatsApp messages ────────────────────────────────────────
// The store's own short messages. Orders, and the links that open
// WhatsApp, are built in lib/whatsapp.ts (CA4).

/** The first message from the store page's WhatsApp button (10.10). */
export function storeGreetingMessage(store: Pick<StorefrontStore, "name">): string {
  return `Hello ${store.name}! I found your store on Dwadie and I have a question.`;
}

/** An order for a product with sizes or colours, from a card where none is
    chosen yet (17.23). */
export function productOptionsMessage(
  store: StorefrontStore,
  productName: string,
): string {
  return `Hello ${store.name}! I'd like to order ${productName} from your store on Dwadie. Which options are available?`;
}

/** A question about one product (17.35). */
export function productQuestionMessage(store: StorefrontStore, productName: string): string {
  return `Hello ${store.name}! I have a question about ${productName}, which I saw on Dwadie.`;
}

/** A question about a product that is out of stock (10.24). */
export function backInStockMessage(
  store: StorefrontStore,
  productName: string,
): string {
  return `Hello ${store.name}! Will ${productName} be back in stock soon?`;
}

// ── Cards and the cart ───────────────────────────────────────

/** The product behind a product card (toProductCard), or undefined. */
export function productForCard(
  store: StorefrontStore,
  products: VendorProduct[],
  card: MarketplaceProduct,
): VendorProduct | undefined {
  return products.find(
    (product) => toProductCard(store, product).id === card.id,
  );
}

/** One of a product with no options, as a cart item: what a card's add to
    cart button adds (SV9). */
export function singleCartItem(product: VendorProduct): CartItem {
  return {
    id: cartItemId(product.slug, ""),
    productSlug: product.slug,
    productName: product.name,
    variantName: "",
    unitPrice: productPrice(product, undefined).current,
    quantity: 1,
    imageSrc: productPhotos(product)[0],
  };
}

/** What one tap on a marketplace card adds to the cart, or undefined when
    the shopper has to open the product's page first: it has options to
    choose (the same rule as SV9), or it is out of stock. */
export function quickAddFor(
  store: StorefrontStore,
  product: VendorProduct,
): QuickAdd | undefined {
  if (product.optionGroups.length > 0 || product.availability === "out_of_stock") {
    return undefined;
  }
  return { storeSlug: store.slug, item: singleCartItem(product) };
}

/** A store, as the marketplace's cart and checkout need it. */
export function cartShop(store: StorefrontStore): CartShop {
  return {
    slug: store.slug,
    name: store.name,
    logoSrc: store.logoSrc,
    href: storefrontHref(store),
    location: store.location,
    whatsAppNumber: store.whatsAppNumber,
  };
}

/** Every store, for the marketplace's cart and checkout. */
export function cartShops(): CartShop[] {
  return sampleStorefronts.map(cartShop);
}

/** A cart item's option in words, with the product's group names: "Size: M",
    or "Size: M, Colour: Red" (11.5). The option alone ("M") when the
    product is no longer in the store, and "" when there is no option. */
export function cartOptionText(
  product: VendorProduct | undefined,
  variantName: string,
): string {
  if (variantName === "") {
    return "";
  }
  if (product === undefined) {
    return variantName;
  }

  // The option's name is its values in group order, joined with " / ".
  const values = variantName.split(" / ");
  const parts: string[] = [];
  product.optionGroups.forEach((group, index) => {
    const value = values[index];
    if (value !== undefined) {
      parts.push(`${group.name}: ${value}`);
    }
  });

  if (parts.length === 0) {
    return variantName;
  }
  return parts.join(", ");
}
