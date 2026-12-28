import { sampleVendorProducts } from "@/lib/products";
import { sampleProducts } from "@/lib/sample-store";
import type {
  CategoryFormErrors,
  CategoryFormValues,
  VendorCategory,
  VendorCategoryStatus,
  VendorProduct,
} from "@/lib/types";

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

/** What a store's category addresses start with, e.g.
    "dwadie.co/amasfashion/collections/". */
export function categoryAddressStart(storeLink: string): string {
  return `${storeLink}/collections/`;
}

/** The category's page as shown under its address field (9.3). */
export function categoryAddress(storeLink: string, slug: string): string {
  return `${categoryAddressStart(storeLink)}${slugifyCategory(slug) || "category-slug"}`;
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

/** The products after a category's name changed: those in it move to the new
    name, or to none when it is "" (18.9). */
export function moveProducts(
  products: VendorProduct[],
  oldName: string,
  newName: string,
): VendorProduct[] {
  if (oldName === newName) {
    return products;
  }
  return products.map((product) =>
    product.category === oldName ? { ...product, category: newName } : product,
  );
}

/** Validates CategoryFormValues before creating or saving a category (9.2, 9.3, 9.10, 9.11).
    `existing` are the shop's categories, and `current` the one being edited. */
export function validateCategoryForm(
  values: CategoryFormValues,
  existing: Pick<VendorCategory, "id" | "name" | "slug">[] = [],
  current?: Pick<VendorCategory, "id">,
): CategoryFormErrors {
  const errors: CategoryFormErrors = {};
  const others = existing.filter(({ id }) => id !== current?.id);
  const typedName = values.name.trim().toLowerCase();

  if (values.name.trim().length < 2) {
    errors.name = "Enter a category name of at least 2 characters.";
  } else if (others.some(({ name }) => name.toLowerCase() === typedName)) {
    // Products name their category, so two can't share a name.
    errors.name = "You already have a category with this name.";
  }

  const cleanSlug = values.slug.trim();
  if (cleanSlug === "") {
    errors.slug = "Enter a URL-friendly slug for this category.";
  } else if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(cleanSlug)) {
    errors.slug = "Use only lowercase letters, numbers, and single hyphens.";
  } else if (others.some(({ slug }) => slug === cleanSlug)) {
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
    id: "cat-women",
    name: "Women",
    slug: "women",
    description: "Satin dresses, tailored trousers and pieces for day and evening.",
    status: "active",
    productCount: countProductsInCategory("Women"),
    imageSrc: "/images/templates/boutique/campaign-banner.jpg",
  },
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
    imageSrc: "/images/marketplace/prod-smock-shirt.jpg",
  },
  {
    id: "cat-jewellery",
    name: "Jewellery",
    slug: "jewellery",
    description: "Handcrafted Adinkra brass earrings and Krobo glass beadwork.",
    status: "active",
    productCount: countProductsInCategory("Jewellery"),
    imageSrc: sampleProducts.adinkraEarrings.imageSrc,
  },
  {
    id: "cat-streetwear",
    name: "Streetwear",
    slug: "streetwear",
    description: "Relaxed denim and heavyweight tees for every day.",
    status: "active",
    productCount: countProductsInCategory("Streetwear"),
    imageSrc: "/images/marketplace/fashion.webp",
  },
  {
    id: "cat-footwear",
    name: "Footwear",
    slug: "footwear",
    description: "Sneakers, trainers and leather sandals.",
    status: "active",
    productCount: countProductsInCategory("Footwear"),
    imageSrc: "/images/templates/boutique/col-sneakers.jpg",
  },
  {
    id: "cat-bags-accessories",
    name: "Bags & Accessories",
    slug: "bags-accessories",
    description: "Leather totes, shoulder bags and structured Kente handbags.",
    status: "active",
    productCount: countProductsInCategory("Bags & Accessories"),
    imageSrc: "/images/templates/boutique/col-bags.jpg",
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

