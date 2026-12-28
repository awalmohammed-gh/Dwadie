// Saving the store websites vendors have edited in their browser (17.10),
// so an edit made in the dashboard shows on the store's pages and is still
// there after a reload.
//
// TEMPORARY: there is no backend yet, so an edit is seen only in the
// browser it was made in. Once there is one, the store pages will be built
// with the saved website and this file, lib/website-store.ts and
// useStoreWebsite can go.
//
// Only the browser has localStorage, so these functions are called from
// the website store in the browser, never while a page is built on the
// server.
//
// What is read back is checked first: a website with a part missing or of
// the wrong kind is left out, and the store shows its built website.

import type { StoreWebsite } from "@/lib/types";

/** Edited websites, by the store's address part. */
export type WebsitesByStore = Record<string, StoreWebsite>;

/** No edited websites. One shared value, so React sees "nothing changed". */
export const noWebsites: WebsitesByStore = {};

/** The storage key. Also used to notice another tab changing a website. */
export const websiteStorageKey = "dwadie-websites";

/** The saved shape's version. Raise it if the shape ever changes, so old
    saved websites are ignored instead of read wrongly. */
const savedShapeVersion = 1;

// ── Checking what was saved ──────────────────────────────────
// lib/new-store.ts uses these checks too.

type PlainObject = Record<string, unknown>;

/** A check: whether a value has the right kind and parts. */
type Check = (value: unknown) => boolean;

export function isObject(value: unknown): value is PlainObject {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export const isText: Check = (value) => typeof value === "string";
export const isYesOrNo: Check = (value) => typeof value === "boolean";
const isNumber: Check = (value) => typeof value === "number" && Number.isFinite(value);

/** One of these exact words. */
export function isOneOf(words: string[]): Check {
  return (value) => typeof value === "string" && words.includes(value);
}

/** Missing, or passing the check. */
export function optional(check: Check): Check {
  return (value) => value === undefined || check(value);
}

/** A list whose every item passes the check. */
export function listOf(check: Check): Check {
  return (value) => Array.isArray(value) && value.every(check);
}

/** An object whose named parts each pass their check. */
export function withParts(parts: Record<string, Check>): Check {
  return (value) =>
    isObject(value) && Object.entries(parts).every(([name, check]) => check(value[name]));
}

/** A picture on this site or one kept inside the saved website itself.
    Any other address would stop the page: Next.js only shows pictures from
    sites it was told about. */
export const isPictureAddress: Check = (value) =>
  typeof value === "string" && (/^\/[^/]/.test(value) || value.startsWith("data:image/"));

const isImage = withParts({ src: isPictureAddress, alt: isText });

/** A page a button opens. Category and product pages also need their slug. */
const isDestination: Check = (value) => {
  if (!isObject(value)) {
    return false;
  }
  if (value.page === "collection") {
    return isText(value.categorySlug);
  }
  if (value.page === "product") {
    return isText(value.productSlug);
  }
  if (value.page === "shop") {
    return optional(isText)(value.scent);
  }
  return isOneOf(["about", "contact", "faq"])(value.page);
};

const isAction = withParts({ label: isText, to: isDestination });

const isPromotion = withParts({
  eyebrow: optional(isText),
  heading: isText,
  text: optional(isText),
  action: isAction,
  image: optional(isImage),
});

const isWebsite = withParts({
  storeSlug: isText,
  templateId: isOneOf(["tech", "boutique", "fresh", "beauty", "fragrance", "artisan"]),
  businessType: isOneOf([
    "fashion",
    "food",
    "electronics",
    "beauty",
    "groceries",
    "furniture",
    "appliances",
    "arts-crafts",
    "general",
  ]),
  heroStyle: optional(isOneOf(["photo", "split", "banners", "products"])),
  brandColours: optional(withParts({ primary: optional(isText), accent: optional(isText) })),
  pictures: optional(
    withParts({ logo: optional(isPictureAddress), cover: optional(isPictureAddress) }),
  ),
  sectionVisibility: optional(
    withParts({
      announcement: optional(isYesOrNo),
      highlights: optional(isYesOrNo),
      categories: optional(isYesOrNo),
      deals: optional(isYesOrNo),
      newArrivals: optional(isYesOrNo),
      featuredProducts: optional(isYesOrNo),
      promotionalCollections: optional(isYesOrNo),
      kinds: optional(isYesOrNo),
      closeUp: optional(isYesOrNo),
      materials: optional(isYesOrNo),
      promotion: optional(isYesOrNo),
      secondPromotion: optional(isYesOrNo),
      story: optional(isYesOrNo),
      whatsappHelp: optional(isYesOrNo),
    }),
  ),
  sectionHeadings: optional(
    withParts({
      categories: optional(isText),
      deals: optional(isText),
      newArrivals: optional(isText),
      featuredProducts: optional(isText),
      closeUp: optional(isText),
      materials: optional(isText),
      groups: optional(isText),
    }),
  ),
  tagline: isText,
  announcement: optional(isText),
  hero: withParts({
    eyebrow: optional(isText),
    heading: isText,
    text: isText,
    image: optional(isImage),
    overlayOpacity: optional(isNumber),
    action: isAction,
    secondaryAction: optional(isAction),
  }),
  heroTiles: optional(listOf(isPromotion)),
  promotion: optional(isPromotion),
  secondPromotion: optional(isPromotion),
  highlights: listOf(
    withParts({
      icon: isOneOf([
        "delivery",
        "pickup",
        "handmade",
        "whatsapp",
        "quality",
        "selection",
        "support",
        "sizing",
      ]),
      title: isText,
      description: optional(isText),
    }),
  ),
  featuredCategorySlugs: listOf(isText),
  featuredProductSlugs: listOf(isText),
  newArrivalSlugs: optional(listOf(isText)),
  promotionalCollections: optional(
    listOf(withParts({ id: isText, title: isText, productSlugs: listOf(isText) })),
  ),
  story: withParts({
    heading: isText,
    paragraphs: listOf(isText),
    image: optional(isImage),
    foundedYear: optional(isNumber),
    values: listOf(withParts({ title: isText, text: isText })),
  }),
  contact: withParts({
    email: optional(isText),
    address: isText,
    areaServed: isText,
    openingHours: listOf(withParts({ days: isText, hours: isText })),
    responseTime: isText,
  }),
  faqs: listOf(withParts({ question: isText, answer: isText })),
  policies: listOf(
    withParts({
      key: isOneOf(["delivery", "returns", "payment", "privacy"]),
      title: isText,
      summary: isText,
      sections: listOf(withParts({ heading: isText, paragraphs: listOf(isText) })),
      updatedOn: (value) => typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value),
    }),
  ),
});

// ── Reading and saving ───────────────────────────────────────

/** The saved websites, or none when nothing usable is saved. Never throws:
    storage can be switched off, and the text can be broken. */
export function readSavedWebsites(): WebsitesByStore {
  let saved: unknown;
  try {
    saved = JSON.parse(window.localStorage.getItem(websiteStorageKey) ?? "null");
  } catch {
    return noWebsites;
  }
  if (!isObject(saved) || saved.version !== savedShapeVersion || !isObject(saved.websites)) {
    return noWebsites;
  }

  const websites: WebsitesByStore = {};
  for (const [storeSlug, website] of Object.entries(saved.websites)) {
    if (isWebsite(website)) {
      websites[storeSlug] = website as StoreWebsite;
    }
  }
  return websites;
}

/** Saves the websites. False when the browser refused, because its storage
    is full (pictures take the most room) or switched off. */
export function saveWebsites(websites: WebsitesByStore): boolean {
  try {
    window.localStorage.setItem(
      websiteStorageKey,
      JSON.stringify({ version: savedShapeVersion, websites }),
    );
    return true;
  } catch {
    return false;
  }
}
