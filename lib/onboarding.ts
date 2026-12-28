import { checkSells } from "@/lib/product-kinds";
import { templateHeroStyle } from "@/lib/store-heroes";
import { recommendedTemplateForCategory } from "@/lib/store-templates";
import type { StoreCategoryChoice, StoreHeroStyle, StoreTemplateId } from "@/lib/types";

// Everything the vendor onboarding (Phase 6) knows apart from how it looks:
// the steps, the choices in the lists, the starting values and the checks.
// The onboarding state (6.19) and the fields use these, so each fact lives
// here once.

// ── Steps (OS1) ──────────────────────────────────────────────

export type OnboardingStepId = "business" | "products" | "design" | "contact" | "review";

export type OnboardingStep = {
  id: OnboardingStepId;
  /** The short name in the step progress (6.3), e.g. "Business". */
  label: string;
  /** The heading at the top of the step. */
  title: string;
  /** The line under the heading. */
  description: string;
};

/** The five steps, in order. The completion panel (6.17) comes after them. */
export const onboardingSteps: OnboardingStep[] = [
  {
    id: "business",
    label: "Business",
    title: "Tell us about your business",
    description: "This is how customers will find and recognise your store.",
  },
  {
    id: "products",
    label: "Products",
    title: "What do you sell?",
    description: "Choose everything you sell. You can sell all of it in one store.",
  },
  {
    id: "design",
    label: "Design",
    title: "Choose how your website looks",
    description: "We've picked a design to match what you sell. Keep it, or try another.",
  },
  {
    id: "contact",
    label: "Contact",
    title: "How can customers reach you?",
    description: "Orders come to you on WhatsApp, so add the number your business uses.",
  },
  {
    id: "review",
    label: "Review",
    title: "Check your details",
    description: "Make sure everything looks right before you create your store.",
  },
];

/** The step at a position, counted from 0. The onboarding state keeps the
    position between the first and last step, so a missing step is a bug. */
export function stepAt(index: number): OnboardingStep {
  const step = onboardingSteps[index];
  if (step === undefined) {
    throw new Error(`There is no onboarding step at position ${index}.`);
  }
  return step;
}

// ── Values (OS2) ─────────────────────────────────────────────

/** A picture chosen on this device. previewUrl shows it before upload. */
export type UploadedImage = {
  fileName: string;
  previewUrl: string;
};

/** What the vendor fills in. Kept only while the page is open (OS3). */
export type OnboardingValues = {
  businessName: string;
  storeSlug: string;
  /** The main thing the store sells (lib/product-kinds.ts). It names the
      store on the marketplace and picks the template. */
  category: string;
  /** Everything it sells, the main one included. */
  sells: string[];
  /** The store categories to start with. */
  storeCategories: StoreCategoryChoice[];
  /** Picked from `category`, or chosen by the vendor. */
  templateId: StoreTemplateId;
  /** How the homepage opens. Picked from the template, or chosen. */
  heroStyle: StoreHeroStyle;
  description: string;
  dialCode: string;
  whatsappNumber: string;
  region: string;
  city: string;
  logo: UploadedImage | null;
  cover: UploadedImage | null;
};

/** The values that are typed or chosen as text. */
export type OnboardingTextField = Exclude<
  keyof OnboardingValues,
  "logo" | "cover" | "templateId" | "heroStyle" | "category" | "sells" | "storeCategories"
>;

/** The values that are pictures. */
export type OnboardingImageField = "logo" | "cover";

/** One message per box, under the box's name. undefined: nothing wrong. */
export type OnboardingErrors = Partial<Record<OnboardingTextField | "sells", string>>;

// ── Lists ────────────────────────────────────────────────────

/** Ghana's 16 regions (6.10, RG1), in alphabetical order. */
export const ghanaRegions = [
  "Ahafo",
  "Ashanti",
  "Bono",
  "Bono East",
  "Central",
  "Eastern",
  "Greater Accra",
  "North East",
  "Northern",
  "Oti",
  "Savannah",
  "Upper East",
  "Upper West",
  "Volta",
  "Western",
  "Western North",
];

export type CountryDialCode = {
  /** Two letters shown in the compact control, e.g. "GH". */
  shortName: string;
  /** The full name, read by screen readers, e.g. "Ghana". */
  country: string;
  /** e.g. "+233". */
  dialCode: string;
};

/** Ghana's code, the default (6.8, DC1). */
export const ghanaDialCode = "+233";

/** The country codes (6.8, DC2): Ghana first, then its neighbours and the
    countries many Ghanaian businesses sell to. */
export const countryDialCodes: CountryDialCode[] = [
  { shortName: "GH", country: "Ghana", dialCode: ghanaDialCode },
  { shortName: "NG", country: "Nigeria", dialCode: "+234" },
  { shortName: "CI", country: "Côte d'Ivoire", dialCode: "+225" },
  { shortName: "TG", country: "Togo", dialCode: "+228" },
  { shortName: "BF", country: "Burkina Faso", dialCode: "+226" },
  { shortName: "GB", country: "United Kingdom", dialCode: "+44" },
  { shortName: "US", country: "United States", dialCode: "+1" },
];

// ── Starting values ──────────────────────────────────────────

export const initialOnboardingValues: OnboardingValues = {
  businessName: "",
  storeSlug: "",
  category: "",
  sells: [],
  storeCategories: [],
  templateId: recommendedTemplateForCategory(""),
  heroStyle: templateHeroStyle(recommendedTemplateForCategory(""), "general"),
  description: "",
  dialCode: ghanaDialCode,
  whatsappNumber: "",
  region: "",
  city: "",
  logo: null,
  cover: null,
};

// ── Store link (6.7) ─────────────────────────────────────────

/** The web address store links are built on. The same placeholder as the
    homepage's example store (lib/sample-store.ts) until it's confirmed (R9). */
export const storeLinkDomain = "dwadie.co";

export const storeSlugMinLength = 3;
export const storeSlugMaxLength = 40;

/** Links a store can never have (SL4), because a page of Dwadie's own is
    or may later be at that address, and would hide the store. Add every new
    top-level page (a folder in app/) here. */
const siteSlugs = [
  // Pages that exist now.
  "about",
  "admin",
  "cart",
  "checkout",
  "contact",
  "cookies",
  "dashboard",
  "dev",
  "favorites",
  "forgot-password",
  "help",
  "marketplace",
  "onboarding",
  "order",
  "preview-image",
  "privacy",
  "reset-password",
  "sign-in",
  "sign-up",
  "start-selling",
  "terms",
  "verify-email",
  // Pages of every dashboard. A store with one of these names would lose its
  // own dashboard's address, e.g. /dashboard/welcome (18.5).
  "analytics",
  "products",
  "settings",
  "subscription",
  "website",
  "welcome",
  // Kept free for later, or used by files the site serves.
  "account",
  "api",
  "blog",
  "businesses",
  "categories",
  "explore",
  "images",
  "placeholders",
  "pricing",
  "search",
  "store",
  "stores",
  "support",
  "www",
];

/** The sample stores' links. The backend replaces this with a real check
    that no other store has the link. */
const takenSlugs = [
  "abenasnaturals",
  "amasfashion",
  "amaskitchen",
  "bolgaweavers",
  "goldcoastchocolate",
  "hoodhub",
  "kofissnacks",
  "kojosgadgets",
  "naaksbeads",
  "scentatelier",
];

/** The full store link as shown, e.g. "dwadie.co/amas-kitchen". */
export function storeLink(slug: string): string {
  return `${storeLinkDomain}/${slug}`;
}

/** A store link made from the business name (SL2):
    "Ama's Kitchen & Bar" becomes "amas-kitchen-and-bar". */
export function makeSlug(businessName: string): string {
  const slug = businessName
    .toLowerCase()
    // Letters with accents become plain letters: "é" becomes "e".
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/&/g, " and ")
    // Apostrophes join the letters around them: "ama's" becomes "amas".
    .replace(/['’]/g, "")
    // Anything else that isn't a letter or number becomes one hyphen.
    .replace(/[^a-z0-9]+/g, "-");

  return trimHyphens(slug.slice(0, storeSlugMaxLength));
}

/** Tidies what the vendor types in the store link box (SL3): lower case,
    spaces become hyphens, other characters are dropped. A hyphen at the end
    stays while typing, so "amas-" can become "amas-kitchen". */
export function tidySlugTyping(text: string): string {
  return text
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-{2,}/g, "-")
    .slice(0, storeSlugMaxLength);
}

function trimHyphens(text: string): string {
  return text.replace(/^-+|-+$/g, "");
}

// ── WhatsApp number (6.9) ────────────────────────────────────

// Spaces, hyphens and brackets are allowed while typing and ignored here.
function removeSpacing(number: string): string {
  return number.replace(/[\s()-]/g, "");
}

// A Ghana number without its leading 0: "024 123 4567" becomes "241234567".
function ghanaLocalDigits(number: string): string {
  const digits = removeSpacing(number);
  if (digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits;
}

/** The number as shown on the review (6.16), e.g. "+233 24 123 4567". */
export function formatWhatsAppNumber(dialCode: string, number: string): string {
  if (dialCode === ghanaDialCode) {
    const local = ghanaLocalDigits(number);
    return `${dialCode} ${local.slice(0, 2)} ${local.slice(2, 5)} ${local.slice(5)}`;
  }
  return `${dialCode} ${removeSpacing(number)}`;
}

// ── Pictures (6.12, 6.13) ────────────────────────────────────

/** The picture types the upload boxes take (IU3). */
export const acceptedImageTypes = ["image/png", "image/jpeg", "image/webp"];

/** Checks a chosen picture. Returns the message to show, or undefined. */
export function checkImageFile(file: File, maxMegabytes: number): string | undefined {
  if (!acceptedImageTypes.includes(file.type)) {
    return "Choose a PNG, JPG or WebP image.";
  }
  if (file.size > maxMegabytes * 1024 * 1024) {
    return `Choose an image smaller than ${maxMegabytes} MB.`;
  }
  return undefined;
}

// ── Checks (OS4) ─────────────────────────────────────────────
// Each returns the message to show under its box, or undefined when it's
// fine. Written to say what to do, not what went wrong.

export function checkBusinessName(name: string): string | undefined {
  const trimmed = name.trim();
  if (trimmed === "") {
    return "Enter your business name.";
  }
  if (trimmed.length < 2) {
    return "Use at least 2 characters.";
  }
  return undefined;
}

export function checkStoreSlug(slug: string): string | undefined {
  if (slug === "") {
    return "Choose a store link.";
  }
  if (slug.length < storeSlugMinLength) {
    return `Use at least ${storeSlugMinLength} characters.`;
  }
  if (slug.startsWith("-") || slug.endsWith("-")) {
    return "Start and end the link with a letter or number.";
  }
  if (siteSlugs.includes(slug)) {
    return "That link can't be used for a store. Try another.";
  }
  if (takenSlugs.includes(slug)) {
    return "That link is already in use. Try another.";
  }
  return undefined;
}

export function checkWhatsAppNumber(dialCode: string, number: string): string | undefined {
  const digits = removeSpacing(number);
  if (digits === "") {
    return "Enter your WhatsApp number.";
  }
  if (!/^\d+$/.test(digits)) {
    return "Use numbers only.";
  }
  if (dialCode === ghanaDialCode) {
    if (ghanaLocalDigits(number).length !== 9) {
      return "Enter a Ghana number, like 24 123 4567.";
    }
    return undefined;
  }
  if (digits.length < 6 || digits.length > 12) {
    return "Enter a number of 6 to 12 digits.";
  }
  return undefined;
}

export function checkRegion(region: string): string | undefined {
  if (region === "") {
    return "Choose your region.";
  }
  return undefined;
}

export function checkCity(city: string): string | undefined {
  if (city.trim() === "") {
    return "Enter your city or town.";
  }
  return undefined;
}

/** The checks for one step, in the order its boxes appear (OS4), so the
    first box with a message can take the focus. The description, logo and
    cover are optional, so they have no check. */
export function checkStep(stepId: OnboardingStepId, values: OnboardingValues): OnboardingErrors {
  if (stepId === "business") {
    return {
      businessName: checkBusinessName(values.businessName),
      storeSlug: checkStoreSlug(values.storeSlug),
    };
  }
  if (stepId === "products") {
    return { sells: checkSells(values.sells) };
  }
  if (stepId === "contact") {
    return {
      whatsappNumber: checkWhatsAppNumber(values.dialCode, values.whatsappNumber),
      region: checkRegion(values.region),
      city: checkCity(values.city),
    };
  }
  // Design and review have nothing that must be filled in.
  return {};
}
