import { sampleProducts, sampleStore } from "@/lib/sample-store";
import type {
  ProductFormErrors,
  ProductFormValues,
  VendorProduct,
  VendorProductAvailability,
  VendorProductOptionGroup,
  VendorProductStatus,
  VendorProductVariant,
} from "@/lib/types";

export const productStatusLabels: Record<VendorProductStatus, string> = {
  published: "Published",
  draft: "Draft",
  archived: "Archived",
};

export const productAvailabilityLabels: Record<
  VendorProductAvailability,
  string
> = {
  in_stock: "In stock",
  out_of_stock: "Out of stock",
};

export const productStorePrefix = `${sampleStore.link}/products/`;

/** Turns a product name or typed slug into lowercase letters, numbers, and single hyphens. */
export function slugifyProduct(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
}

/** Builds the public URL preview shown beneath ProductSlugField (8.16). */
export function buildProductPublicUrl(slug: string): string {
  const clean = slugifyProduct(slug) || "your-product";
  return `${productStorePrefix}${clean}`;
}

/** Generates combination variants from option groups while keeping user-edited prices/availability. */
export function syncVariantsWithOptionGroups(
  optionGroups: VendorProductOptionGroup[],
  basePrice: number,
  existingVariants: VendorProductVariant[],
): VendorProductVariant[] {
  const activeGroups = optionGroups.filter(
    (group) => group.name.trim() !== "" && group.values.length > 0,
  );

  if (activeGroups.length === 0) {
    return [];
  }

  let combinations: string[][] = [[]];
  for (const group of activeGroups) {
    const next: string[][] = [];
    for (const prefix of combinations) {
      for (const val of group.values) {
        next.push([...prefix, val]);
      }
    }
    combinations = next;
  }

  const fallbackPrice = Number.isFinite(basePrice) && basePrice > 0 ? basePrice : 0;

  return combinations.map((parts) => {
    const variantName = parts.join(" / ");
    const id = `var-${slugifyProduct(variantName)}`;
    const previous = existingVariants.find(
      (item) => item.id === id || item.name === variantName,
    );

    return {
      id,
      name: variantName,
      price: previous ? previous.price : fallbackPrice,
      available: previous ? previous.available : true,
      stock: previous?.stock,
    };
  });
}

/** Validates ProductFormValues before saving a draft or publishing (8.15 to 8.20, 8.32, 8.33). */
export function validateProductForm(
  values: ProductFormValues,
  requirePublishFields = true,
): ProductFormErrors {
  const errors: ProductFormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Enter a product name of at least 2 characters.";
  }

  const cleanSlug = values.slug.trim();
  if (cleanSlug === "") {
    errors.slug = "Enter a product URL slug.";
  } else if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(cleanSlug)) {
    errors.slug = "Use only lowercase letters, numbers, and single hyphens.";
  }

  if (requirePublishFields && values.category.trim() === "") {
    errors.category = "Select a category for this product.";
  }

  const rawPrice = values.price.trim();
  const parsedPrice = Number(rawPrice);
  if (rawPrice === "") {
    if (requirePublishFields) {
      errors.price = "Enter a valid price greater than 0.";
    }
  } else if (Number.isNaN(parsedPrice) || parsedPrice <= 0) {
    errors.price = "Enter a valid price greater than 0.";
  }

  if (values.discountPrice.trim() !== "") {
    const parsedDiscount = Number(values.discountPrice.trim());
    if (Number.isNaN(parsedDiscount) || parsedDiscount <= 0) {
      errors.discountPrice = "Enter a valid discount price greater than 0.";
    } else if (
      rawPrice !== "" &&
      !Number.isNaN(parsedPrice) &&
      parsedDiscount >= parsedPrice
    ) {
      errors.discountPrice =
        "Discount price must be lower than the regular price.";
    }
  }

  return errors;
}

export function createEmptyProductFormValues(): ProductFormValues {
  return {
    name: "",
    slug: "",
    description: "",
    category: "",
    price: "",
    discountPrice: "",
    status: "draft",
    availability: "in_stock",
    images: [],
    optionGroups: [],
    variants: [],
  };
}

export function productToFormValues(product: VendorProduct): ProductFormValues {
  return {
    name: product.name,
    slug: product.slug,
    description: product.description,
    category: product.category,
    price: String(product.price),
    discountPrice:
      product.discountPrice !== undefined ? String(product.discountPrice) : "",
    status: product.status,
    availability: product.availability,
    images: product.images,
    optionGroups: product.optionGroups,
    variants: product.variants,
  };
}

/** What the form holds as a product, saved at `updatedAt`. Saving changes to a
    product keeps what the form doesn't show, such as its stock. */
export function productFromForm(
  values: ProductFormValues,
  id: string,
  updatedAt: string,
  previous?: VendorProduct,
): VendorProduct {
  const discountPrice = values.discountPrice.trim();

  return {
    id,
    name: values.name.trim(),
    slug: values.slug.trim(),
    description: values.description.trim(),
    category: values.category,
    // A draft may not have a price yet.
    price: Number(values.price.trim()),
    discountPrice: discountPrice === "" ? undefined : Number(discountPrice),
    status: values.status,
    availability: values.availability,
    stock: previous?.stock,
    soldIn: previous?.soldIn ?? "everywhere",
    images: values.images,
    optionGroups: values.optionGroups,
    variants: values.variants,
    updatedAt,
  };
}

/** Sample vendor products for Ama's Fashion. */
export const sampleVendorProducts: VendorProduct[] = [
  {
    id: "prod-ankara-dress",
    name: sampleProducts.ankaraDress.name,
    slug: "ankara-dress",
    description:
      "Tailored flared wrap dress crafted from 100% cotton Ghanaian wax-print Ankara fabric with adjustable waist tie and side pockets.",
    category: "Dresses",
    price: sampleProducts.ankaraDress.price,
    status: "published",
    availability: "in_stock",
    soldIn: "everywhere",
    images: [
      {
        id: "img-ankara-1",
        url: sampleProducts.ankaraDress.imageSrc,
        fileName: "product-ankara-dress.jpg",
        isPrimary: true,
      },
    ],
    optionGroups: [
      { id: "opt-size", name: "Size", values: ["S", "M", "L", "XL"] },
    ],
    variants: [
      { id: "var-s", name: "S", price: 248, available: true, stock: 6 },
      { id: "var-m", name: "M", price: 248, available: true, stock: 9 },
      { id: "var-l", name: "L", price: 248, available: true, stock: 4 },
      { id: "var-xl", name: "XL", price: 260, available: false, stock: 0 },
    ],
    updatedAt: "2026-12-25T10:20:00Z",
  },
  {
    id: "prod-kente-top",
    name: sampleProducts.kenteTop.name,
    slug: "kente-top",
    description:
      "Structured short-sleeve woven Kente blouse in gold and ebony geometric motifs. Pairs effortlessly with high-waisted skirts or trousers.",
    category: "Tops & Blouses",
    price: sampleProducts.kenteTop.price,
    status: "published",
    availability: "in_stock",
    soldIn: "shop",
    images: [
      {
        id: "img-kente-top-1",
        url: sampleProducts.kenteTop.imageSrc,
        fileName: "product-kente-top.jpg",
        isPrimary: true,
      },
    ],
    optionGroups: [{ id: "opt-size-kt", name: "Size", values: ["S", "M", "L"] }],
    variants: [
      { id: "var-kt-s", name: "S", price: 158, available: true, stock: 5 },
      { id: "var-kt-m", name: "M", price: 158, available: true, stock: 8 },
      { id: "var-kt-l", name: "L", price: 158, available: true, stock: 3 },
    ],
    updatedAt: "2026-12-24T16:05:00Z",
  },
  {
    id: "prod-adinkra-earrings",
    name: sampleProducts.adinkraEarrings.name,
    slug: "adinkra-earrings",
    description:
      "Hand-hammered brass statement earrings finished in warm 18k gold plating. Lightweight for all-day comfort.",
    category: "Jewellery & Accessories",
    price: sampleProducts.adinkraEarrings.price,
    discountPrice: 140,
    status: "published",
    availability: "in_stock",
    stock: 4,
    soldIn: "everywhere",
    images: [
      {
        id: "img-earrings-1",
        url: sampleProducts.adinkraEarrings.imageSrc,
        fileName: "product-gold-earrings.jpg",
        isPrimary: true,
      },
    ],
    optionGroups: [],
    variants: [],
    updatedAt: "2026-12-24T09:30:00Z",
  },
  {
    id: "prod-kente-tunic",
    name: sampleProducts.kenteTunic.name,
    slug: "kente-tunic",
    description:
      "Breathable forest-green linen tunic accented with a handwoven gold and burgundy Kente strip along the collar and placket.",
    category: "Men's Wear",
    price: sampleProducts.kenteTunic.price,
    status: "published",
    availability: "in_stock",
    soldIn: "everywhere",
    images: [
      {
        id: "img-tunic-1",
        url: sampleProducts.kenteTunic.imageSrc,
        fileName: "product-kente-tunic.jpg",
        isPrimary: true,
      },
    ],
    optionGroups: [
      { id: "opt-size-tu", name: "Size", values: ["M", "L", "XL"] },
    ],
    variants: [
      { id: "var-tu-m", name: "M", price: 310, available: true, stock: 3 },
      { id: "var-tu-l", name: "L", price: 310, available: true, stock: 5 },
      { id: "var-tu-xl", name: "XL", price: 325, available: true, stock: 2 },
    ],
    updatedAt: "2026-12-23T11:45:00Z",
  },
  {
    id: "prod-kente-handbag",
    name: "Kente Structured Tote",
    slug: "kente-structured-tote",
    description:
      "Handcrafted structured handbag in authentic Bonwire Kente cloth with full-grain black leather handles and inner zip pocket.",
    category: "Bags & Footwear",
    price: 275,
    status: "draft",
    availability: "in_stock",
    stock: 8,
    soldIn: "everywhere",
    images: [
      {
        id: "img-bag-1",
        url: "/images/marketplace/prod-kente-handbag.jpg",
        fileName: "prod-kente-handbag.jpg",
        isPrimary: true,
      },
    ],
    optionGroups: [],
    variants: [],
    updatedAt: "2026-12-22T14:10:00Z",
  },
  {
    id: "prod-leather-sandals",
    name: "Cross-Strap Leather Sandals",
    slug: "cross-strap-leather-sandals",
    description:
      "Artisan-stitched tan leather flat sandals made in Kumasi with cushioned soles for everyday wear.",
    category: "Bags & Footwear",
    price: 195,
    status: "published",
    availability: "out_of_stock",
    stock: 0,
    soldIn: "everywhere",
    images: [
      {
        id: "img-sandals-1",
        url: "/images/marketplace/prod-leather-sandals.jpg",
        fileName: "prod-leather-sandals.jpg",
        isPrimary: true,
      },
    ],
    optionGroups: [],
    variants: [],
    updatedAt: "2026-12-20T08:15:00Z",
  },
  {
    id: "prod-royal-kente-stole",
    name: "Royal Ceremonial Kente Stole",
    slug: "royal-ceremonial-kente-stole",
    description:
      "Double-weave ceremonial Kente sash woven in traditional gold, emerald, and black Ashanti patterns.",
    category: "Kente Collection",
    price: 420,
    status: "archived",
    availability: "out_of_stock",
    stock: 0,
    soldIn: "everywhere",
    images: [],
    optionGroups: [],
    variants: [],
    updatedAt: "2026-12-13T12:00:00Z",
  },
];
