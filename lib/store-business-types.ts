import type { StoreBusinessType, StoreLayoutStyle } from "@/lib/types";

// Business types and their layout styles (Phase 16, 16.3, decision VS19).
//
// Every store website uses the same components, but each kind of business
// gets a few different layout choices: how the hero is arranged, the shape
// of the product photos and whether a photo may be trimmed. (How many
// products sit in a row was one of them until 16.56; it is now the same
// for every store.) Together with each vendor's colours,
// logo, photos and words, this keeps websites from looking identical.

// ── Names ────────────────────────────────────────────────────

/** Each business type's name, for people (for example in the dashboard
    when vendors choose their type later). */
export const businessTypeLabels: Record<StoreBusinessType, string> = {
  fashion: "Fashion",
  food: "Restaurants and food",
  electronics: "Electronics",
  beauty: "Beauty and skincare",
  groceries: "Groceries",
  furniture: "Furniture",
  appliances: "Appliances",
  "arts-crafts": "Arts and crafts",
  general: "General merchandise",
};

// ── Layout styles ────────────────────────────────────────────

/** Each business type's layout choices, as decision VS19 lists them.
    Clothes and beauty products suit tall photos; food and furniture suit
    wide photos; electronics and appliances show the whole item on white so
    nothing is trimmed. */
export const businessTypeStyles: Record<StoreBusinessType, StoreLayoutStyle> = {
  fashion: {
    heroLayout: "beside",
    productPhotoShape: "tall",
    productPhotoFit: "fill",
  },
  food: {
    heroLayout: "full-width",
    productPhotoShape: "wide",
    productPhotoFit: "fill",
  },
  electronics: {
    heroLayout: "beside",
    productPhotoShape: "square",
    productPhotoFit: "whole-item",
  },
  beauty: {
    heroLayout: "beside",
    productPhotoShape: "tall",
    productPhotoFit: "fill",
  },
  groceries: {
    heroLayout: "beside",
    productPhotoShape: "square",
    productPhotoFit: "fill",
  },
  furniture: {
    heroLayout: "full-width",
    productPhotoShape: "wide",
    productPhotoFit: "fill",
  },
  appliances: {
    heroLayout: "beside",
    productPhotoShape: "square",
    productPhotoFit: "whole-item",
  },
  "arts-crafts": {
    heroLayout: "full-width",
    productPhotoShape: "square",
    productPhotoFit: "fill",
  },
  general: {
    heroLayout: "beside",
    productPhotoShape: "square",
    productPhotoFit: "fill",
  },
};

/** The layout choices for a kind of business. Components ask this rather
    than reading the table directly, so a vendor's own choices can later be
    applied here, in one place. */
export function layoutStyleFor(businessType: StoreBusinessType): StoreLayoutStyle {
  return businessTypeStyles[businessType];
}

// ── From a store's category ──────────────────────────────────

/** The business type to use when a store has not chosen one (16.36),
    from its marketplace category. A category with no match is "general". */
export function businessTypeForCategory(category: string): StoreBusinessType {
  switch (category) {
    case "Fashion":
      return "fashion";
    case "Food & Drinks":
      return "food";
    case "Electronics":
      return "electronics";
    case "Beauty":
    case "Health & Wellness":
      return "beauty";
    case "Groceries":
      return "groceries";
    case "Home & Living":
      return "furniture";
    case "Arts & Crafts":
      return "arts-crafts";
    default:
      return "general";
  }
}
