import type { StoreCategoryChoice } from "@/lib/types";

// What a vendor sells (17.36): the kinds of products, chosen in store setup
// and in settings.
//
// A vendor chooses as many kinds as they like. One of them is the main one:
// it names the store on the marketplace and picks the website's design.
// Every kind also suggests a few store categories to start with.

export type ProductKind = {
  /** The marketplace's own name for it, e.g. "Beauty", or "Other". */
  name: string;
  /** Leave out for a plain icon. */
  imageSrc?: string;
  /** Store categories to start with. No name is in two kinds. */
  starterCategories: string[];
  /** Photos for the products in the setup's preview. */
  sampleProducts: string[];
};

const photos = "/images/marketplace";

/** In the order they are shown. */
export const productKinds: ProductKind[] = [
  {
    name: "Fashion",
    imageSrc: `${photos}/fashion.webp`,
    starterCategories: ["Women's Wear", "Men's Wear", "Shoes", "Bags & Accessories"],
    sampleProducts: [
      "/images/landing/product-ankara-dress.jpg",
      `${photos}/prod-kente-handbag.jpg`,
      `${photos}/prod-leather-sandals.jpg`,
      "/images/landing/product-kente-top.jpg",
    ],
  },
  {
    name: "Beauty",
    imageSrc: `${photos}/beauty.webp`,
    starterCategories: ["Skincare", "Hair Care", "Makeup", "Fragrance"],
    sampleProducts: [
      `${photos}/prod-shea-butter.jpg`,
      `${photos}/prod-face-cream.jpg`,
      `${photos}/prod-shea-oil.jpg`,
      "/images/templates/beauty/prod-cleanser.jpg",
    ],
  },
  {
    name: "Electronics",
    imageSrc: `${photos}/electronics-desk.webp`,
    starterCategories: ["Phones", "Computers", "Audio", "Phone Accessories"],
    sampleProducts: [
      "/images/templates/tech/prod-laptop.jpg",
      "/images/templates/tech/prod-smartwatch.jpg",
      "/images/templates/tech/prod-smartphone.jpg",
      "/images/templates/tech/prod-headphones.jpg",
    ],
  },
  {
    name: "Groceries",
    imageSrc: "/images/templates/fresh/cat-vegetables.jpg",
    starterCategories: ["Fruits & Vegetables", "Rice & Grains", "Cooking Essentials"],
    sampleProducts: [
      "/images/templates/fresh/cat-fruits.jpg",
      `${photos}/prod-gari.jpg`,
      "/images/templates/fresh/cat-vegetables.jpg",
      `${photos}/prod-cocoa-powder.jpg`,
    ],
  },
  {
    name: "Food & Drinks",
    imageSrc: `${photos}/prod-jollof-pack.jpg`,
    starterCategories: ["Meals", "Snacks", "Drinks"],
    sampleProducts: [
      `${photos}/prod-jollof-pack.jpg`,
      `${photos}/prod-sobolo.jpg`,
      `${photos}/prod-plantain-chips.jpg`,
    ],
  },
  {
    name: "Home & Living",
    imageSrc: `${photos}/interest-home.jpg`,
    starterCategories: ["Furniture", "Kitchen", "Bedding", "Decor"],
    sampleProducts: [
      `${photos}/prod-kente-cushion.jpg`,
      `${photos}/prod-wooden-utensils.jpg`,
      `${photos}/prod-woven-stool.jpg`,
      `${photos}/prod-earthenware-pot.jpg`,
    ],
  },
  {
    name: "Health & Wellness",
    imageSrc: `${photos}/prod-shea-oil.jpg`,
    starterCategories: ["Vitamins", "Personal Care", "Fitness"],
    sampleProducts: [
      "/images/templates/beauty/prod-black-soap.jpg",
      "/images/templates/beauty/prod-face-oil.jpg",
      "/images/templates/beauty/prod-body-lotion.jpg",
    ],
  },
  {
    name: "Arts & Crafts",
    imageSrc: `${photos}/interest-crafts.jpg`,
    starterCategories: ["Baskets", "Pottery", "Beads", "Paintings"],
    sampleProducts: [
      `${photos}/prod-woven-basket.jpg`,
      `${photos}/prod-earthenware-pot.jpg`,
      `${photos}/prod-woven-fan.jpg`,
      `${photos}/prod-beaded-necklace.jpg`,
    ],
  },
  {
    name: "Other",
    starterCategories: [],
    sampleProducts: [
      `${photos}/prod-leather-sandals.jpg`,
      `${photos}/prod-woven-basket.jpg`,
      `${photos}/prod-wireless-earbuds.jpg`,
    ],
  },
];

// ── Choosing kinds ───────────────────────────────────────────

export type KindsChoice = {
  /** The main kind, "" while nothing is chosen. Always one of `sells`. */
  category: string;
  /** Every kind the vendor sells, the main one included. */
  sells: string[];
};

/** Adds a kind, or takes it away. The first one chosen is the main one, and
    when the main one goes, the next takes its place. */
export function toggleKind(choice: KindsChoice, kind: string): KindsChoice {
  const isSold = (name: string) =>
    name === kind ? !choice.sells.includes(kind) : choice.sells.includes(name);
  // Always in the listed order, so the same choices are always equal.
  const sells = productKinds.map(({ name }) => name).filter(isSold);

  if (sells.includes(choice.category)) {
    return { category: choice.category, sells };
  }
  return { category: sells[0] ?? "", sells };
}

/** The chosen kinds, the main one first and the others as they are listed. */
export function chosenKinds({ category, sells }: KindsChoice): ProductKind[] {
  const chosen = productKinds.filter(({ name }) => sells.includes(name));
  const main = chosen.filter(({ name }) => name === category);
  const others = chosen.filter(({ name }) => name !== category);
  return [...main, ...others];
}

/** "Beauty", "Beauty and Fashion", or "Beauty, Fashion and more". */
export function kindsInWords(choice: KindsChoice): string {
  const [first, second, ...others] = chosenKinds(choice).map(({ name }) => name);
  if (first === undefined) {
    return "";
  }
  if (second === undefined) {
    return first;
  }
  if (others.length === 0) {
    return `${first} and ${second}`;
  }
  return `${first}, ${second} and more`;
}

export function checkSells(sells: string[]): string | undefined {
  if (sells.length === 0) {
    return "Choose at least one thing you sell.";
  }
  return undefined;
}

/** Sample photos that show a bit of everything the vendor sells: one of each
    kind in turn, the main kind first. */
export function sampleProductPhotos(choice: KindsChoice, count: number): string[] {
  const kinds = chosenKinds(choice);
  const longestList = Math.max(0, ...kinds.map(({ sampleProducts }) => sampleProducts.length));

  const photosInTurn: string[] = [];
  for (let turn = 0; turn < longestList; turn += 1) {
    for (const { sampleProducts } of kinds) {
      const photo = sampleProducts[turn];
      if (photo !== undefined && !photosInTurn.includes(photo)) {
        photosInTurn.push(photo);
      }
    }
  }
  return photosInTurn.slice(0, count);
}

// ── The first store categories ───────────────────────────────

/** The store categories after the chosen kinds change: what the vendor
    already picked for the kinds they keep, and the suggestions of new ones. */
export function categoriesForKinds(
  categories: StoreCategoryChoice[],
  oldSells: string[],
  newSells: string[],
): StoreCategoryChoice[] {
  const kept = categories.filter(({ kind }) => newSells.includes(kind));
  const suggested = productKinds
    .filter(({ name }) => newSells.includes(name) && !oldSells.includes(name))
    .flatMap(({ name, starterCategories }) =>
      starterCategories.map((category) => ({ name: category, kind: name })),
    )
    // The vendor may have typed a suggestion themself, under another kind.
    .filter((category) => checkNewCategory(kept, category.name) === undefined);
  return [...kept, ...suggested];
}

/** The message when a store category the vendor typed can't be added. */
export function checkNewCategory(
  categories: StoreCategoryChoice[],
  name: string,
): string | undefined {
  const typed = name.trim().toLowerCase();
  if (typed.length < 2) {
    return "Use at least 2 characters.";
  }
  if (categories.some((category) => category.name.toLowerCase() === typed)) {
    return "You already have this category.";
  }
  return undefined;
}
