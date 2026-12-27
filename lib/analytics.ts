import {
  dateRangeOptions,
  last30Days,
  samplePerformance,
  sampleTopProducts,
  type DateRangeKey,
} from "@/lib/dashboard";

// Everything the Analytics page (Phase 14) knows apart from how it looks:
// the three figures it counts, their values over time for each date range,
// the most viewed products, and where visitors came from. Plain values and
// functions, no React.
//
// SAMPLE DATA (AN2): every number here is invented, like the overview's
// chart (7.19). The storefront and product views are the overview's own,
// so both pages agree. Real figures come with the backend.

// ── The three figures (14.3 to 14.5) ─────────────────────────

export type AnalyticsMetricKey = "storeViews" | "productViews" | "whatsappClicks";

export type AnalyticsMetric = {
  key: AnalyticsMetricKey;
  /** The card's label and the chart's choice, e.g. "Storefront views". */
  label: string;
  /** The word for the numbers in the chart and its table, e.g. "views". */
  unit: string;
};

/** In the order the cards and the chart's choices appear. */
export const analyticsMetrics: AnalyticsMetric[] = [
  { key: "storeViews", label: "Storefront views", unit: "views" },
  { key: "productViews", label: "Product views", unit: "views" },
  { key: "whatsappClicks", label: "WhatsApp checkout attempts", unit: "attempts" },
];

export function findMetric(key: AnalyticsMetricKey): AnalyticsMetric {
  const metric = analyticsMetrics.find((item) => item.key === key);
  if (metric === undefined) {
    throw new Error(`No analytics metric called ${key}`);
  }
  return metric;
}

// ── Over time (14.6) ─────────────────────────────────────────

/** One day, or one week in the 90 day view. */
export type AnalyticsPoint = {
  /** Short label under the chart, e.g. "Nov 14" (as on the overview). */
  label: string;
  /** Longer label for the tooltip and the table, e.g. "Sat, Nov 14". */
  fullLabel: string;
  storeViews: number;
  productViews: number;
  whatsappClicks: number;
};

// Taps on "Send order on WhatsApp" per week for the last 13 weeks, oldest
// first. The last 4 are the same weeks as in last30Days.
const weeklyWhatsAppClicks = [24, 27, 29, 26, 33, 31, 36, 35, 37, 40, 43, 43, 44];

/** The chart's points for each date range: the overview's days, one by one,
    and its weeks with the WhatsApp attempts added. */
export const analyticsPoints: Record<DateRangeKey, AnalyticsPoint[]> = {
  "7d": last30Days.slice(-7),
  "30d": last30Days,
  "90d": samplePerformance["90d"].map((point, index) => ({
    ...point,
    whatsappClicks: weeklyWhatsAppClicks[index] ?? 0,
  })),
};

/** A figure's total over a range, e.g. 2,340 storefront views in 30 days. */
export function metricTotal(range: DateRangeKey, key: AnalyticsMetricKey): number {
  return analyticsPoints[range].reduce((total, point) => total + point[key], 0);
}

// ── Date ranges (14.2) ───────────────────────────────────────

// The last day the sample data covers: 12 December 2026, as on the
// overview (DA3).
const lastDay = Date.UTC(2026, 11, 12);
const oneDay = 24 * 60 * 60 * 1000;

// How many days back each range starts. The 90 day view is 13 whole weeks
// (91 days), as the overview's chart groups it.
const daysCovered: Record<DateRangeKey, number> = {
  "7d": 7,
  "30d": 30,
  "90d": 91,
};

// "13 Nov 2026": day first, short month, so it can't be misread.
const dayMonthYear = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

/** The exact dates a range covers, e.g. "13 Nov 2026 to 12 Dec 2026". */
export function rangeDatesText(range: DateRangeKey): string {
  const firstDay = lastDay - (daysCovered[range] - 1) * oneDay;
  return `${dayMonthYear.format(firstDay)} to ${dayMonthYear.format(lastDay)}`;
}

/** The range's name, e.g. "Last 30 days". */
export function rangeLabel(range: DateRangeKey): string {
  const option = dateRangeOptions.find((item) => item.key === range);
  return option?.label ?? "";
}

// ── Popular products (14.7, 14.8) ────────────────────────────

export type PopularProduct = {
  id: string;
  name: string;
  /** Photo address for the 40px thumbnail. */
  imageSrc: string;
  /** Product views in the range. */
  views: number;
  /** WhatsApp checkout attempts that included the product, in the range. */
  clicks: number;
};

// Views and attempts per product for each range, most viewed first. The 30
// day figures are the overview's (7.20). Each range's figures stay below
// that range's totals.
const productFigures: Record<DateRangeKey, { views: number; clicks: number }[]> = {
  "7d": [
    { views: 340, clicks: 11 },
    { views: 285, clicks: 10 },
    { views: 190, clicks: 8 },
    { views: 150, clicks: 5 },
  ],
  "30d": sampleTopProducts.map((product) => ({
    views: product.views,
    clicks: product.whatsappClicks,
  })),
  "90d": [
    { views: 3480, clicks: 118 },
    { views: 2710, clicks: 97 },
    { views: 1890, clicks: 71 },
    { views: 1460, clicks: 52 },
  ],
};

/** The most viewed products in a range, most views first. */
export function popularProducts(range: DateRangeKey): PopularProduct[] {
  return sampleTopProducts.map((product, index) => {
    const figures = productFigures[range][index] ?? { views: 0, clicks: 0 };
    return {
      id: product.id,
      name: product.name,
      imageSrc: product.imageSrc,
      views: figures.views,
      clicks: figures.clicks,
    };
  });
}

// ── Traffic sources (14.9, 14.10) ────────────────────────────

/** Where storefront visitors came from, as Dwadie can tell it from the
    page they arrived from (AN5). */
export type TrafficSourceKey =
  | "whatsapp"
  | "marketplace"
  | "instagram"
  | "facebook"
  | "search"
  | "direct";

export type TrafficSource = {
  key: TrafficSourceKey;
  label: string;
  /** Share of storefront visits, a whole percentage. */
  percent: number;
};

const sourceLabels: Record<TrafficSourceKey, string> = {
  whatsapp: "WhatsApp",
  marketplace: "Dwadie marketplace",
  instagram: "Instagram",
  facebook: "Facebook",
  search: "Search engines",
  direct: "Direct and other",
};

// Each range's shares, adding up to 100. "Direct and other" (typed
// addresses, apps that hide where they link from) is always last.
const sourceShares: Record<DateRangeKey, Record<TrafficSourceKey, number>> = {
  "7d": { whatsapp: 41, marketplace: 22, instagram: 18, facebook: 8, search: 6, direct: 5 },
  "30d": { whatsapp: 38, marketplace: 24, instagram: 17, facebook: 9, search: 7, direct: 5 },
  "90d": { whatsapp: 35, marketplace: 26, instagram: 16, facebook: 11, search: 7, direct: 5 },
};

const sourceOrder: TrafficSourceKey[] = [
  "whatsapp",
  "marketplace",
  "instagram",
  "facebook",
  "search",
  "direct",
];

/** The sources for a range, in a fixed order (the biggest first in the
    sample), so a source keeps its place when the range changes. */
export function trafficSources(range: DateRangeKey): TrafficSource[] {
  return sourceOrder.map((key) => ({
    key,
    label: sourceLabels[key],
    percent: sourceShares[range][key],
  }));
}

// ── Chart colour (14.6) ──────────────────────────────────────

/** The trend line and the source bars: a mid green (#1A7F5A, 4.97 to 1
    on white). Dwadie's own dark green reads almost grey as a thin line,
    so the chart uses this brighter one (AN6). */
export const analyticsGreen = "#1A7F5A";
