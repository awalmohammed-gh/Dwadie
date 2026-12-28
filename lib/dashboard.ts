// What every vendor's dashboard (Phase 7) has in common: its pages and their
// addresses, the periods and colours of its charts, its quick actions and its
// storefront checklist. Plain values and functions, no React.
//
// Each shop has its own dashboard at /dashboard/<its link> (18.5), and
// everything about one shop comes from lib/vendor-dashboards.ts. This file is
// loaded in the browser, so it names no shop's data.

import type { SampleShop, StorePictures } from "@/lib/types";

// ── Pages ────────────────────────────────────────────────────

/** One key per dashboard page. The sidebar highlights the current one. */
export type DashboardPageKey =
  | "overview"
  | "products"
  | "categories"
  | "storefront"
  | "analytics"
  | "subscription"
  | "settings";

type DashboardPage = {
  key: DashboardPageKey;
  /** What follows the shop's own dashboard address, e.g. "/products". */
  path: string;
};

type DashboardPageGroup = {
  /** Small grey heading above the group. Leave out for no heading. */
  label?: string;
  pages: DashboardPage[];
};

// Each page's name, in the sidebar and in the header.
export const dashboardPageLabels: Record<DashboardPageKey, string> = {
  overview: "Overview",
  products: "Products",
  categories: "Categories",
  storefront: "Storefront",
  analytics: "Analytics",
  subscription: "Subscription",
  settings: "Settings",
};

// The sidebar's pages, in the design's order (SN1): one group with no
// heading.
export const dashboardPageGroups: DashboardPageGroup[] = [
  {
    pages: [
      { key: "overview", path: "" },
      { key: "products", path: "/products" },
      { key: "categories", path: "/categories" },
      { key: "storefront", path: "/website" },
      { key: "analytics", path: "/analytics" },
      { key: "subscription", path: "/subscription" },
      { key: "settings", path: "/settings" },
    ],
  },
];

/** A shop's own dashboard address, e.g. "/dashboard/amasfashion" (18.5). */
export function dashboardPathOf(storeSlug: string): string {
  return `/dashboard/${storeSlug}`;
}

/** The same page of another shop's dashboard, e.g. "/dashboard/hoodhub/products".
    A single product belongs to one shop, so its page leads to the other shop's
    product list. */
export function samePageOfShop(pathname: string, storeSlug: string): string {
  const [, , , ...pageParts] = pathname.split("/");
  const [section, itemId] = pageParts;
  if (section === "products" && itemId !== undefined && itemId !== "new") {
    return `${dashboardPathOf(storeSlug)}/products`;
  }
  return [dashboardPathOf(storeSlug), ...pageParts].join("/");
}

// ── The business ─────────────────────────────────────────────

/** What the dashboard's sidebar and header show about a business. */
export type DashboardBusiness = {
  name: string;
  category: string;
  storeSlug: string;
  /** Leave out to show the business's initials. */
  logoSrc?: string;
  /** The page "View storefront" opens. */
  storeUrl: string;
  ownerName: string;
  /** How many notifications haven't been read yet. */
  unreadNotifications: number;
  /** What happened lately, newest first. Empty for a new store (17.37). */
  activity: Activity[];
  /** What the sidebar's links start with, e.g. "/dashboard/amasfashion". */
  dashboardPath: string;
  /** The dashboard's first page, when it isn't at dashboardPath. */
  homeHref?: string;
  /** The shops in the shop menu (18.5). Leave out for no menu. */
  sampleShops?: SampleShop[];
};

// ── Numbers ──────────────────────────────────────────────────

// Whole numbers with thousands commas: 5810 → "5,810".
// One fixed locale, so the server and the browser always print the same.
const countFormat = new Intl.NumberFormat("en-GB");

export function formatCount(value: number): string {
  return countFormat.format(value);
}

// ── Chart (CH1 to CH4) ───────────────────────────────────────

export type DateRangeKey = "7d" | "30d" | "90d";

export const dateRangeOptions: { key: DateRangeKey; label: string }[] = [
  { key: "7d", label: "Last 7 days" },
  { key: "30d", label: "Last 30 days" },
  { key: "90d", label: "Last 90 days" },
];

/** The two bars of each pair on the chart. */
export type PerformanceSeriesKey = "productViews" | "storeViews";

// The bars' colours (CH3): the brand green for product views and an olive
// green for store visits. Product views comes first, so it is drawn first
// and listed first in the legend.
export const performanceSeries: {
  key: PerformanceSeriesKey;
  label: string;
  colour: string;
}[] = [
  { key: "productViews", label: "Product views", colour: "#113f36" },
  { key: "storeViews", label: "Store visits", colour: "#7b8f36" },
];

// ── Quick actions (QA1) ──────────────────────────────────────

export type QuickActionKey =
  | "addProduct"
  | "addCategory"
  | "editStorefront"
  | "shareStore";

type QuickAction = {
  key: QuickActionKey;
  label: string;
  /** What follows the shop's dashboard address. Left out for "Share store
      link", which copies the store's link instead of opening a page. */
  path?: string;
};

export const quickActions: QuickAction[] = [
  { key: "addProduct", label: "Add product", path: "/products/new" },
  { key: "addCategory", label: "Create category", path: "/categories" },
  { key: "editStorefront", label: "Customize storefront", path: "/website" },
  { key: "shareStore", label: "Share store link" },
];

// ── Storefront checklist ─────────────────────────────────────

/** One step in the "Complete your storefront" card. */
export type ChecklistItem = {
  id: string;
  label: string;
  /** Optional small grey line under the label, e.g. "5 products live". */
  note?: string;
  /** Done steps get a filled green tick; open ones an empty circle. */
  completed: boolean;
  /** The small link on the right of the row, and what follows the shop's
      dashboard address in it. */
  actionLabel: string;
  actionPath: string;
  /** Hidden words read after actionLabel, so a screen reader hears what the
      link is about, e.g. "Update" + "store logo" → "Update store logo".
      Leave out when actionLabel already says it, e.g. "Add product". */
  actionContext?: string;
};

/** A picture step: ticked once the store has the picture (17.18). */
function pictureStep(id: string, picture: string, src: string | undefined): ChecklistItem {
  const completed = src !== undefined;
  return {
    id,
    label: `Add a ${picture}`,
    completed,
    actionLabel: completed ? "Change" : "Add",
    actionPath: "/settings/branding",
    actionContext: picture,
  };
}

/** The four steps, in the order the card lists them. */
export function storefrontChecklist(
  pictures: StorePictures,
  liveProducts: number,
): ChecklistItem[] {
  const productWord = liveProducts === 1 ? "product" : "products";
  return [
    pictureStep("logo", "store logo", pictures.logo),
    pictureStep("cover", "cover image", pictures.cover),
    {
      id: "whatsapp",
      label: "Add WhatsApp contact",
      completed: true,
      actionLabel: "Edit",
      actionPath: "/settings",
      actionContext: "WhatsApp contact",
    },
    {
      id: "publish",
      label: "Publish products",
      note: `${liveProducts} ${productWord} live`,
      completed: liveProducts > 0,
      actionLabel: "Add product",
      actionPath: "/products/new",
    },
  ];
}

// ── Recent activity (RA1) ────────────────────────────────────

// What happened. Each kind has its own icon in ActivityItem.
export type ActivityKind = "edit" | "add" | "category" | "views" | "whatsapp" | "product";

export type Activity = {
  id: string;
  kind: ActivityKind;
  description: string;
  /** ISO time for the <time> element. */
  time: string;
  /** How long ago, as shown. Fixed text while the data is a sample (DA3). */
  timeLabel: string;
};
