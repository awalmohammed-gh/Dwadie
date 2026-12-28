import { dateRangeOptions, type DateRangeKey } from "@/lib/dashboard";
import {
  analyticsPoints,
  type AnalyticsPoint,
  type ShopFigures,
  type TrafficSourceKey,
} from "@/lib/shop-figures";

// Everything the Analytics page (Phase 14) knows apart from how it looks:
// the three figures it counts, their totals for each date range, the most
// viewed products, and where visitors came from. Plain values and functions,
// no React.
//
// Each works from one shop's figures (lib/shop-figures.ts), the same ones as
// the overview, so both pages agree (AN2).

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

// ── Totals ───────────────────────────────────────────────────

/** A figure's total over some points, e.g. 2,340 storefront views. */
export function metricTotal(points: AnalyticsPoint[], key: AnalyticsMetricKey): number {
  return points.reduce((total, point) => total + point[key], 0);
}

/** A figure's total over a range. */
export function rangeTotal(
  figures: ShopFigures,
  range: DateRangeKey,
  key: AnalyticsMetricKey,
): number {
  return metricTotal(analyticsPoints(figures, range), key);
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
  /** Photo address for the 40px thumbnail, if the product has a photo. */
  imageSrc?: string;
  /** Product views in the range. */
  views: number;
  /** WhatsApp checkout attempts that included the product, in the range. */
  clicks: number;
};

/** The most viewed products in a range, most views first. */
export function popularProducts(
  { topProducts }: ShopFigures,
  range: DateRangeKey,
): PopularProduct[] {
  return topProducts.map(({ id, name, imageSrc, figures }) => ({
    id,
    name,
    imageSrc,
    ...figures[range],
  }));
}

// ── Traffic sources (14.9, 14.10) ────────────────────────────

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

/** The sources for a range, biggest first. The order is the last 30 days',
    so a source keeps its place when the range changes. "Direct and other"
    (typed addresses, apps that hide where they link from) is always last. */
export function trafficSources({ sources }: ShopFigures, range: DateRangeKey): TrafficSource[] {
  const usualShares = sources["30d"];
  const named = (Object.keys(sourceLabels) as TrafficSourceKey[])
    .filter((key) => key !== "direct")
    .sort((first, second) => usualShares[second] - usualShares[first]);

  return [...named, "direct" as const].map((key) => ({
    key,
    label: sourceLabels[key],
    percent: sources[range][key],
  }));
}

// ── Chart colour (14.6) ──────────────────────────────────────

/** The trend line and the source bars: a mid green (#1A7F5A, 4.97 to 1
    on white). Dwadie's own dark green reads almost grey as a thin line,
    so the chart uses this brighter one (AN6). */
export const analyticsGreen = "#1A7F5A";
