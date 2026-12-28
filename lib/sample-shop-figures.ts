import type { DateRangeKey } from "@/lib/dashboard";
import {
  busiestDay,
  clicksByWeekday,
  weekdays,
  type AnalyticsPoint,
  type DailyPoint,
  type ShopFigures,
  type TopProduct,
  type TrafficSourceKey,
} from "@/lib/shop-figures";

// SAMPLE DATA (DA1): invented figures for the sample shops' dashboards.
//
// Ama's Fashion's are written out below. Every other shop's are made from
// them: more or fewer, busiest on another day, and with its own products
// (18.5). The backend's real figures will replace this file.

/** What makes one sample shop's figures different from Ama's Fashion's. */
export type SampleTraffic = {
  /** Visits and product views, against Ama's Fashion's 1. */
  visits: number;
  /** WhatsApp clicks, against Ama's Fashion's 1. */
  clicks: number;
  /** How many days after Saturday it is busiest, 0 to 6. */
  daysAfterSaturday: number;
  /** Where most of its visitors come from. */
  mainSource: Exclude<TrafficSourceKey, "direct">;
};

/** What the figures need to know about a product. */
type ProductOnSale = Pick<TopProduct, "id" | "name" | "imageSrc" | "isInStock">;

/** Figures for a sample shop with these products on sale. */
export function sampleShopFigures(
  traffic: SampleTraffic,
  products: ProductOnSale[],
): ShopFigures {
  const days = sampleDays(traffic);
  const weeks = sampleWeeks(traffic);
  return {
    days,
    weeks,
    topProducts: sampleTopProducts(traffic, products, days, weeks),
    sources: sampleSources(traffic.mainSource),
  };
}

// ── Dates ────────────────────────────────────────────────────

// The last day the sample data covers. Fixed, so the page can be built
// ahead of time and every visitor sees the same dates (DA3).
// 30 days, Nov 13 to Dec 12.
const lastDay = Date.UTC(2026, 11, 12);
const oneDay = 24 * 60 * 60 * 1000;
const daysInWeek = 7;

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

// ── The last 30 days ─────────────────────────────────────────

// Ama's Fashion's days, oldest first. The first day is a Friday. They add up
// to 2,340 visits, 5,810 product views and 186 WhatsApp clicks.
const dailyStoreViews = [
  43, 46, 64, 53, 51, 88, 83, 58, 68, 69, 66, 71, 97, 103, 64,
  65, 77, 77, 61, 108, 102, 86, 84, 69, 79, 91, 118, 118, 85, 96,
];
const dailyProductViews = [
  142, 141, 141, 168, 146, 183, 196, 158, 152, 190, 173, 184, 256, 200, 167,
  184, 185, 183, 173, 285, 221, 189, 191, 216, 234, 209, 249, 273, 202, 219,
];
const dailyWhatsAppClicks = [
  7, 9, 5, 4, 4, 5, 5, 8, 9, 6, 4, 5, 5, 6, 7,
  10, 5, 4, 5, 5, 6, 8, 10, 6, 4, 5, 6, 5, 8, 10,
];

function sampleDays({ visits, clicks, daysAfterSaturday }: SampleTraffic): DailyPoint[] {
  const firstDay = lastDay - (dailyStoreViews.length - 1) * oneDay;

  /** The value for a day, moved along the week. The first days take theirs
      from 4 weeks later, which is the same day of the week. */
  function valueOn(values: number[], index: number, scale: number): number {
    let source = index - daysAfterSaturday;
    if (source < 0) {
      source += 4 * daysInWeek;
    }
    return Math.round((values[source] ?? 0) * scale);
  }

  return dailyStoreViews.map((_, index) => {
    const day = new Date(firstDay + index * oneDay);
    return {
      label: shortDate.format(day),
      fullLabel: longDate.format(day),
      storeViews: valueOn(dailyStoreViews, index, visits),
      productViews: valueOn(dailyProductViews, index, visits),
      whatsappClicks: valueOn(dailyWhatsAppClicks, index, clicks),
      weekday: weekdayName.format(day),
    };
  });
}

// ── The last 13 weeks ────────────────────────────────────────

// Ama's Fashion's weeks (about 90 days), oldest first.
const weeklyStoreViews = [
  376, 416, 443, 409, 518, 472, 548, 532, 549, 546, 561, 609, 671,
];
const weeklyProductViews = [
  989, 1129, 1023, 1178, 1137, 1170, 1234, 1435, 1515, 1239, 1584, 1300, 1487,
];
const weeklyWhatsAppClicks = [24, 27, 29, 26, 33, 31, 36, 35, 37, 40, 43, 43, 44];

/** Each week is named by its first day. */
function sampleWeeks({ visits, clicks }: SampleTraffic): AnalyticsPoint[] {
  const lastWeekStart = lastDay - (daysInWeek - 1) * oneDay;

  return weeklyStoreViews.map((storeViews, index) => {
    const weeksBeforeLast = weeklyStoreViews.length - 1 - index;
    const label = shortDate.format(
      new Date(lastWeekStart - weeksBeforeLast * daysInWeek * oneDay),
    );
    return {
      label,
      fullLabel: `Week of ${label}`,
      storeViews: Math.round(storeViews * visits),
      productViews: Math.round((weeklyProductViews[index] ?? 0) * visits),
      whatsappClicks: Math.round((weeklyWhatsAppClicks[index] ?? 0) * clicks),
    };
  });
}

// ── The most viewed products ─────────────────────────────────

// Ama's Fashion's four most viewed products in each period. They stay below
// the period's totals: the shop has other products too.
const topProductFigures: Record<DateRangeKey, { views: number; clicks: number }>[] = [
  {
    "7d": { views: 340, clicks: 11 },
    "30d": { views: 1240, clicks: 42 },
    "90d": { views: 3480, clicks: 118 },
  },
  {
    "7d": { views: 285, clicks: 10 },
    "30d": { views: 980, clicks: 36 },
    "90d": { views: 2710, clicks: 97 },
  },
  {
    "7d": { views: 190, clicks: 8 },
    "30d": { views: 670, clicks: 28 },
    "90d": { views: 1890, clicks: 71 },
  },
  {
    "7d": { views: 150, clicks: 5 },
    "30d": { views: 520, clicks: 19 },
    "90d": { views: 1460, clicks: 52 },
  },
];

// Each one's best day: how many days after the shop's own busiest day.
const bestDayShifts = [0, -1, 0, 1];

function sampleTopProducts(
  { visits, clicks }: SampleTraffic,
  products: ProductOnSale[],
  days: DailyPoint[],
  weeks: AnalyticsPoint[],
): TopProduct[] {
  const listed = products.slice(0, topProductFigures.length);
  const shopsBusiestDay = busiestDay(clicksByWeekday(days)).name;

  // A shop with nothing else on sale: these products have all its views.
  const isWholeShop = products.length <= topProductFigures.length;
  const pointsByRange: Record<DateRangeKey, AnalyticsPoint[]> = {
    "7d": days.slice(-daysInWeek),
    "30d": days,
    "90d": weeks,
  };

  function figuresIn(range: DateRangeKey, position: number) {
    const own = topProductFigures[position]?.[range] ?? { views: 0, clicks: 0 };
    if (!isWholeShop) {
      return {
        views: Math.round(own.views * visits),
        clicks: Math.round(own.clicks * clicks),
      };
    }

    const shown = topProductFigures.slice(0, listed.length).map((figures) => figures[range]);
    const points = pointsByRange[range];
    return {
      views: shareOut(
        sum(points.map(({ productViews }) => productViews)),
        shown.map(({ views }) => views),
        position,
      ),
      clicks: shareOut(
        sum(points.map(({ whatsappClicks }) => whatsappClicks)),
        shown.map((figures) => figures.clicks),
        position,
      ),
    };
  }

  return listed.map((product, position) => ({
    ...product,
    bestDay: weekdayAfter(shopsBusiestDay, bestDayShifts[position] ?? 0),
    figures: {
      "7d": figuresIn("7d", position),
      "30d": figuresIn("30d", position),
      "90d": figuresIn("90d", position),
    },
  }));
}

/** One product's part of a total, split by these weights. The first product
    also gets what rounding leaves over, so the parts add up. */
function shareOut(amount: number, weights: number[], position: number): number {
  const allWeights = sum(weights);
  const parts = weights.map((weight) => Math.floor((amount * weight) / allWeights));
  const leftOver = position === 0 ? amount - sum(parts) : 0;
  return (parts[position] ?? 0) + leftOver;
}

function sum(values: number[]): number {
  return values.reduce((soFar, value) => soFar + value, 0);
}

function weekdayAfter(weekday: string, daysLater: number): string {
  const index = (weekdays.indexOf(weekday) + daysLater + daysInWeek) % daysInWeek;
  return weekdays[index] ?? weekday;
}

// ── Where visitors came from ─────────────────────────────────

const sourceOrder: SampleTraffic["mainSource"][] = [
  "whatsapp",
  "marketplace",
  "instagram",
  "facebook",
  "search",
];

// The shares in each period: the shop's main source first, then the others
// in the order above. "Direct and other" is always the rest.
const sourceShares: Record<DateRangeKey, number[]> = {
  "7d": [41, 22, 18, 8, 6],
  "30d": [38, 24, 17, 9, 7],
  "90d": [35, 26, 16, 11, 7],
};

function sampleSources(mainSource: SampleTraffic["mainSource"]): ShopFigures["sources"] {
  const order = [mainSource, ...sourceOrder.filter((source) => source !== mainSource)];

  function sharesIn(range: DateRangeKey): Record<TrafficSourceKey, number> {
    const shares = { whatsapp: 0, marketplace: 0, instagram: 0, facebook: 0, search: 0 };
    order.forEach((source, index) => {
      shares[source] = sourceShares[range][index] ?? 0;
    });
    return { ...shares, direct: 100 - sum(sourceShares[range]) };
  }

  return { "7d": sharesIn("7d"), "30d": sharesIn("30d"), "90d": sharesIn("90d") };
}
