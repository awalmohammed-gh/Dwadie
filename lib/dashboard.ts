// Everything the vendor dashboard (Phase 7) shows: its pages, the business,
// the figures, the chart, the top products, the quick actions, the
// subscription, the storefront checklist and the recent activity.
// Each fact lives here once, so the sidebar, the header and the overview
// always agree.
//
// SAMPLE DATA (DA1): every figure, date and activity below is invented, to
// show the dashboard's direction. The real numbers will come from the backend.

import { planWithId } from "@/lib/pricing";
import { sampleProducts, sampleStore, sampleStoreSlug } from "@/lib/sample-store";
import type { StorePictures } from "@/lib/types";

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
  label: string;
  href: string;
};

type DashboardPageGroup = {
  /** Small grey heading above the group. Leave out for no heading. */
  label?: string;
  pages: DashboardPage[];
};

// Each page's name, shown in the header next to the menu button
// (DashboardLayout passes it to DashboardHeader as pageLabel).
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
// heading. The old "Account" group was folded in, so Subscription and
// Settings now sit under Analytics. Only /dashboard, /dashboard/products and
// /dashboard/categories exist so far: the other addresses show "page not
// found" until their phases are built (DA2).
export const dashboardPageGroups: DashboardPageGroup[] = [
  {
    pages: [
      { key: "overview", label: "Overview", href: "/dashboard" },
      { key: "products", label: "Products", href: "/dashboard/products" },
      { key: "categories", label: "Categories", href: "/dashboard/categories" },
      { key: "storefront", label: "Storefront", href: "/dashboard/website" },
      { key: "analytics", label: "Analytics", href: "/dashboard/analytics" },
      { key: "subscription", label: "Subscription", href: "/dashboard/subscription" },
      { key: "settings", label: "Settings", href: "/dashboard/settings" },
    ],
  },
];

// The account links used by the sidebar footer and the profile menu (DA2).
// "Log out" goes to the sign-in page until real accounts exist.
export const dashboardAccountLinks = {
  help: "/help",
  account: "/dashboard/settings/account",
  subscription: "/dashboard/subscription",
  logOut: "/sign-in",
};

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
  unreadNotifications: number;
  /** False for a new store, where nothing has happened yet (17.37). */
  hasActivity: boolean;
  /** The dashboard's first page. Defaults to "/dashboard". */
  homeHref?: string;
};

/** The signed-in vendor's business, shown in the sidebar, header, and status bar. */
export const sampleBusiness = {
  name: sampleStore.name,
  category: "Fashion",
  storeSlug: sampleStoreSlug,
  ownerFirstName: sampleStore.ownerFirstName,
  ownerName: `${sampleStore.ownerFirstName} Mensah`,
  /** The store address as written in the storefront status bar, without
      "https://". The same link the rest of the site shows; placeholder
      domain until it's confirmed (R9). Copying uses the address the site is
      really on (useCopyStoreLink), so a copied link always opens. */
  storeDisplayLink: sampleStore.link,
  /** The store's website the "View storefront" and "View store" buttons
      open: /amasfashion on this site (Phase 16, 16.41), the same address
      storefrontHref() gives. Built from the slug here, so the dashboard's
      browser code does not load every store's data. */
  storeUrl: `/${sampleStoreSlug}`,
  /** How many notifications haven't been read yet. */
  unreadNotifications: 3,
  hasActivity: true,
};

// ── Numbers ──────────────────────────────────────────────────

// Whole numbers with thousands commas: 5810 → "5,810".
// One fixed locale, so the server and the browser always print the same.
const countFormat = new Intl.NumberFormat("en-GB");

export function formatCount(value: number): string {
  return countFormat.format(value);
}

// ── Key figures (SM1) ────────────────────────────────────────

export type StatisticKey =
  | "products"
  | "productViews"
  | "storeViews"
  | "whatsappClicks";

type Statistic = {
  key: StatisticKey;
  label: string;
  value: number;
  /** Optional small grey line under the label, e.g. the period it covers. */
  note?: string;
};

// The four figure cards. "Live products" has no note: it is a count right
// now, not a total over a period.
export const sampleStatistics: Statistic[] = [
  { key: "products", label: "Live products", value: 48 },
  {
    key: "productViews",
    label: "Product views",
    value: 5810,
    note: "Last 30 days",
  },
  {
    key: "storeViews",
    label: "Store visits",
    value: 2340,
    note: "Last 30 days",
  },
  {
    key: "whatsappClicks",
    label: "WhatsApp clicks",
    value: 186,
    note: "Last 30 days",
  },
];

// ── Chart (CH1 to CH4) ───────────────────────────────────────

export type DateRangeKey = "7d" | "30d" | "90d";

export const dateRangeOptions: { key: DateRangeKey; label: string }[] = [
  { key: "7d", label: "Last 7 days" },
  { key: "30d", label: "Last 30 days" },
  { key: "90d", label: "Last 90 days" },
];

/** The two lines on the chart. */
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

/** One pair of bars on the chart: a day, 5 days or a week (18.7). */
export type PerformancePoint = {
  /** Short label under the chart, e.g. "Nov 14". */
  label: string;
  /** Longer label for the tooltip and the table, e.g. "Sat, Nov 14" or
      "Nov 13 to Nov 17". */
  fullLabel: string;
  storeViews: number;
  productViews: number;
};

/** One day of the last 30, with its WhatsApp clicks and day of the week. */
export type DailyPoint = PerformancePoint & {
  whatsappClicks: number;
  /** e.g. "Saturday". */
  weekday: string;
};

// The last day the sample data covers. Fixed, so the page can be built
// ahead of time and every visitor sees the same dates (DA3).
// 30 days, Nov 13 to Dec 12.
const sampleLastDay = Date.UTC(2026, 11, 12);
const oneDay = 24 * 60 * 60 * 1000;

// US style dates, month first: "Nov 14" and "Sat, Nov 14".
const shortDate = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});
const longDate = new Intl.DateTimeFormat("en-US", {
  weekday: "short",
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

const weekdayName = new Intl.DateTimeFormat("en-US", { weekday: "long", timeZone: "UTC" });

// Visits per day for the last 30 days, oldest first.
// They add up to the figure cards: 2,340 store visits and 5,810 product
// views. If a card's number changes, change these so they still add up.
const dailyStoreViews = [
  43, 46, 64, 53, 51, 88, 83, 58, 68, 69, 66, 71, 97, 103, 64,
  65, 77, 77, 61, 108, 102, 86, 84, 69, 79, 91, 118, 118, 85, 96,
];
const dailyProductViews = [
  142, 141, 141, 168, 146, 183, 196, 158, 152, 190, 173, 184, 256, 200, 167,
  184, 185, 183, 173, 285, 221, 189, 191, 216, 234, 209, 249, 273, 202, 219,
];

// Taps on "Send order on WhatsApp" per day for the same 30 days. They add up
// to 186, the "WhatsApp clicks" card. The first day is a Friday.
const dailyWhatsAppClicks = [
  7, 9, 5, 4, 4, 5, 5, 8, 9, 6, 4, 5, 5, 6, 7,
  10, 5, 4, 5, 5, 6, 8, 10, 6, 4, 5, 6, 5, 8, 10,
];

// Visits per week for the last 13 weeks (about 90 days), oldest first.
const weeklyStoreViews = [
  376, 416, 443, 409, 518, 472, 548, 532, 549, 546, 561, 609, 671,
];
const weeklyProductViews = [
  989, 1129, 1023, 1178, 1137, 1170, 1234, 1435, 1515, 1239, 1584, 1300, 1487,
];

// Turns the daily lists into chart points, ending on the last sample day.
function buildDailyPoints(): DailyPoint[] {
  const firstDay = sampleLastDay - (dailyStoreViews.length - 1) * oneDay;

  return dailyStoreViews.map((storeViews, index) => {
    const day = new Date(firstDay + index * oneDay);
    return {
      label: shortDate.format(day),
      fullLabel: longDate.format(day),
      storeViews,
      productViews: dailyProductViews[index] ?? 0,
      whatsappClicks: dailyWhatsAppClicks[index] ?? 0,
      weekday: weekdayName.format(day),
    };
  });
}

// The 30 days, 5 at a time: 6 pairs of bars. A pair for every day would be
// 60 bars, too thin to read on a phone (18.7).
const daysTogether = 5;

function buildFiveDayPoints(): PerformancePoint[] {
  const firstDay = sampleLastDay - (dailyStoreViews.length - 1) * oneDay;
  const points: PerformancePoint[] = [];

  for (let start = 0; start < dailyStoreViews.length; start += daysTogether) {
    const end = start + daysTogether;
    const startLabel = shortDate.format(new Date(firstDay + start * oneDay));
    const endLabel = shortDate.format(new Date(firstDay + (end - 1) * oneDay));
    points.push({
      label: startLabel,
      fullLabel: `${startLabel} to ${endLabel}`,
      storeViews: total(dailyStoreViews.slice(start, end)),
      productViews: total(dailyProductViews.slice(start, end)),
    });
  }
  return points;
}

function total(values: number[]): number {
  return values.reduce((sum, value) => sum + value, 0);
}

// Turns the weekly lists into chart points. Each week is named by its first day.
function buildWeeklyPoints(): PerformancePoint[] {
  const oneWeek = 7 * oneDay;
  const lastWeekStart = sampleLastDay - 6 * oneDay;
  const firstWeekStart =
    lastWeekStart - (weeklyStoreViews.length - 1) * oneWeek;

  return weeklyStoreViews.map((storeViews, index) => {
    const weekStart = new Date(firstWeekStart + index * oneWeek);
    return {
      label: shortDate.format(weekStart),
      fullLabel: `Week of ${shortDate.format(weekStart)}`,
      storeViews,
      productViews: weeklyProductViews[index] ?? 0,
    };
  });
}

/** The last 30 days one by one, oldest first. */
export const last30Days = buildDailyPoints();

/** The chart's bars for each date range. */
export const samplePerformance: Record<DateRangeKey, PerformancePoint[]> = {
  "7d": last30Days.slice(-7),
  "30d": buildFiveDayPoints(),
  "90d": buildWeeklyPoints(),
};

/** What one pair of bars covers, said under the chart's heading. */
export const performanceBarPeriods: Record<DateRangeKey, string> = {
  "7d": "each day",
  "30d": `every ${daysTogether} days`,
  "90d": "each week",
};

// ── The best day and product (18.8) ──────────────────────────

/** A day of the week and its usual number of WhatsApp clicks. */
export type WeekdayClicks = {
  /** e.g. "Saturday". */
  name: string;
  average: number;
};

const weekdays = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

/** Each day of the week, from Monday. An average, because 30 days have 5 of
    some days and 4 of others. */
export function clicksByWeekday(days: DailyPoint[] = last30Days): WeekdayClicks[] {
  return weekdays.map((name) => {
    const sameDays = days.filter(({ weekday }) => weekday === name);
    const clicks = total(sameDays.map(({ whatsappClicks }) => whatsappClicks));
    return { name, average: sameDays.length > 0 ? clicks / sameDays.length : 0 };
  });
}

/** The day with the most clicks; the first of them when two are equal. */
export function busiestDay(days: WeekdayClicks[]): WeekdayClicks {
  return days.reduce((best, day) => (day.average > best.average ? day : best));
}

/** The product with the most WhatsApp clicks. */
export function bestSellingProduct(products: TopProductRow[] = sampleTopProducts): TopProductRow {
  return products.reduce((best, product) =>
    product.whatsappClicks > best.whatsappClicks ? product : best,
  );
}

// ── Top performing products ──────────────────────────────────

/** One row of the "Top performing products" panel. */
export type TopProductRow = {
  id: string;
  name: string;
  /** Photo address for the 40px thumbnail. */
  imageSrc: string;
  /** Product views in the last 30 days. */
  views: number;
  /** WhatsApp clicks in the last 30 days. */
  whatsappClicks: number;
  /** The day of the week with the most of those clicks, e.g. "Saturday". */
  bestDay: string;
  /** Shown as a badge: green for in stock, grey for out of stock. */
  availability: "In stock" | "Out of stock";
};

// The four most viewed products, most views first. The panel shows them in
// this order; it does not sort them itself.
export const sampleTopProducts: TopProductRow[] = [
  {
    id: "top-ankara-dress",
    name: sampleProducts.ankaraDress.name,
    imageSrc: sampleProducts.ankaraDress.imageSrc,
    views: 1240,
    whatsappClicks: 42,
    bestDay: "Saturday",
    availability: "In stock",
  },
  {
    id: "top-kente-top",
    name: sampleProducts.kenteTop.name,
    imageSrc: sampleProducts.kenteTop.imageSrc,
    views: 980,
    whatsappClicks: 36,
    bestDay: "Friday",
    availability: "In stock",
  },
  {
    id: "top-adinkra-earrings",
    name: sampleProducts.adinkraEarrings.name,
    imageSrc: sampleProducts.adinkraEarrings.imageSrc,
    views: 670,
    whatsappClicks: 28,
    bestDay: "Saturday",
    availability: "In stock",
  },
  {
    id: "top-kente-tunic",
    name: sampleProducts.kenteTunic.name,
    imageSrc: sampleProducts.kenteTunic.imageSrc,
    views: 520,
    whatsappClicks: 19,
    bestDay: "Sunday",
    availability: "In stock",
  },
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
  /** Where it goes. Left out for "Share store link", which copies the
      store's link instead of opening a page. */
  href?: string;
};

export const quickActions: QuickAction[] = [
  { key: "addProduct", label: "Add product", href: "/dashboard/products/new" },
  {
    key: "addCategory",
    label: "Create category",
    href: "/dashboard/categories",
  },
  {
    key: "editStorefront",
    label: "Customize storefront",
    href: "/dashboard/website",
  },
  { key: "shareStore", label: "Share store link" },
];

// ── Subscription (US1) ───────────────────────────────────────

const samplePlan = planWithId("growth");

/** The vendor's plan, with its name and limit from lib/pricing.ts. */
export const sampleSubscription = {
  planName: samplePlan.name,
  status: "Active",
  /** ISO date for the <time> element, and the same date written out. */
  renewsOn: "2027-01-12",
  renewsOnLabel: "12 January 2027",
  productsUsed: 48,
  /** null for no limit. */
  productLimit: samplePlan.productLimit,
};

// ── Storefront checklist ─────────────────────────────────────

/** One step in the "Complete your storefront" card. */
export type ChecklistItem = {
  id: string;
  label: string;
  /** Optional small grey line under the label, e.g. "48 products live". */
  note?: string;
  /** Done steps get a filled green tick; open ones an empty circle. */
  completed: boolean;
  /** The small link on the right of the row, and where it goes. */
  actionLabel: string;
  actionHref: string;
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
    actionHref: "/dashboard/settings/branding",
    actionContext: picture,
  };
}

/** The four steps, in the order the card lists them. */
export function storefrontChecklist(pictures: StorePictures): ChecklistItem[] {
  return [
    pictureStep("logo", "store logo", pictures.logo),
    pictureStep("cover", "cover image", pictures.cover),
    ...otherChecklistSteps,
  ];
}

const otherChecklistSteps: ChecklistItem[] = [
  {
    id: "whatsapp",
    label: "Add WhatsApp contact",
    completed: true,
    actionLabel: "Edit",
    actionHref: "/dashboard/settings",
    actionContext: "WhatsApp contact",
  },
  {
    id: "publish",
    label: "Publish products",
    note: "48 products live",
    completed: false,
    actionLabel: "Add product",
    actionHref: "/dashboard/products/new",
  },
];

// ── Recent activity (RA1) ────────────────────────────────────

// What happened. Each kind has its own icon in ActivityItem.
// "whatsapp" and "product" are not used by the sample list any more, but
// ActivityItem still draws them, so real data can use them.
export type ActivityKind = "edit" | "add" | "category" | "views" | "whatsapp" | "product";

type Activity = {
  id: string;
  kind: ActivityKind;
  description: string;
  /** ISO time for the <time> element. */
  time: string;
  /** How long ago, as shown. Fixed text while the data is a sample (DA3). */
  timeLabel: string;
};

export const sampleActivity: Activity[] = [
  {
    id: "activity-1",
    kind: "edit",
    description: `Updated the price of ${sampleProducts.adinkraEarrings.name}`,
    time: "2026-12-11T09:15:00Z",
    timeLabel: "3 days ago",
  },
  {
    id: "activity-2",
    kind: "add",
    description: `Added a new product: ${sampleProducts.kenteTunic.name}`,
    time: "2026-12-10T08:05:00Z",
    timeLabel: "4 days ago",
  },
  {
    id: "activity-3",
    kind: "category",
    description: 'Created the category "Kente"',
    time: "2026-12-09T14:30:00Z",
    timeLabel: "5 days ago",
  },
  {
    id: "activity-4",
    kind: "views",
    description: "Your store passed 2,000 visits this month",
    time: "2026-12-08T18:00:00Z",
    timeLabel: "6 days ago",
  },
];
