import type { StoreTemplateId } from "@/lib/types";

// E-commerce website template definitions and category-to-template
// recommendations.
//
// Dwadie provides six distinct website templates so every vendor gets a
// storefront tailored to the products they sell:
//   1. Tech      electronics, phones, computers, gadgets and accessories
//   2. Boutique  clothing, sneakers, footwear, bags and fashion accessories
//   3. Fresh     groceries, produce, supermarkets and food provisions
//   4. Beauty    cosmetics, skincare, haircare and beauty
//   5. Fragrance perfumes, perfume oils and body mists
//   6. Artisan   arts, crafts, handmade items and homeware (existing design)
//
// Each template supplies recommended default colours and typography, while
// vendors remain free to customize their branding or switch templates
// without losing any products or categories.

export type TemplateHeadingFont = "sans" | "serif";

export type StoreTemplatePalette = {
  /** Primary brand surface colour (announcement bar, hero overlay, dark cards).
      Must carry white text at 4.5 to 1 or higher. */
  primary: string;
  /** Interactive button, active navigation underline and badge colour.
      Must carry white text at 4.5 to 1 or higher. */
  action: string;
  /** Accessible accent text colour used for prices and small labels on the
      template's page and band surfaces (at least 4.5 to 1). */
  accent: string;
  /** Secondary decorative accent colour (such as Fresh's warm orange or
      Beauty's dusty rose) used on large badges or dark hero banners. */
  highlight: string;
  /** Main page background colour. */
  page: string;
  /** Secondary band or image-well background colour. */
  band: string;
  /** Footer background colour (carries white text at 4.5 to 1 or higher). */
  footer: string;
};

export type StoreTemplateDefinition = {
  id: StoreTemplateId;
  label: string;
  /** Plain summary of which businesses this template is built for. */
  applicableBusinesses: string;
  /** Short design summary for onboarding and settings selectors. */
  description: string;
  /** "sans" uses Plus Jakarta Sans; "serif" uses Fraunces. */
  headingFont: TemplateHeadingFont;
  palette: StoreTemplatePalette;
};

/** All six website templates in recommended presentation order. */
export const storeTemplateDefinitions: Record<
  StoreTemplateId,
  StoreTemplateDefinition
> = {
  tech: {
    id: "tech",
    label: "Tech",
    applicableBusinesses:
      "Electronics, phones, computers, gadgets and accessories",
    description:
      "Set out like an electronics shop: a search box on every page, a wide photo banner, category photos and a navy panel of deals, white with deep navy and cobalt.",
    headingFont: "sans",
    palette: {
      primary: "#0F223C",
      action: "#0B50E6",
      accent: "#0B50E6",
      highlight: "#0B50E6",
      page: "#FFFFFF",
      band: "#F2F3F7",
      footer: "#0F223C",
    },
  },
  boutique: {
    id: "boutique",
    label: "Boutique",
    applicableBusinesses:
      "Clothing, sneakers, footwear, bags and fashion accessories",
    description:
      "Laid out like a fashion lookbook: large serif headings, tall photos in uneven sizes, warm ivory with charcoal and burgundy.",
    headingFont: "serif",
    palette: {
      primary: "#202020",
      action: "#783143",
      accent: "#783143",
      highlight: "#783143",
      page: "#FAF8F5",
      band: "#E5DFD8",
      footer: "#202020",
    },
  },
  fresh: {
    id: "fresh",
    label: "Fresh",
    applicableBusinesses:
      "Groceries, fruits, vegetables, supermarkets and food provisions",
    description:
      "Fast product discovery, prominent search, compact category tiles and fresh green with warm orange highlights.",
    headingFont: "sans",
    palette: {
      primary: "#17643B",
      action: "#17643B",
      accent: "#B45309",
      highlight: "#E68132",
      page: "#FFFFFF",
      band: "#EDF6E9",
      footer: "#17643B",
    },
  },
  beauty: {
    id: "beauty",
    label: "Beauty",
    applicableBusinesses:
      "Cosmetics, skincare, haircare and beauty products",
    description:
      "Soft cream surfaces, deep plum and dusty rose tones, offers on plum, routines by concern and orders on WhatsApp.",
    headingFont: "serif",
    palette: {
      primary: "#5B2C3E",
      action: "#5B2C3E",
      accent: "#5B2C3E",
      highlight: "#D8A6A1",
      page: "#FDF9F6",
      band: "#F7ECE9",
      footer: "#5B2C3E",
    },
  },
  fragrance: {
    id: "fragrance",
    label: "Fragrance & Perfume",
    applicableBusinesses: "Perfumes, perfume oils, body mists and gift sets",
    description:
      "Laid out like a perfume counter: a wide dark photo, bottles in rows of six, shopping by scent, warm ivory with espresso and bronze.",
    headingFont: "serif",
    palette: {
      primary: "#211C19",
      action: "#785237",
      accent: "#795537",
      highlight: "#CFA274",
      page: "#F7F3EA",
      band: "#EEE5D8",
      footer: "#211C19",
    },
  },
  artisan: {
    id: "artisan",
    label: "Artisan",
    applicableBusinesses: "Arts, crafts, handmade goods and homeware",
    description:
      "Warm cream bands, serif storytelling and earthy craft tones for makers and workshops.",
    headingFont: "serif",
    palette: {
      primary: "#1E4D3D",
      action: "#1E4D3D",
      accent: "#A64B25",
      highlight: "#A64B25",
      page: "#FAF6EC",
      band: "#F3EDE1",
      footer: "#1E4D3D",
    },
  },
};

/** Ordered list of all templates for selection grids in onboarding and settings. */
export const storeTemplateList: StoreTemplateDefinition[] = [
  storeTemplateDefinitions.tech,
  storeTemplateDefinitions.boutique,
  storeTemplateDefinitions.fresh,
  storeTemplateDefinitions.beauty,
  storeTemplateDefinitions.fragrance,
  storeTemplateDefinitions.artisan,
];

/** Looks up the full definition of a template by its ID. */
export function templateDefinitionFor(
  templateId: StoreTemplateId,
): StoreTemplateDefinition {
  return storeTemplateDefinitions[templateId];
}

/** Recommends the best-fitting website template when a vendor chooses
    their business category during onboarding or when a store has not yet
    picked a template explicitly. */
export function recommendedTemplateForCategory(category: string): StoreTemplateId {
  const normalized = category.trim().toLowerCase();

  if (
    normalized.includes("electronic") ||
    normalized.includes("phone") ||
    normalized.includes("computer") ||
    normalized.includes("gadget") ||
    normalized.includes("tech") ||
    normalized.includes("appliance")
  ) {
    return "tech";
  }

  if (
    normalized.includes("fashion") ||
    normalized.includes("clothing") ||
    normalized.includes("sneaker") ||
    normalized.includes("footwear") ||
    normalized.includes("shoe") ||
    normalized.includes("bag") ||
    normalized.includes("jewel")
  ) {
    return "boutique";
  }

  if (
    normalized.includes("grocer") ||
    normalized.includes("food") ||
    normalized.includes("drink") ||
    normalized.includes("fruit") ||
    normalized.includes("vegetable") ||
    normalized.includes("supermarket") ||
    normalized.includes("provision")
  ) {
    return "fresh";
  }

  // Before "beauty", so "Beauty & Fragrance" suits its perfumes.
  if (normalized.includes("fragrance") || normalized.includes("perfume")) {
    return "fragrance";
  }

  if (
    normalized.includes("beauty") ||
    normalized.includes("cosmetic") ||
    normalized.includes("skincare") ||
    normalized.includes("hair") ||
    normalized.includes("wellness") ||
    normalized.includes("health")
  ) {
    return "beauty";
  }

  if (
    normalized.includes("art") ||
    normalized.includes("craft") ||
    normalized.includes("handmade") ||
    normalized.includes("home")
  ) {
    return "artisan";
  }

  // Fallback for general or custom categories ("Other").
  return "boutique";
}
