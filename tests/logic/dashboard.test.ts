import { expect, test } from "@playwright/test";
import { analyticsPoints, metricTotal } from "@/lib/analytics";
import {
  bestSellingProduct,
  busiestDay,
  clicksByWeekday,
  last30Days,
  performanceSeries,
  samplePerformance,
  type PerformancePoint,
} from "@/lib/dashboard";

// The overview's performance chart (18.7) and its best day and product
// (18.8). They must tell the same story as the figure cards above them, and
// as the Analytics page.

function total(points: PerformancePoint[], key: "productViews" | "storeViews"): number {
  return points.reduce((sum, point) => sum + point[key], 0);
}

test("the 30 days are 6 pairs of bars that add up to the figure cards", () => {
  const points = samplePerformance["30d"];
  expect(points.map(({ fullLabel }) => fullLabel)).toEqual([
    "Nov 13 to Nov 17",
    "Nov 18 to Nov 22",
    "Nov 23 to Nov 27",
    "Nov 28 to Dec 2",
    "Dec 3 to Dec 7",
    "Dec 8 to Dec 12",
  ]);
  expect(total(points, "productViews")).toBe(5810);
  expect(total(points, "storeViews")).toBe(2340);
});

test("the shorter and longer periods have a pair for each day and week", () => {
  expect(samplePerformance["7d"].map(({ label }) => label).at(-1)).toBe("Dec 12");
  expect(samplePerformance["7d"]).toHaveLength(7);
  expect(samplePerformance["90d"]).toHaveLength(13);
  expect(performanceSeries.map(({ label }) => label)).toEqual(["Product views", "Store visits"]);
});

test("the best day of the week is an average, not the day there are most of", () => {
  const days = clicksByWeekday();
  expect(days.map(({ name }) => name.slice(0, 3)).join(" ")).toBe("Mon Tue Wed Thu Fri Sat Sun");
  expect(busiestDay(days)).toEqual({ name: "Saturday", average: 9.6 });
  expect(bestSellingProduct().name).toBe("Ankara Dress");

  // One Monday with 6 clicks beats two Fridays with 5 each.
  const [friday] = last30Days;
  if (friday === undefined) {
    throw new Error("There are no days");
  }
  const few = [
    { ...friday, whatsappClicks: 5 },
    { ...friday, whatsappClicks: 5 },
    { ...friday, weekday: "Monday", whatsappClicks: 6 },
  ];
  expect(busiestDay(clicksByWeekday(few)).name).toBe("Monday");
  // No clicks at all doesn't break it.
  expect(clicksByWeekday([]).every(({ average }) => average === 0)).toBe(true);
});

test("the Analytics page still has every one of the 30 days", () => {
  expect(analyticsPoints["30d"]).toHaveLength(30);
  expect(metricTotal("30d", "storeViews")).toBe(2340);
  expect(metricTotal("30d", "productViews")).toBe(5810);
  expect(metricTotal("30d", "whatsappClicks")).toBe(186);
  // The last week is the same in both views.
  expect(metricTotal("7d", "whatsappClicks")).toBe(analyticsPoints["90d"].at(-1)?.whatsappClicks);
});
