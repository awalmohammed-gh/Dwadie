import type { DateRangeKey } from "@/lib/dashboard";

// How a shop is doing (18.5): its visits, product views and WhatsApp clicks,
// day by day and week by week, its most viewed products and where its
// visitors came from. The overview and the Analytics page both work from one
// shop's figures, so they always agree.
//
// Plain values and functions, no React and no figures of its own: the sample
// ones are in lib/sample-shop-figures.ts.

/** One pair of bars on the overview's chart: a day, 5 days or a week (18.7). */
export type PerformancePoint = {
  /** Short label under the chart, e.g. "Nov 14". */
  label: string;
  /** Longer label for the tooltip and the table, e.g. "Sat, Nov 14" or
      "Nov 13 to Nov 17". */
  fullLabel: string;
  storeViews: number;
  productViews: number;
};

/** One day or one week, with its WhatsApp clicks. */
export type AnalyticsPoint = PerformancePoint & { whatsappClicks: number };

export type DailyPoint = AnalyticsPoint & {
  /** The day of the week, e.g. "Saturday". */
  weekday: string;
};

/** One of the shop's most viewed products. */
export type TopProduct = {
  id: string;
  name: string;
  /** Photo address for the small picture. */
  imageSrc?: string;
  isInStock: boolean;
  /** The day of the week with the most of its WhatsApp clicks. */
  bestDay: string;
  /** Its views and WhatsApp clicks in each period. */
  figures: Record<DateRangeKey, { views: number; clicks: number }>;
};

/** Where storefront visitors came from, as Dwadie can tell it from the
    page they arrived from (AN5). */
export type TrafficSourceKey =
  | "whatsapp"
  | "marketplace"
  | "instagram"
  | "facebook"
  | "search"
  | "direct";

export type ShopFigures = {
  /** The last 30 days, oldest first. */
  days: DailyPoint[];
  /** The last 13 weeks, oldest first. */
  weeks: AnalyticsPoint[];
  /** Most viewed first. */
  topProducts: TopProduct[];
  /** Whole percentages of the visits, adding up to 100 in each period. */
  sources: Record<DateRangeKey, Record<TrafficSourceKey, number>>;
};

function total(values: number[]): number {
  return values.reduce((sum, value) => sum + value, 0);
}

// ── Over time ────────────────────────────────────────────────

/** Every point of a period: a day each, or a week each for the 90 days. */
export function analyticsPoints(
  { days, weeks }: ShopFigures,
  range: DateRangeKey,
): AnalyticsPoint[] {
  switch (range) {
    case "7d":
      return days.slice(-7);
    case "30d":
      return days;
    case "90d":
      return weeks;
  }
}

// The 30 days, 5 at a time: 6 pairs of bars. A pair for every day would be
// 60 bars, too thin to read on a phone (18.7).
const daysTogether = 5;

/** What one pair of bars covers, said under the chart's heading. */
export const performanceBarPeriods: Record<DateRangeKey, string> = {
  "7d": "each day",
  "30d": `every ${daysTogether} days`,
  "90d": "each week",
};

/** The overview chart's bars for a period. */
export function performancePoints(
  figures: ShopFigures,
  range: DateRangeKey,
): PerformancePoint[] {
  if (range !== "30d") {
    return analyticsPoints(figures, range);
  }

  const { days } = figures;
  const points: PerformancePoint[] = [];
  for (let start = 0; start < days.length; start += daysTogether) {
    const group = days.slice(start, start + daysTogether);
    const firstLabel = group[0]?.label ?? "";
    const lastLabel = group.at(-1)?.label ?? "";
    points.push({
      label: firstLabel,
      fullLabel: `${firstLabel} to ${lastLabel}`,
      storeViews: total(group.map(({ storeViews }) => storeViews)),
      productViews: total(group.map(({ productViews }) => productViews)),
    });
  }
  return points;
}

// ── The best day and product (18.8) ──────────────────────────

/** A day of the week and its usual number of WhatsApp clicks. */
export type WeekdayClicks = {
  /** e.g. "Saturday". */
  name: string;
  average: number;
};

export const weekdays = [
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
export function clicksByWeekday(days: DailyPoint[]): WeekdayClicks[] {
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

/** The product with the most WhatsApp clicks in the last 30 days, or
    undefined for a shop with none on sale. */
export function bestSellingProduct(products: TopProduct[]): TopProduct | undefined {
  const [first, ...others] = products;
  if (first === undefined) {
    return undefined;
  }
  return others.reduce(
    (best, product) =>
      product.figures["30d"].clicks > best.figures["30d"].clicks ? product : best,
    first,
  );
}
