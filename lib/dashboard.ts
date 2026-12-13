// Everything the vendor dashboard (Phase 7) shows: its pages, the business,
// the figures, the chart, the quick actions, the subscription and the
// recent activity. Each fact lives here once, so the sidebar, the header and
// the overview always agree.
//
// SAMPLE DATA (DA1): every figure, date and activity below is invented, to
// show the dashboard's direction. The real numbers will come from the backend.

import { sampleProducts, sampleStore } from "@/lib/sample-store";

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

// The sidebar's pages, in the wireframe's order (SN1). Only /dashboard
// exists so far: the other addresses show "page not found" until their
// phases are built (DA2).
export const dashboardPageGroups: DashboardPageGroup[] = [
  {
    pages: [
      { key: "overview", label: "Overview", href: "/dashboard" },
      { key: "products", label: "Products", href: "/dashboard/products" },
      { key: "categories", label: "Categories", href: "/dashboard/categories" },
      { key: "storefront", label: "Storefront", href: "/dashboard/storefront" },
      { key: "analytics", label: "Analytics", href: "/dashboard/analytics" },
    ],
  },
  {
    label: "Account",
    pages: [
      { key: "subscription", label: "Subscription", href: "/dashboard/subscription" },
      { key: "settings", label: "Settings", href: "/dashboard/settings" },
    ],
  },
];

// The account links used by the sidebar footer and the profile menu (DA2).
// "Log out" goes to the sign-in page until real accounts exist.
export const dashboardAccountLinks = {
  help: "/help",
  account: "/dashboard/settings",
  subscription: "/dashboard/subscription",
  logOut: "/sign-in",
};

// ── The business ─────────────────────────────────────────────

/** The signed-in vendor's business, shown in the sidebar and the header. */
export const sampleBusiness = {
  name: sampleStore.name,
  category: "Fashion",
  ownerName: `${sampleStore.ownerFirstName} Mensah`,
  /** The public store address the "View storefront" button opens.
      Placeholder domain until it's confirmed (R9). */
  storeUrl: sampleStore.url,
  /** How many notifications haven't been read yet. */
  unreadNotifications: 3,
};

// ── Numbers ──────────────────────────────────────────────────

// Whole numbers with thousands commas: 5810 → "5,810".
// One fixed locale, so the server and the browser always print the same.
const countFormat = new Intl.NumberFormat("en-GB");

export function formatCount(value: number): string {
  return countFormat.format(value);
}

// ── Key figures (SM1) ────────────────────────────────────────

export type StatisticKey = "products" | "productViews" | "storeViews" | "whatsappClicks";

type Statistic = {
  key: StatisticKey;
  label: string;
  value: number;
  /** Small grey line under the number, e.g. the period it covers. */
  note: string;
};

// The four cards from the wireframe. The views add up the 30-day chart
// below, so the cards and the chart tell the same story.
export const sampleStatistics: Statistic[] = [
  { key: "products", label: "Products", value: 48, note: "Live in your store" },
  { key: "productViews", label: "Product views", value: 5810, note: "Last 30 days" },
  { key: "storeViews", label: "Store views", value: 2340, note: "Last 30 days" },
  { key: "whatsappClicks", label: "WhatsApp clicks", value: 186, note: "Last 30 days" },
];

// ── Chart (CH1 to CH4) ───────────────────────────────────────

export type DateRangeKey = "7d" | "30d" | "90d";

export const dateRangeOptions: { key: DateRangeKey; label: string }[] = [
  { key: "7d", label: "Last 7 days" },
  { key: "30d", label: "Last 30 days" },
  { key: "90d", label: "Last 90 days" },
];

/** The two lines on the chart. */
export type PerformanceSeriesKey = "storeViews" | "productViews";

// The lines' colours (CH3). The brand green #113F36 is too dark to tell
// apart from the text and grid, so the chart uses a brighter green and a blue.
// Checked with the dataviz palette validator on white: both pass the
// lightness, colour strength and 3:1 contrast checks, and stay clearly
// different for colour-blind readers (difference 27, target 8 or more).
export const performanceSeries: {
  key: PerformanceSeriesKey;
  label: string;
  colour: string;
}[] = [
  { key: "storeViews", label: "Store views", colour: "#008a17" },
  { key: "productViews", label: "Product views", colour: "#257de0" },
];

/** One point on the chart: a day, or a week for the 90-day view. */
export type PerformancePoint = {
  /** Short label under the chart, e.g. "13 Dec". */
  label: string;
  /** Longer label for the tooltip and the table, e.g. "Sun 13 Dec". */
  fullLabel: string;
  storeViews: number;
  productViews: number;
};

// The last day the sample data covers. Fixed, so the page can be built
// ahead of time and every visitor sees the same dates (DA3).
const sampleLastDay = Date.UTC(2026, 11, 13);
const oneDay = 24 * 60 * 60 * 1000;

const shortDate = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});
const longDate = new Intl.DateTimeFormat("en-GB", {
  weekday: "short",
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});

// Visits per day for the last 30 days, oldest first.
// They add up to the cards above: 2,340 store views and 5,810 product views.
const dailyStoreViews = [
  47, 64, 54, 53, 85, 82, 58, 67, 68, 65, 69, 93, 99, 63, 66,
  74, 75, 62, 103, 98, 84, 82, 68, 78, 88, 113, 113, 83, 92, 94,
];
const dailyProductViews = [
  140, 141, 166, 146, 181, 193, 157, 153, 188, 171, 183, 251, 198, 166, 184,
  184, 182, 171, 279, 218, 188, 189, 211, 230, 207, 244, 267, 200, 207, 215,
];

// Visits per week for the last 13 weeks (about 90 days), oldest first.
const weeklyStoreViews = [376, 416, 443, 409, 518, 472, 548, 532, 549, 546, 561, 609, 671];
const weeklyProductViews = [
  989, 1129, 1023, 1178, 1137, 1170, 1234, 1435, 1515, 1239, 1584, 1300, 1487,
];

// Turns the daily lists into chart points, ending on the last sample day.
function buildDailyPoints(): PerformancePoint[] {
  const firstDay = sampleLastDay - (dailyStoreViews.length - 1) * oneDay;

  return dailyStoreViews.map((storeViews, index) => {
    const day = new Date(firstDay + index * oneDay);
    return {
      label: shortDate.format(day),
      fullLabel: longDate.format(day),
      storeViews,
      productViews: dailyProductViews[index] ?? 0,
    };
  });
}

// Turns the weekly lists into chart points. Each week is named by its first day.
function buildWeeklyPoints(): PerformancePoint[] {
  const oneWeek = 7 * oneDay;
  const lastWeekStart = sampleLastDay - 6 * oneDay;
  const firstWeekStart = lastWeekStart - (weeklyStoreViews.length - 1) * oneWeek;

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

const last30Days = buildDailyPoints();

/** The chart's points for each date range. */
export const samplePerformance: Record<DateRangeKey, PerformancePoint[]> = {
  "7d": last30Days.slice(-7),
  "30d": last30Days,
  "90d": buildWeeklyPoints(),
};

// ── Quick actions (QA1) ──────────────────────────────────────

export type QuickActionKey = "addProduct" | "addCategory" | "editStorefront" | "shareStore";

type QuickAction = {
  key: QuickActionKey;
  label: string;
  href: string;
};

// Pages that don't exist yet show "page not found" for now (DA2).
export const quickActions: QuickAction[] = [
  { key: "addProduct", label: "Add a product", href: "/dashboard/products/new" },
  { key: "addCategory", label: "Create a category", href: "/dashboard/categories" },
  { key: "editStorefront", label: "Edit your storefront", href: "/dashboard/storefront" },
  { key: "shareStore", label: "Share your store link", href: "/dashboard/storefront" },
];

// ── Subscription (US1) ───────────────────────────────────────

// The Growth plan from the pricing section (lib/pricing.ts): up to 100 products.
export const sampleSubscription = {
  planName: "Growth",
  status: "Active",
  /** ISO date for the <time> element, and the same date written out. */
  renewsOn: "2027-01-12",
  renewsOnLabel: "12 January 2027",
  productsUsed: 48,
  productLimit: 100,
};

// ── Recent activity (RA1) ────────────────────────────────────

export type ActivityKind = "whatsapp" | "product" | "views" | "category";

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
    kind: "whatsapp",
    description: `A customer asked about ${sampleProducts.ankaraDress.name} on WhatsApp`,
    time: "2026-12-13T10:20:00Z",
    timeLabel: "2 hours ago",
  },
  {
    id: "activity-2",
    kind: "product",
    description: `You added ${sampleProducts.kenteTop.name}`,
    time: "2026-12-13T08:05:00Z",
    timeLabel: "4 hours ago",
  },
  {
    id: "activity-3",
    kind: "views",
    description: "Your store passed 2,000 visits this month",
    time: "2026-12-12T18:00:00Z",
    timeLabel: "Yesterday",
  },
  {
    id: "activity-4",
    kind: "category",
    description: "You created the category Kente",
    time: "2026-12-11T14:30:00Z",
    timeLabel: "2 days ago",
  },
  {
    id: "activity-5",
    kind: "product",
    description: `You changed the price of ${sampleProducts.adinkraEarrings.name}`,
    time: "2026-12-10T09:15:00Z",
    timeLabel: "3 days ago",
  },
];
