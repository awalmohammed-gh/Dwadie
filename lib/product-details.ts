import type { ProductDetail, VendorCategory, VendorProduct } from "@/lib/types";

// What the product form asks about each kind of product (18.2): a dress has
// a material and a fit, a phone has a brand and a warranty.
//
// A kind has types, e.g. "Shoes" under Fashion. A type can ask for its own
// details and suggest its own options instead of the kind's.

/** One question of the form. Its label is also the detail's name. */
export type DetailField = {
  label: string;
  /** An example, shown while the field is empty. */
  example?: string;
  /** Leave out when the vendor types the answer. */
  choices?: string[];
  /** For answers of more than a few words. */
  isLong?: boolean;
};

export type OptionSuggestion = {
  name: string;
  /** A few values, e.g. "S, M, L". */
  example: string;
};

type Questions = {
  fields: DetailField[];
  options: OptionSuggestion[];
};

type ProductType = { name: string } & Partial<Questions>;

// ── Questions more than one kind asks ────────────────────────

const material: DetailField = { label: "Material", example: "e.g. 100% cotton" };
const measurements: DetailField = { label: "Measurements", example: "e.g. 40 x 30 x 12 cm" };
// For what comes in one size, so nothing is left to choose.
const oneSize: DetailField = { label: "Size", example: "e.g. One size" };
// For what comes in one colour. Shoppers can filter a Boutique shop by it.
const oneColour: DetailField = { label: "Colour", example: "e.g. Burgundy" };
const care: DetailField = { label: "Care", example: "e.g. Hand wash in cold water" };
const amount: DetailField = { label: "Amount", example: "e.g. 250 ml" };
const weight: DetailField = { label: "Weight or amount", example: "e.g. 5 kg" };
const ingredients: DetailField = {
  label: "Ingredients",
  example: "e.g. Shea butter, coconut oil",
  isLong: true,
};
const howToUse: DetailField = {
  label: "How to use",
  example: "e.g. Apply to clean skin, morning and night",
  isLong: true,
};
const howToStore: DetailField = {
  label: "How to store it",
  example: "e.g. Keep in a cool, dry place",
};
const whoFor: DetailField = {
  label: "Who it's for",
  choices: ["Women", "Men", "Women and men", "Girls", "Boys", "Children"],
};
const handmade: DetailField = {
  label: "Handmade",
  choices: ["Yes", "Partly", "No"],
};

const size: OptionSuggestion = { name: "Size", example: "S, M, L" };
const shoeSize: OptionSuggestion = { name: "Size", example: "40, 41, 42" };
const color: OptionSuggestion = { name: "Colour", example: "Black, Gold" };

// ── Perfume and electronics ──────────────────────────────────

// "Shop by scent" in the Fragrance design groups perfumes by this answer.
const scentFamily: DetailField = {
  label: "Scent family",
  choices: ["Floral", "Woody", "Fresh", "Amber", "Citrus", "Sweet"],
};
const scentNotes: DetailField = {
  label: "Scent notes",
  example: "e.g. Bergamot, rose, sandalwood",
  isLong: true,
};
const bottleSize: DetailField = { label: "Bottle size", example: "e.g. 50 ml" };
const bottleSizes: OptionSuggestion = { name: "Bottle size", example: "30 ml, 50 ml, 100 ml" };

const perfume: Questions = {
  fields: [
    {
      label: "Concentration",
      choices: [
        "Parfum",
        "Eau de parfum",
        "Eau de toilette",
        "Eau de cologne",
        "Perfume oil",
        "Body mist",
      ],
    },
    bottleSize,
    whoFor,
    scentFamily,
    scentNotes,
  ],
  options: [bottleSizes],
};

const electronicsFields: DetailField[] = [
  { label: "Brand", example: "e.g. Samsung" },
  { label: "Model", example: "e.g. Galaxy A55" },
  { label: "Condition", choices: ["New", "Refurbished", "Used"] },
  { label: "Warranty", example: "e.g. 12 months" },
];
const inTheBox: DetailField = {
  label: "In the box",
  example: "e.g. Phone, charger, USB-C cable",
  isLong: true,
};

// Phones and computers: what buyers compare as well.
const deviceQuestions: Questions = {
  fields: [
    ...electronicsFields,
    { label: "Storage", example: "e.g. 256 GB" },
    { label: "Memory (RAM)", example: "e.g. 8 GB" },
    { label: "Screen size", example: "e.g. 6.6 inches" },
    { label: "Battery", example: "e.g. 5,000 mAh" },
    inTheBox,
  ],
  options: [{ name: "Storage", example: "128 GB, 256 GB" }, color],
};

// ── Each kind ────────────────────────────────────────────────

/** By the kind's name in lib/product-kinds.ts. "Other" asks nothing: the
    vendor writes the details themself. */
const questionsByKind: Record<string, Questions & { types: ProductType[] }> = {
  Fashion: {
    fields: [
      material,
      oneColour,
      { label: "Fit", choices: ["Slim", "Regular", "Loose", "Made to measure"] },
      whoFor,
      care,
    ],
    options: [size, color],
    types: [
      { name: "Dresses" },
      { name: "Tops & Shirts" },
      { name: "Trousers & Skirts" },
      {
        name: "Shoes",
        fields: [material, oneColour, whoFor, care],
        options: [shoeSize, color],
      },
      {
        name: "Bags",
        fields: [material, oneColour, oneSize, measurements, whoFor, care],
        options: [color],
      },
      {
        name: "Jewellery",
        fields: [material, oneColour, oneSize, whoFor, care],
        options: [color],
      },
      {
        name: "Fabric",
        fields: [material, { label: "Length", example: "e.g. 6 yards" }, care],
        options: [{ name: "Length", example: "2 yards, 6 yards" }, color],
      },
      {
        name: "Accessories",
        fields: [material, oneColour, oneSize, whoFor, care],
        options: [color],
      },
    ],
  },
  Beauty: {
    fields: [amount, ingredients, howToUse],
    options: [{ name: "Amount", example: "100 ml, 250 ml" }],
    types: [
      {
        name: "Skincare",
        fields: [
          amount,
          {
            label: "Skin type",
            choices: ["All skin types", "Dry", "Oily", "Combination", "Sensitive"],
          },
          ingredients,
          howToUse,
        ],
      },
      {
        name: "Hair care",
        fields: [
          amount,
          { label: "Hair type", example: "e.g. Natural, 4A to 4C" },
          ingredients,
          howToUse,
        ],
      },
      { name: "Makeup", options: [{ name: "Shade", example: "Honey, Caramel, Cocoa" }] },
      { name: "Perfume", ...perfume },
      {
        name: "Body mist",
        fields: [bottleSize, whoFor, scentNotes],
        options: [bottleSizes],
      },
      { name: "Bath & Soap" },
    ],
  },
  Electronics: {
    fields: [...electronicsFields, inTheBox],
    options: [color],
    types: [
      { name: "Phones", ...deviceQuestions },
      { name: "Computers", ...deviceQuestions },
      { name: "Audio" },
      { name: "Watches" },
      { name: "TVs" },
      {
        name: "Accessories",
        fields: [
          ...electronicsFields,
          { label: "Works with", example: "e.g. iPhone 13 and newer" },
          inTheBox,
        ],
      },
    ],
  },
  Groceries: {
    fields: [weight, howToStore, ingredients],
    options: [{ name: "Weight or amount", example: "1 kg, 5 kg" }],
    types: [
      { name: "Fruits & Vegetables", fields: [weight, howToStore] },
      { name: "Rice & Grains" },
      { name: "Cooking Essentials" },
      { name: "Snacks & Drinks" },
    ],
  },
  "Food & Drinks": {
    fields: [
      { label: "Portion", example: "e.g. Serves 2" },
      { label: "May contain", example: "e.g. Nuts, milk" },
      ingredients,
    ],
    options: [{ name: "Portion", example: "Small, Large" }],
    types: [{ name: "Meals" }, { name: "Snacks" }, { name: "Drinks" }],
  },
  "Home & Living": {
    fields: [material, measurements, handmade, care],
    options: [size, color],
    types: [{ name: "Furniture" }, { name: "Kitchen" }, { name: "Bedding" }, { name: "Decor" }],
  },
  "Health & Wellness": {
    fields: [amount, howToStore, ingredients, howToUse],
    options: [{ name: "Amount", example: "30 tablets, 60 tablets" }],
    types: [
      { name: "Vitamins" },
      { name: "Personal Care" },
      {
        name: "Fitness",
        fields: [{ label: "Brand", example: "e.g. Domyos" }, material, measurements],
        options: [size, color],
      },
    ],
  },
  "Arts & Crafts": {
    fields: [material, measurements, handmade, care],
    options: [size, color],
    types: [{ name: "Baskets" }, { name: "Pottery" }, { name: "Beads" }, { name: "Paintings" }],
  },
  Other: { fields: [], options: [size, color], types: [] },
};

/** The one kind without questions. */
export const kindWithOwnDetails = "Other";

export function typesOfKind(kind: string): string[] {
  return (questionsByKind[kind]?.types ?? []).map(({ name }) => name);
}

/** What to ask about a product: its type's questions, or its kind's. */
export function questionsFor(kind: string, type: string): Questions {
  const { types, fields, options } = questionsByKind[kind] ?? {
    types: [],
    fields: [],
    options: [],
  };
  const chosenType = types.find(({ name }) => name === type);
  return {
    fields: chosenType?.fields ?? fields,
    options: chosenType?.options ?? options,
  };
}

// ── From the store category ──────────────────────────────────

/** What a shop sells: enough to know the kind of each of its categories. */
export type CategoryKinds = {
  /** What it sells most, e.g. "Fashion". */
  mainKind: string;
  categories: Pick<VendorCategory, "name" | "marketplaceCategory">[];
};

/** The kind of product a store category holds. */
export function kindOfCategory(shop: CategoryKinds, category: string): string {
  const storeCategory = shop.categories.find(({ name }) => name === category);
  return storeCategory?.marketplaceCategory ?? shop.mainKind;
}

/** The type with the same name as the store category, or "". */
export function typeOfCategory(shop: CategoryKinds, category: string): string {
  const types = typesOfKind(kindOfCategory(shop, category));
  return types.find((type) => type.toLowerCase() === category.toLowerCase()) ?? "";
}

// ── The answers ──────────────────────────────────────────────

export function detailValue(details: ProductDetail[], name: string): string {
  return details.find((detail) => detail.name === name)?.value ?? "";
}

/** The details with one answer changed or added. */
export function setDetail(details: ProductDetail[], name: string, value: string): ProductDetail[] {
  if (details.some((detail) => detail.name === name)) {
    return details.map((detail) => (detail.name === name ? { name, value } : detail));
  }
  return [...details, { name, value }];
}

// ── On the product's page (18.3) ─────────────────────────────

const longAnswerNames = new Set(
  Object.values(questionsByKind)
    .flatMap(({ fields, types }) => [...fields, ...types.flatMap((type) => type.fields ?? [])])
    .filter(({ isLong }) => isLong)
    .map(({ label }) => label),
);

/** More letters than this don't fit beside the detail's name. */
const longestShortAnswer = 60;

export type ShopperDetails = {
  /** A few words each, e.g. "Material". They go in a list. */
  short: ProductDetail[];
  /** Ingredients, how to use and the like. They read as text. */
  long: ProductDetail[];
};

/** Whether an answer reads as text, rather than fitting beside its name. */
export function isLongAnswer({ name, value }: ProductDetail): boolean {
  return longAnswerNames.has(name) || value.length > longestShortAnswer;
}

/** The vendor's answers as shoppers see them. Unanswered questions are left
    out, and so is anything the shopper chooses on the page, such as the
    bottle size. */
export function shopperDetails(
  product: Pick<VendorProduct, "details" | "optionGroups">,
): ShopperDetails {
  const optionNames = product.optionGroups.map(({ name }) => name);
  const answers = (product.details ?? []).filter(
    ({ name, value }) =>
      name.trim() !== "" && value.trim() !== "" && !optionNames.includes(name),
  );

  return {
    short: answers.filter((answer) => !isLongAnswer(answer)),
    long: answers.filter(isLongAnswer),
  };
}
