import { discountPercentage } from "@/components/marketplace/DiscountBadge";
import { materialsOf, pieceFacts } from "@/lib/store-details";
import { destinationHref } from "@/lib/store-website";
import type {
  StoreCategoryLink,
  StorefrontStore,
  StoreProductCard,
  StorePromotion,
  StoreWebsite,
  StoreWebsiteImage,
} from "@/lib/types";

// The parts that make a store's homepage feel like a marketplace (17.33,
// 17.34): banners, deals and more products. Any template can use them; the
// Tech template is the first.
//
// Everything is worked out from the store's own website, products and prices.
// A row without enough products is left out, so a small shop never looks half
// empty.

// ── Banners ──────────────────────────────────────────────────

/** A banner ready to show: its words, its photo and where it leads. */
export type StoreBanner = {
  heading: string;
  text?: string;
  actionLabel: string;
  href: string;
  image?: StoreWebsiteImage;
};

/** One of the vendor's promotions as a banner. */
export function promotionBanner(store: StorefrontStore, promotion: StorePromotion): StoreBanner {
  return {
    heading: promotion.heading,
    text: promotion.text,
    actionLabel: promotion.action.label,
    href: destinationHref(store, promotion.action.to),
    image: promotion.image,
  };
}

const fewestCategoriesForBanners = 3;

/** The two small banners beside the hero: the vendor's own, then the first
    categories in the places left. Without banners of its own, a shop with one
    or two categories has none: its tiles would only show the same again. */
export function storeHeroBanners(
  store: StorefrontStore,
  website: StoreWebsite,
  categories: StoreCategoryLink[],
): StoreBanner[] {
  const own = (website.heroTiles ?? []).map((tile) => promotionBanner(store, tile));
  if (own.length === 0 && categories.length < fewestCategoriesForBanners) {
    return [];
  }

  const ofCategories = categories.map((category) => ({
    heading: category.name,
    text: category.description,
    actionLabel: "Shop now",
    href: category.href,
    // Nothing to describe: the heading beside the photo says what it shows.
    image: category.imageSrc === undefined ? undefined : { src: category.imageSrc, alt: "" },
  }));
  // Never two banners that lead to the same place.
  const others = ofCategories.filter(({ href }) => own.every((banner) => banner.href !== href));
  return [...own, ...others].slice(0, 2);
}

/** Products for the "Product showcase" opening (17.36): those with a photo,
    the vendor's featured ones first. */
export function showcaseProducts(
  featuredCards: StoreProductCard[],
  cards: StoreProductCard[],
): { name: string; href: string; imageSrc: string }[] {
  const others = cards.filter((card) => !featuredCards.includes(card));
  return [...featuredCards, ...others].flatMap(({ name, href, imageSrc }) =>
    imageSrc === undefined ? [] : [{ name, href, imageSrc }],
  );
}

// ── Deals ────────────────────────────────────────────────────

/** Products in stock with a real discount, the largest discount first. */
export function storeDeals(cards: StoreProductCard[]): StoreProductCard[] {
  function discountOf(card: StoreProductCard): number {
    return discountPercentage(card.originalPrice, card.price);
  }

  return cards
    .filter((card) => !card.outOfStock && discountOf(card) >= 1)
    .sort((first, second) => discountOf(second) - discountOf(first));
}

// ── A closer look ────────────────────────────────────────────

/** The product an Artisan store shows large (17.59): the first featured one with
    a photo whose vendor said its material, size or care. */
export function closeUpProduct(featured: StoreProductCard[]): StoreProductCard | undefined {
  return featured.find((card) => card.imageSrc !== undefined && pieceFacts(card).length > 0);
}

// ── Materials ────────────────────────────────────────────────

export type MaterialTile = {
  /** e.g. "Leather". */
  name: string;
  /** How many products are made of it. */
  count: number;
  /** A product's photo, shown close up. */
  imageSrc?: string;
};

export const fewestMaterials = 3;
const mostMaterials = 6;

/** What an Artisan store's products are made of (17.59), the most common first,
    or none when the vendor has named fewer than three materials. */
export function materialTiles(cards: StoreProductCard[]): MaterialTile[] {
  const names = [...new Set(cards.flatMap(materialsOf))];
  if (names.length < fewestMaterials) {
    return [];
  }

  const materials = names
    .map((name) => ({ name, madeOfIt: cards.filter((card) => materialsOf(card).includes(name)) }))
    .sort((first, second) => second.madeOfIt.length - first.madeOfIt.length)
    .slice(0, mostMaterials);

  // Each has the photo of another product where it can. The materials with the
  // fewest products choose first, because they have the least to choose from.
  const photos = new Map<string, StoreProductCard | undefined>();
  for (const { name, madeOfIt } of [...materials].reverse()) {
    const taken = [...photos.values()];
    const withPhoto = madeOfIt
      .filter(({ imageSrc }) => imageSrc !== undefined)
      // A product made of this alone shows it best.
      .sort((first, second) => materialsOf(first).length - materialsOf(second).length);
    photos.set(name, withPhoto.find((card) => !taken.includes(card)) ?? withPhoto[0]);
  }

  return materials.map(({ name, madeOfIt }) => ({
    name,
    count: madeOfIt.length,
    imageSrc: photos.get(name)?.imageSrc,
  }));
}

// ── More products ────────────────────────────────────────────

export const fewestMoreProducts = 4;
const mostMoreProducts = 8;

/** Products the homepage's main row leaves out, when there are enough of
    them for a row of their own. */
export function moreStoreProducts(
  cards: StoreProductCard[],
  alreadyShown: StoreProductCard[],
): StoreProductCard[] {
  const shownSlugs = alreadyShown.map((card) => card.slug);
  const others = cards.filter((card) => !shownSlugs.includes(card.slug));
  if (others.length < fewestMoreProducts) {
    return [];
  }
  return others.slice(0, mostMoreProducts);
}
