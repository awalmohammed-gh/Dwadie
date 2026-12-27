import { sampleVendorProducts } from "@/lib/products";
import { sampleProducts, sampleStore } from "@/lib/sample-store";
import type {
  CategoryFormErrors,
  CategoryFormValues,
  VendorCategory,
  VendorCategoryStatus,
} from "@/lib/types";

export const categoryStorePrefix = `${sampleStore.link}/collections/`;

export const categoryStatusLabels: Record<VendorCategoryStatus, string> = {
  active: "Active",
  inactive: "Inactive",
};

/** Converts a category name or typed slug into a URL-safe lowercase hyphenated slug. */
export function slugifyCategory(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/['’&]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 56);
}

/** Builds the public storefront collection URL preview for CategorySlugField (9.3). */
export function buildCategoryPublicUrl(slug: string): string {
  const clean = slugifyCategory(slug) || "category-slug";
  return `${categoryStorePrefix}${clean}`;
}

export function createEmptyCategoryFormValues(): CategoryFormValues {
  return {
    name: "",
    slug: "",
    description: "",
    status: "active",
    marketplaceCategory: "",
  };
}

export function categoryToFormValues(
  category: VendorCategory,
): CategoryFormValues {
  return {
    name: category.name,
    slug: category.slug,
    description: category.description,
    status: category.status,
    marketplaceCategory: category.marketplaceCategory ?? "",
  };
}

/** What the category forms change, ready to keep on a category. */
export function categoryChangesFrom({
  marketplaceCategory,
  ...values
}: CategoryFormValues): Omit<VendorCategory, "id" | "productCount" | "imageSrc"> {
  return { ...values, marketplaceCategory: marketplaceCategory || undefined };
}

/** Validates CategoryFormValues before creating or saving a category (9.2, 9.3, 9.10, 9.11). */
export function validateCategoryForm(
  values: CategoryFormValues,
  existingSlugs: string[] = [],
  currentSlug?: string,
): CategoryFormErrors {
  const errors: CategoryFormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Enter a category name of at least 2 characters.";
  }

  const cleanSlug = values.slug.trim();
  if (cleanSlug === "") {
    errors.slug = "Enter a URL-friendly slug for this category.";
  } else if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(cleanSlug)) {
    errors.slug = "Use only lowercase letters, numbers, and single hyphens.";
  } else if (
    cleanSlug !== currentSlug &&
    existingSlugs.some((slug) => slug.toLowerCase() === cleanSlug.toLowerCase())
  ) {
    errors.slug = "That category slug is already in use. Choose another.";
  }

  return errors;
}

/** How many of the store's products are filed under a category name.
    Every status counts (published, draft and archived), the same products
    the delete dialog warns about, so the cards never claim more or fewer
    products than the products page holds. */
function countProductsInCategory(categoryName: string): number {
  const productsInCategory = sampleVendorProducts.filter(
    (product) => product.category === categoryName,
  );
  return productsInCategory.length;
}

/** Sample storefront categories for Ama's Fashion. */
export const sampleVendorCategories: VendorCategory[] = [
  {
    id: "cat-dresses",
    name: "Dresses",
    slug: "dresses",
    description: "Tailored Ankara wrap dresses, maxi gowns, and occasion wear.",
    status: "active",
    productCount: countProductsInCategory("Dresses"),
    imageSrc: sampleProducts.ankaraDress.imageSrc,
  },
  {
    id: "cat-tops-blouses",
    name: "Tops & Blouses",
    slug: "tops-blouses",
    description: "Everyday woven Kente tops, peplum blouses, and crop shirts.",
    status: "active",
    productCount: countProductsInCategory("Tops & Blouses"),
    imageSrc: sampleProducts.kenteTop.imageSrc,
  },
  {
    id: "cat-mens-wear",
    name: "Men's Wear",
    slug: "mens-wear",
    description: "Kente-accented linen tunics, kaftans, and Northern smocks.",
    status: "active",
    productCount: countProductsInCategory("Men's Wear"),
    imageSrc: sampleProducts.kenteTunic.imageSrc,
  },
  {
    id: "cat-jewellery",
    name: "Jewellery & Accessories",
    slug: "jewellery-accessories",
    description: "Handcrafted Adinkra brass earrings and Krobo glass beadwork.",
    status: "active",
    productCount: countProductsInCategory("Jewellery & Accessories"),
    imageSrc: sampleProducts.adinkraEarrings.imageSrc,
  },
  {
    id: "cat-bags-footwear",
    name: "Bags & Footwear",
    slug: "bags-footwear",
    description: "Structured Kente handbags and artisan leather sandals.",
    status: "active",
    productCount: countProductsInCategory("Bags & Footwear"),
    imageSrc: "/images/marketplace/prod-kente-handbag.jpg",
  },
  {
    id: "cat-kente-collection",
    name: "Kente Collection",
    slug: "kente-collection",
    description: "Limited ceremonial weaves reserved for festive collections.",
    status: "inactive",
    productCount: countProductsInCategory("Kente Collection"),
  },
];

/** The category names the products pages offer, in the categories page's
    order. Read from the categories list above so the two can't drift
    apart: rename or add a category there. Inactive categories are
    included, so vendors can still file products under a hidden category,
    e.g. "Kente Collection". */
export const vendorStoreCategories: readonly string[] =
  sampleVendorCategories.map((category) => category.name);
