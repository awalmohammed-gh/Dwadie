// Everything the vendor dashboard (Phase 7) shows: its pages, the business,
// the figures, the chart, the top products, the quick actions, the
// subscription, the storefront checklist and the recent activity.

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

export const dashboardPageLabels: Record<DashboardPageKey, string> = {
  overview: "Overview",
  products: "Products",
  categories: "Categories",
  storefront: "Storefront",
  analytics: "Analytics",
  subscription: "Subscription",
  settings: "Settings",
};

// Unified sidebar navigation list matching the dashboard design.
export const dashboardPageGroups: DashboardPageGroup[] = [
  {
    pages: [
      { key: "overview", label: "Overview", href: "/dashboard" },
      { key: "products", label: "Products", href: "/dashboard/products" },
      { key: "categories", label: "Categories", href: "/dashboard/categories" },
      { key: "storefront", label: "Storefront", href: "/dashboard/storefront" },
      { key: "analytics", label: "Analytics", href: "/dashboard/analytics" },
      { key: "subscription", label: "Subscription", href: "/dashboard/subscription" },
      { key: "settings", label: "Settings", href: "/dashboard/settings" },
    ],
  },
];

// The account links used by the sidebar footer and the profile menu.
export const dashboardAccountLinks = {
  help: "/help",
  account: "/dashboard/settings",
  subscription: "/dashboard/subscription",
  logOut: "/sign-in",
};

// ── The business ─────────────────────────────────────────────

/** The signed-in vendor's business, shown in the sidebar, header, and status bar. */
export const sampleBusiness = {
  name: sampleStore.name,
  category: "Fashion",
  ownerFirstName: sampleStore.ownerFirstName,
  ownerName: `${sampleStore.ownerFirstName} Mensah`,
  /** Display URL shown in the live storefront status bar. */
  storeDisplayLink: "dwadie.example/store/amas-fashion",
  /** Public store address opened by "View storefront" / "View store". */
  storeUrl: sampleStore.url,
  /** How many notifications haven't been read yet. */
  unreadNotifications: 3,
};

// ── Numbers ──────────────────────────────────────────────────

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

export const performanceSeries: {
  key: PerformanceSeriesKey;
  label: string;
  colour: string;
}[] = [
  { key: "productViews", label: "Product views", colour: "#113f36" },
  { key: "storeViews", label: "Store visits", colour: "#7b8f36" },
];

/** One point on the chart: a day, or a week for the 90-day view. */
export type PerformancePoint = {
  /** Short label under the chart, e.g. "Nov 14". */
  label: string;
  /** Longer label for the tooltip and the table, e.g. "Sat, Nov 14". */
  fullLabel: string;
  storeViews: number;
  productViews: number;
};

// 29 daily points from Nov 14 to Dec 12 so every 4th point reads:
// Nov 14, Nov 18, Nov 22, Nov 26, Nov 30, Dec 4, Dec 8, Dec 12.
const sampleLastDay = Date.UTC(2026, 11, 12);
const oneDay = 24 * 60 * 60 * 1000;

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

const dailyStoreViews = [
  42, 58, 48, 47, 81, 76, 53, 62, 63, 60, 65, 89, 94, 58, 59,
  70, 70, 56, 99, 93, 79, 77, 63, 73, 83, 108, 108, 78, 88,
];
const dailyProductViews = [
  138, 139, 165, 144, 181, 193, 156, 150, 187, 170, 182, 252, 197, 164, 182,
  183, 181, 170, 281, 217, 186, 188, 212, 231, 206, 245, 269, 199, 215,
];

const weeklyStoreViews = [
  376, 416, 443, 409, 518, 472, 548, 532, 549, 546, 561, 609, 671,
];
const weeklyProductViews = [
  989, 1129, 1023, 1178, 1137, 1170, 1234, 1435, 1515, 1239, 1584, 1300, 1487,
];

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

const last30Days = buildDailyPoints();

/** The chart's points for each date range. */
export const samplePerformance: Record<DateRangeKey, PerformancePoint[]> = {
  "7d": last30Days.slice(-7),
  "30d": last30Days,
  "90d": buildWeeklyPoints(),
};

// ── Top performing products ──────────────────────────────────

export type TopProductRow = {
  id: string;
  name: string;
  imageSrc: string;
  views: number;
  whatsappClicks: number;
  availability: "In stock" | "Out of stock";
};

export const sampleTopProducts: TopProductRow[] = [
  {
    id: "top-ankara-dress",
    name: sampleProducts.ankaraDress.name,
    imageSrc: sampleProducts.ankaraDress.imageSrc,
    views: 1240,
    whatsappClicks: 42,
    availability: "In stock",
  },
  {
    id: "top-kente-top",
    name: sampleProducts.kenteTop.name,
    imageSrc: sampleProducts.kenteTop.imageSrc,
    views: 980,
    whatsappClicks: 36,
    availability: "In stock",
  },
  {
    id: "top-adinkra-earrings",
    name: sampleProducts.adinkraEarrings.name,
    imageSrc: sampleProducts.adinkraEarrings.imageSrc,
    views: 670,
    whatsappClicks: 28,
    availability: "In stock",
  },
  {
    id: "top-kente-tunic",
    name: sampleProducts.kenteTunic.name,
    imageSrc: sampleProducts.kenteTunic.imageSrc,
    views: 520,
    whatsappClicks: 19,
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
  href: string;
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
    href: "/dashboard/storefront",
  },
  {
    key: "shareStore",
    label: "Share store link",
    href: "/dashboard/storefront",
  },
];

// ── Subscription (US1) ───────────────────────────────────────

export const sampleSubscription = {
  planName: "Growth",
  status: "Active",
  renewsOn: "2027-01-12",
  renewsOnLabel: "12 January 2027",
  productsUsed: 48,
  productLimit: 100,
};

// ── Storefront checklist ─────────────────────────────────────

export type ChecklistItem = {
  id: string;
  label: string;
  note?: string;
  completed: boolean;
  actionLabel: string;
  actionHref: string;
};

export const sampleStorefrontChecklist: ChecklistItem[] = [
  {
    id: "logo",
    label: "Add a store logo",
    completed: true,
    actionLabel: "Update",
    actionHref: "/dashboard/storefront",
  },
  {
    id: "cover",
    label: "Add a cover image",
    completed: true,
    actionLabel: "Change",
    actionHref: "/dashboard/storefront",
  },
  {
    id: "whatsapp",
    label: "Add WhatsApp contact",
    completed: true,
    actionLabel: "Edit",
    actionHref: "/dashboard/settings",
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

export type ActivityKind = "edit" | "add" | "category" | "views" | "whatsapp" | "product";

type Activity = {
  id: string;
  kind: ActivityKind;
  description: string;
  time: string;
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
