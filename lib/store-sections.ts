import { beautyWords } from "@/components/store-website/beauty/beautyWords";
import { freshWords } from "@/components/store-website/fresh/freshWords";
import { fragranceWords } from "@/lib/fragrance";
import type {
  StoreCategoryLink,
  StorefrontStore,
  StorePromotion,
  StoreSectionHeadings,
  StoreSectionVisibility,
  StoreTemplateId,
  StoreWebsite,
} from "@/lib/types";

// The sections of a store's homepage (18.9): which ones each template has and
// in what order, which are switched on, their headings, and how much each has
// room for. The homepages and the dashboard's Sections page both read this,
// so what the page offers is what shoppers see.

// ── Which sections, in order ─────────────────────────────────

export type HomepageSection =
  | "highlights"
  | "categories"
  | "deals"
  | "newArrivals"
  | "featuredProducts"
  | "closeUp"
  | "materials"
  | "groups"
  | "kinds"
  | "promotion"
  | "storyAndHelp";

/** Each template's sections as shoppers meet them, after the opening. */
export const templateSections: Record<StoreTemplateId, HomepageSection[]> = {
  tech: [
    "highlights",
    "categories",
    "deals",
    "promotion",
    "newArrivals",
    "featuredProducts",
    "kinds",
    "storyAndHelp",
  ],
  boutique: [
    "highlights",
    "categories",
    "newArrivals",
    "deals",
    "promotion",
    "featuredProducts",
    "kinds",
    "storyAndHelp",
  ],
  fresh: [
    "categories",
    "highlights",
    "deals",
    "newArrivals",
    "featuredProducts",
    "groups",
    "kinds",
    "promotion",
    "storyAndHelp",
  ],
  beauty: [
    "highlights",
    "categories",
    "deals",
    "newArrivals",
    "featuredProducts",
    "promotion",
    "kinds",
    "groups",
    "storyAndHelp",
  ],
  fragrance: [
    "highlights",
    "categories",
    "deals",
    "featuredProducts",
    "promotion",
    "kinds",
    "groups",
    "newArrivals",
    "storyAndHelp",
  ],
  artisan: [
    "highlights",
    "categories",
    "newArrivals",
    "featuredProducts",
    "closeUp",
    "deals",
    "materials",
    "kinds",
    "promotion",
    "storyAndHelp",
  ],
};

/** Whether a template shows a second promotion beside the first. */
export function hasSecondPromotion(templateId: StoreTemplateId): boolean {
  return ["tech", "boutique", "fragrance"].includes(templateId);
}

/** Whether a template shows a few words above a promotion's heading. */
export function hasPromotionEyebrow(templateId: StoreTemplateId): boolean {
  return templateId === "boutique";
}

// ── Switched on or off ───────────────────────────────────────

/** Whether the vendor shows a part. Everything shows until switched off. */
export function isPartOn(website: StoreWebsite, part: keyof StoreSectionVisibility): boolean {
  return website.sectionVisibility?.[part] !== false;
}

/** The promotion shoppers see. One that is switched off keeps its words on
    the website, so read it here and not from `website.promotion`. */
export function shownPromotion(website: StoreWebsite): StorePromotion | undefined {
  return isPartOn(website, "promotion") ? website.promotion : undefined;
}

/** The banner beside the promotion. It never stands alone. */
export function shownSecondPromotion(website: StoreWebsite): StorePromotion | undefined {
  const isShown =
    shownPromotion(website) !== undefined && isPartOn(website, "secondPromotion");
  return isShown ? website.secondPromotion : undefined;
}

// ── Headings ─────────────────────────────────────────────────

/** The headings a template gives its sections. */
export function templateHeadings(
  store: StorefrontStore,
  { templateId, businessType }: Pick<StoreWebsite, "templateId" | "businessType">,
  categories: StoreCategoryLink[],
): Required<StoreSectionHeadings> {
  const usual = {
    categories: "Shop by category",
    deals: "On offer now",
    newArrivals: "New arrivals",
    featuredProducts: "Featured products",
    closeUp: "A closer look",
    materials: "Shop by material",
    groups: "Shop by collection",
  };

  switch (templateId) {
    case "tech":
      return { ...usual, deals: "Top deals" };
    case "boutique":
      return { ...usual, deals: "Style offers", featuredProducts: "Boutique favourites" };
    case "fresh":
      return {
        ...usual,
        categories: "Shop by Category",
        featuredProducts: freshWords(categories).featured,
      };
    case "beauty": {
      const { offers, concerns } = beautyWords(businessType);
      return { ...usual, deals: offers, featuredProducts: "Our favourites", groups: concerns };
    }
    case "fragrance": {
      const words = fragranceWords(store);
      return {
        ...usual,
        categories: words.categories,
        deals: words.offers,
        featuredProducts: "Bestsellers",
      };
    }
    case "artisan":
      return { ...usual, categories: "Explore our collections" };
  }
}

/** The headings shoppers see: the vendor's own, or else the template's. */
export function sectionHeadings(
  store: StorefrontStore,
  website: StoreWebsite,
  categories: StoreCategoryLink[],
): Required<StoreSectionHeadings> {
  return { ...templateHeadings(store, website, categories), ...website.sectionHeadings };
}

// ── How much fits ────────────────────────────────────────────

/** How many category tiles each template has room for. */
export const mostCategoryTiles: Record<StoreTemplateId, number> = {
  tech: 6,
  boutique: 6,
  fresh: 6,
  beauty: 4,
  fragrance: 6,
  artisan: 4,
};

/** How many categories a vendor can choose. When the shop has more than there
    is room for, the last tile leads to all of them (categoryTiles). Boutique
    has a link beside the heading for that, so every tile is a category. */
export function mostChosenCategories(
  templateId: StoreTemplateId,
  categoryCount: number,
): number {
  const mostTiles = mostCategoryTiles[templateId];
  if (templateId === "boutique") {
    return Math.min(categoryCount, mostTiles);
  }
  return categoryCount > mostTiles ? mostTiles - 1 : categoryCount;
}

/** How many products stand in one row of each template. */
export const mostInProductRow: Record<StoreTemplateId, number> = {
  tech: 5,
  boutique: 6,
  fresh: 5,
  beauty: 4,
  fragrance: 6,
  artisan: 5,
};

/** Discounted products in stock needed before the deals show. */
export function fewestDeals(templateId: StoreTemplateId): number {
  return templateId === "fragrance" ? 1 : 2;
}

/** Groups with products needed before they show: Beauty's stand side by side
    as tiles, and one tile alone looks like a mistake. */
export function fewestGroups(templateId: StoreTemplateId): number {
  return templateId === "beauty" ? 2 : 1;
}

export const mostGroups = 4;

/** Beauty's groups have a page of their own, so they hold more. */
export function mostInGroup(templateId: StoreTemplateId): number {
  return templateId === "beauty" ? 12 : mostInProductRow[templateId];
}
