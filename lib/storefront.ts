import { formatCedis } from "@/lib/format-price";
import { testWhatsAppNumber } from "@/lib/marketplace";
import { sampleVendorProducts } from "@/lib/products";
import { sampleStore, sampleStoreSlug } from "@/lib/sample-store";
import { sampleVendorCategories } from "@/lib/vendor-categories";
import type {
  MarketplaceProduct,
  StorefrontCartLine,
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

/** Every store that has a public page. */
export const sampleStorefronts: StorefrontStore[] = [amasFashion];

/** Each store's products and categories, by the store's slug. Only Ama's
    Fashion has dashboard data so far. */
const productsByStore: Record<string, VendorProduct[]> = {
  [sampleStoreSlug]: sampleVendorProducts,
};
const categoriesByStore: Record<string, VendorCategory[]> = {
  [sampleStoreSlug]: sampleVendorCategories,
};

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

// ── Products and categories ──────────────────────────────────

/** The store's products shoppers can see: published only (SV1). Drafts and
    archived products stay in the dashboard. */
export function storefrontProducts(store: StorefrontStore): VendorProduct[] {
  const products = productsByStore[store.slug];
  if (products === undefined) {
    return [];
  }
  return products.filter((product) => product.status === "published");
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

/** The category pills (SV8): the store's active categories that have at
    least one visible product, in the categories page's order. An empty
    category would only lead to an empty grid. */
export function storefrontCategories(store: StorefrontStore): string[] {
  const categories = categoriesByStore[store.slug];
  if (categories === undefined) {
    return [];
  }

  const products = storefrontProducts(store);
  const names: string[] = [];
  for (const category of categories) {
    const isActive = category.status === "active";
    const hasProducts = products.some(
      (product) => product.category === category.name,
    );
    if (isActive && hasProducts) {
      names.push(category.name);
    }
  }
  return names;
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

/** The price to show: the chosen option's price when the product has
    options; otherwise the discount price with the full price crossed out,
    or just the price (SV14). */
export function productPrice(
  product: VendorProduct,
  variant: VendorProductVariant | undefined,
): { current: number; original?: number } {
  if (variant !== undefined) {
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

// ── Cart ─────────────────────────────────────────────────────

/** The most of one product and option a shopper can add (SV16). */
export const largestQuantity = 10;

/** A cart line's id: the product and its option, so each size is its own
    line, e.g. "ankara-dress:M". */
export function cartLineId(productSlug: string, variantName: string): string {
  return `${productSlug}:${variantName}`;
}

/** What one cart line costs. */
export function lineTotal(line: StorefrontCartLine): number {
  return line.unitPrice * line.quantity;
}

/** A line's name in a message or a list: "Ankara Dress (M)", or just the
    product's name when it has no options. */
export function lineName(line: StorefrontCartLine): string {
  if (line.variantName === "") {
    return line.productName;
  }
  return `${line.productName} (${line.variantName})`;
}

// ── WhatsApp ─────────────────────────────────────────────────

/** A link that opens WhatsApp with a chat to the number and the message
    already written. wa.me wants digits only: "+233 24 123 4567" becomes
    "233241234567". */
export function whatsAppLink(number: string, message: string): string {
  const digitsOnly = number.replace(/\D/g, "");
  return `https://wa.me/${digitsOnly}?text=${encodeURIComponent(message)}`;
}

/** The first message from the store page's WhatsApp button (10.10). */
export function storeGreetingMessage(store: StorefrontStore): string {
  return `Hello ${store.name}! I found your store on Dwadie and I have a question.`;
}

/** An order for some cart lines (10.24): each line, then the total. */
export function orderMessage(
  store: StorefrontStore,
  lines: StorefrontCartLine[],
): string {
  let total = 0;
  const lineTexts: string[] = [];
  for (const line of lines) {
    total += lineTotal(line);
    lineTexts.push(
      `• ${line.quantity} x ${lineName(line)}: ${formatCedis(lineTotal(line))}`,
    );
  }

  return [
    `Hello ${store.name}! I'd like to order from your store on Dwadie:`,
    ...lineTexts,
    `Total: ${formatCedis(total)}`,
  ].join("\n");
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

/** One of a product with no options, as a cart line: what a card's add to
    cart button adds (SV9). */
export function singleItemLine(product: VendorProduct): StorefrontCartLine {
  return {
    id: cartLineId(product.slug, ""),
    productSlug: product.slug,
    productName: product.name,
    variantName: "",
    unitPrice: productPrice(product, undefined).current,
    quantity: 1,
    imageSrc: productPhotos(product)[0],
  };
}
