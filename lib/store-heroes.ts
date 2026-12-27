import { layoutStyleFor } from "@/lib/store-business-types";
import type { StoreBusinessType, StoreHeroStyle, StoreTemplateId } from "@/lib/types";

// The four ways a store's homepage can open (17.36). Any of them works in any
// template, in that template's colours and fonts. StoreOpening draws them.

export type StoreHeroDesign = {
  id: StoreHeroStyle;
  label: string;
  description: string;
};

/** In the order they are shown. */
export const storeHeroDesigns: StoreHeroDesign[] = [
  {
    id: "photo",
    label: "Big photo",
    description: "Your words on one wide photo",
  },
  {
    id: "split",
    label: "Side by side",
    description: "Your words next to a photo",
  },
  {
    id: "banners",
    label: "Photo and banners",
    description: "A main photo with two smaller banners",
  },
  {
    id: "products",
    label: "Product showcase",
    description: "Your words above your products",
  },
];

/** The opening a template was designed with. A store that hasn't chosen one
    has this. */
export function templateHeroStyle(
  templateId: StoreTemplateId,
  businessType: StoreBusinessType,
): StoreHeroStyle {
  switch (templateId) {
    case "tech":
      return "banners";
    case "boutique":
      return "split";
    case "fresh":
    case "beauty":
    case "fragrance":
      return "photo";
    case "artisan":
      return layoutStyleFor(businessType).heroLayout === "full-width" ? "photo" : "split";
  }
}

/** The two openings that suit a store best, the best one first: the one its
    template was designed with, then banners for a store that sells several
    kinds of things, or its products for a store with one. */
export function recommendedHeroStyles(
  templateId: StoreTemplateId,
  businessType: StoreBusinessType,
  kindCount: number,
): [StoreHeroStyle, StoreHeroStyle] {
  const best = templateHeroStyle(templateId, businessType);
  if (kindCount > 1 && best !== "banners") {
    return [best, "banners"];
  }
  return [best, "products"];
}
