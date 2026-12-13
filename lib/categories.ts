import type { Category } from "@/lib/types";

// Category data for the landing page's category list (CLT2).

/** Placeholder picture shared by every category until licensed photos are
    supplied (CC4). To use a real photo, change that category's `imageSrc`. */
export const categoryPlaceholderImage = "/placeholders/category-photo.svg";

/** SAMPLE DATA (CL6): names, order and addresses are suggestions for the
    project owner to confirm or replace. Fashion, Beauty, Groceries and
    Electronics come from the wireframe; the rest are suggestions.
    Placeholder addresses: these pages don't exist yet, so they show
    "page not found". */
export const sampleCategories: Category[] = [
  { name: "Fashion", href: "/categories/fashion", imageSrc: categoryPlaceholderImage },
  { name: "Beauty", href: "/categories/beauty", imageSrc: categoryPlaceholderImage },
  { name: "Food & Drinks", href: "/categories/food-drinks", imageSrc: categoryPlaceholderImage },
  { name: "Groceries", href: "/categories/groceries", imageSrc: categoryPlaceholderImage },
  { name: "Electronics", href: "/categories/electronics", imageSrc: categoryPlaceholderImage },
  { name: "Home & Living", href: "/categories/home-living", imageSrc: categoryPlaceholderImage },
  { name: "Health & Wellness", href: "/categories/health-wellness", imageSrc: categoryPlaceholderImage },
  { name: "Arts & Crafts", href: "/categories/arts-crafts", imageSrc: categoryPlaceholderImage },
];
