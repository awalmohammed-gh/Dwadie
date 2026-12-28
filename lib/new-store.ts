import { sampleStore } from "@/lib/sample-store";
import { storeTemplateList } from "@/lib/store-templates";
import {
  isObject,
  isOneOf,
  isPictureAddress,
  isText,
  isYesOrNo,
  listOf,
  optional,
  withParts,
} from "@/lib/website-storage";
import type { StorefrontStore, StoreTemplateId } from "@/lib/types";

// The store a vendor has just set up (17.37), before its first product: what
// its website shows then, and the vendor's to-do list.
//
// TEMPORARY: there is no backend yet, so the new store is kept in the browser
// it was set up in, and shows at two addresses of its own instead of at its
// store link and on the dashboard. Once there is one, both read the vendor's
// real store, and only the to-do list below stays.

export type NewStore = {
  store: StorefrontStore;
  templateId: StoreTemplateId;
  /** What the store will sell: its categories, or else its kinds. */
  willSell: string[];
  /** Whether the vendor has copied the store link. */
  linkShared: boolean;
};

// ── Addresses ────────────────────────────────────────────────

/** The new store's empty website. */
export const newStoreWebsiteHref = "/onboarding/website";

// TEMPORARY until the backend keeps stores: the dashboard's other pages are
// the example shop's.
const dashboardPath = sampleStore.dashboardPath;

/** The vendor's first look at the dashboard. */
export const newStoreDashboardHref = "/dashboard/welcome";

// ── To-do list ───────────────────────────────────────────────

/** What the to-do list needs to know about a store. */
export type StoreProgress = {
  productCount: number;
  logoSrc?: string;
  coverSrc?: string;
  hasStory: boolean;
  hasDeliveryDetails: boolean;
  linkShared: boolean;
};

export type StoreTask = {
  id: "product" | "logo" | "cover" | "story" | "delivery" | "share";
  label: string;
  /** Why it is worth doing, in one line. */
  reason: string;
  done: boolean;
  actionLabel: string;
  /** The page where it is done. The store link is copied instead. */
  href?: string;
};

/** What a vendor does to get a new store ready, the most useful first. */
export function storeTasks(progress: StoreProgress): StoreTask[] {
  return [
    {
      id: "product",
      label: "Add your first product",
      reason: "Your shop opens to customers as soon as it is published.",
      done: progress.productCount > 0,
      actionLabel: "Add a product",
      href: `${dashboardPath}/products/new`,
    },
    {
      id: "logo",
      label: "Add your logo",
      reason: "It shows beside your name on your website and on Dwadie.",
      done: progress.logoSrc !== undefined,
      actionLabel: "Add logo",
      href: `${dashboardPath}/settings/branding`,
    },
    {
      id: "cover",
      label: "Add your main photo",
      reason: "One wide photo of your shop or your work, for the top of your website.",
      done: progress.coverSrc !== undefined,
      actionLabel: "Add photo",
      href: `${dashboardPath}/settings/branding`,
    },
    {
      id: "story",
      label: "Tell your story",
      reason: "Say who you are and how your business started.",
      done: progress.hasStory,
      actionLabel: "Write story",
      href: `${dashboardPath}/website/story`,
    },
    {
      id: "delivery",
      label: "Add delivery and payment details",
      reason: "Say where you deliver, what it costs and how customers pay.",
      done: progress.hasDeliveryDetails,
      actionLabel: "Add details",
      href: `${dashboardPath}/website/policies`,
    },
    {
      id: "share",
      label: "Share your store link",
      reason: "Send it to your customers and add it to your social pages.",
      done: progress.linkShared,
      actionLabel: "Copy link",
    },
  ];
}

/** The to-do list of a store that was only just set up. */
export function newStoreTasks({ store, linkShared }: NewStore): StoreTask[] {
  return storeTasks({
    productCount: 0,
    logoSrc: store.logoSrc,
    coverSrc: store.coverSrc,
    hasStory: false,
    hasDeliveryDetails: false,
    linkShared,
  });
}

// ── Keeping it in this browser ───────────────────────────────

/** The storage key. Also used to notice another tab changing the store. */
export const newStoreStorageKey = "dwadie-new-store";

/** The saved shape's version. Raise it if the shape ever changes. */
const savedShapeVersion = 1;

const isNewStore = withParts({
  store: withParts({
    slug: isText,
    name: isText,
    logoSrc: optional(isPictureAddress),
    coverSrc: optional(isPictureAddress),
    category: isText,
    location: isText,
    description: isText,
    verified: isYesOrNo,
    whatsAppNumber: isText,
    // Setup doesn't ask for social links.
    socialLinks: (value) => Array.isArray(value) && value.length === 0,
  }),
  templateId: isOneOf(storeTemplateList.map(({ id }) => id)),
  willSell: listOf(isText),
  linkShared: isYesOrNo,
});

/** The new store kept in this browser, or null when there is none. Never
    throws: storage can be switched off, and the text can be broken. */
export function readSavedNewStore(): NewStore | null {
  let saved: unknown;
  try {
    saved = JSON.parse(window.localStorage.getItem(newStoreStorageKey) ?? "null");
  } catch {
    return null;
  }
  if (!isObject(saved) || saved.version !== savedShapeVersion || !isNewStore(saved.newStore)) {
    return null;
  }
  return saved.newStore as NewStore;
}

/** False when the browser refused, because its storage is full (pictures
    take the most room) or switched off. */
export function saveNewStore(newStore: NewStore): boolean {
  try {
    window.localStorage.setItem(
      newStoreStorageKey,
      JSON.stringify({ version: savedShapeVersion, newStore }),
    );
    return true;
  } catch {
    return false;
  }
}
