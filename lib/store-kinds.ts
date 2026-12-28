import { slugifyCategory } from "@/lib/vendor-categories";
import { storeCollectionsHref, storeShopHref } from "@/lib/store-website";
import type {
  StoreCategoryLink,
  StorefrontStore,
  StoreKind,
  StoreMenuLink,
  StoreProductCard,
} from "@/lib/types";

// The kinds of products a store sells (17.38), such as "Beauty" and
// "Electronics", and how its website shows them.
//
// A store category knows its kind (StoreCategoryLink.kind). A store with one
// kind has a plain list of categories; with two or more, its homepage, menus
// and shop are grouped by kind. Everything is worked out from the vendor's own
// categories and products.

// ── The kinds ────────────────────────────────────────────────

/** What a vendor chooses when no other kind fits. */
const kindWithoutName = "Other";
const nameForOther = "More products";

function isUnnamed(kind: string): boolean {
  return kind === kindWithoutName;
}

/** The store's kinds that have categories: the one it sells most first, then
    in its categories' order. "Other" is always last. */
export function storeKinds(store: StorefrontStore, categories: StoreCategoryLink[]): StoreKind[] {
  const names = [...new Set([store.category, ...categories.map(({ kind }) => kind)])];
  const inOrder = [
    ...names.filter((name) => !isUnnamed(name)),
    ...names.filter((name) => isUnnamed(name)),
  ];

  return inOrder
    .map((kind) => {
      const name = isUnnamed(kind) ? nameForOther : kind;
      const slug = slugifyCategory(name);
      const own = categories.filter((category) => category.kind === kind);
      return {
        name,
        slug,
        href: `${storeShopHref(store)}/${slug}`,
        categories: own,
        productCount: own.reduce((count, category) => count + category.productCount, 0),
      };
    })
    .filter((kind) => kind.categories.length > 0);
}

/** The store's kinds when it sells more than one, or else none: with a
    single kind there is nothing to group. */
export function severalKinds(store: StorefrontStore, categories: StoreCategoryLink[]): StoreKind[] {
  const kinds = storeKinds(store, categories);
  return kinds.length > 1 ? kinds : [];
}

/** The kind that a category belongs to. */
export function kindOfCategory(
  kinds: StoreKind[],
  categorySlug: string | undefined,
): StoreKind | undefined {
  return kinds.find(({ categories }) => categories.some(({ slug }) => slug === categorySlug));
}

/** The products of one kind, in the order given. */
export function cardsOfKind(kind: StoreKind, cards: StoreProductCard[]): StoreProductCard[] {
  return cards.filter((card) => kind.categories.some(({ name }) => name === card.category));
}

// ── The homepage ─────────────────────────────────────────────

/** One from each group in turn, then a second from each, and so on: a row with
    room for five shows something of every kind, not five of the first. */
export function takeTurns<Item>(groups: Item[][]): Item[] {
  const longest = Math.max(0, ...groups.map((group) => group.length));
  const inTurns: Item[] = [];
  for (let turn = 0; turn < longest; turn += 1) {
    for (const group of groups) {
      const item = group[turn];
      if (item !== undefined) {
        inTurns.push(item);
      }
    }
  }
  return inTurns;
}

/** Every category, one of each kind in turn. A store with one kind keeps its
    own order. */
export function categoriesInTurns(
  store: StorefrontStore,
  categories: StoreCategoryLink[],
): StoreCategoryLink[] {
  const kinds = severalKinds(store, categories);
  return kinds.length === 0 ? categories : takeTurns(kinds.map((kind) => kind.categories));
}

/** Every product, one of each kind in turn. A product whose category is hidden
    has no kind and comes last. A store with one kind keeps its own order. */
export function cardsInTurns(
  store: StorefrontStore,
  categories: StoreCategoryLink[],
  cards: StoreProductCard[],
): StoreProductCard[] {
  const kinds = severalKinds(store, categories);
  if (kinds.length === 0) {
    return cards;
  }

  const inTurns = takeTurns(kinds.map((kind) => cardsOfKind(kind, cards)));
  return [...inTurns, ...cards.filter((card) => !inTurns.includes(card))];
}

/** One kind's place on the homepage: its name, categories and products. */
export type KindSection = {
  name: string;
  /** Unique on the page, e.g. "electronics". */
  slug: string;
  /** Where "Shop all" leads. */
  href: string;
  categories: StoreCategoryLink[];
  cards: StoreProductCard[];
};

const mostSections = 5;
const fewestInSection = 2;
export const mostInSection = 4;

/** The homepage's sections, one for each kind. None for a store with one kind,
    or one so small that the rows above already show everything.

    Products the rows above leave out come first. Kinds with a single product,
    and those after the fifth, share "More from the shop", unless the rows above
    already show them all. */
export function kindSections(
  store: StorefrontStore,
  categories: StoreCategoryLink[],
  cards: StoreProductCard[],
  alreadyShown: StoreProductCard[],
): KindSection[] {
  const kinds = severalKinds(store, categories);
  const shownSlugs = new Set(alreadyShown.map(({ slug }) => slug));
  const isNew = (card: StoreProductCard) => !shownSlugs.has(card.slug);
  if (kinds.length === 0 || !cards.some(isNew)) {
    return [];
  }

  // New ones first, and one of each category in turn.
  function cardsFrom(from: StoreCategoryLink[]): StoreProductCard[] {
    const inTurns = takeTurns(
      from.map(({ name }) => {
        const own = cards.filter((card) => card.category === name);
        return [...own.filter(isNew), ...own.filter((card) => !isNew(card))];
      }),
    );
    return [...inTurns.filter(isNew), ...inTurns.filter((card) => !isNew(card))].slice(
      0,
      mostInSection,
    );
  }

  const own = kinds
    .filter((kind) => cardsOfKind(kind, cards).length >= fewestInSection)
    .slice(0, mostSections);
  if (own.length === 0) {
    return [];
  }

  const sections: KindSection[] = own.map((kind) => ({
    name: kind.name,
    slug: kind.slug,
    href: kind.href,
    categories: kind.categories,
    cards: cardsFrom(kind.categories),
  }));

  const others = kinds.filter((kind) => !own.includes(kind));
  const otherCategories = others.flatMap((kind) => kind.categories);
  const otherCards = cardsFrom(otherCategories);
  if (otherCards.some(isNew)) {
    sections.push({
      name: "More from the shop",
      slug: "more-from-the-shop",
      href: storeShopHref(store),
      categories: otherCategories,
      cards: otherCards,
    });
  }
  return sections;
}

// ── Long lists of categories ─────────────────────────────────

export type CategoryTiles = {
  shown: StoreCategoryLink[];
  /** How many categories the shop has, when some are left out. */
  allCount?: number;
};

const fewestTiles = 3;

/** The categories a vendor picked, with others after them when there are only
    one or two, so a row of tiles looks full. */
export function filledCategoryRow(
  picked: StoreCategoryLink[],
  allCategories: StoreCategoryLink[],
): StoreCategoryLink[] {
  const others = allCategories.filter((category) => !picked.includes(category));
  return [...picked, ...others].slice(0, Math.max(picked.length, fewestTiles));
}

/** The categories a row of tiles shows. When the shop has more than that, the
    last place is for a link to all of them, and allCount says how many. */
export function categoryTiles(
  picked: StoreCategoryLink[],
  allCategories: StoreCategoryLink[],
  mostTiles: number,
): CategoryTiles {
  if (allCategories.length <= Math.min(picked.length, mostTiles)) {
    return { shown: picked };
  }
  const shown = filledCategoryRow(picked, allCategories);
  return { shown: shown.slice(0, mostTiles - 1), allCount: allCategories.length };
}

/** A longer list than this is hard to read in a menu. */
export const mostInPlainMenu = 6;

const mostInLongMenuBar = 5;

/** What a menu bar shows beside "All products": the kinds of a store with
    several, or else its categories, and only the first few of a long list. */
export function menuBarLinks(
  store: StorefrontStore,
  categories: StoreCategoryLink[],
): { name: string; href: string }[] {
  const kinds = severalKinds(store, categories);
  if (kinds.length > 0) {
    return kinds.slice(0, mostInLongMenuBar);
  }
  return categories.length > mostInPlainMenu ? categories.slice(0, mostInLongMenuBar) : categories;
}

const mostInFooter = 6;

/** The footer's shop links after "All products": the kinds, or the first
    categories of a store with one kind, then the page with every category. */
export function footerCategoryLinks(
  store: StorefrontStore,
  categories: StoreCategoryLink[],
): StoreMenuLink[] {
  const kinds = severalKinds(store, categories);
  const shown = kinds.length > 0 ? kinds : categories.slice(0, mostInFooter);
  const links = shown.map(({ name, href }) => ({ label: name, href }));

  // One category is the same as the whole shop.
  if (categories.length > 1) {
    links.push({ label: "All categories", href: storeCollectionsHref(store) });
  }
  return links;
}
