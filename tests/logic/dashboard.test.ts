import { expect, test } from "@playwright/test";
import { metricTotal, popularProducts, rangeTotal, trafficSources } from "@/lib/analytics";
import { dateRangeOptions, performanceSeries, samePageOfShop } from "@/lib/dashboard";
import { checkStoreSlug } from "@/lib/onboarding";
import {
  analyticsPoints,
  bestSellingProduct,
  busiestDay,
  clicksByWeekday,
  performancePoints,
  type PerformancePoint,
} from "@/lib/shop-figures";
import { findPlan } from "@/lib/subscription";
import { publishedProducts, sampleStorefronts } from "@/lib/storefront";
import { findVendorDashboard, type VendorDashboard } from "@/lib/vendor-dashboards";

// The overview's performance chart (18.7), its best day and product (18.8),
// and each shop's own dashboard (18.5). The figures must tell the same story
// everywhere.

function dashboardOf(storeSlug: string): VendorDashboard {
  const dashboard = findVendorDashboard(storeSlug);
  if (dashboard === undefined) {
    throw new Error(`There is no dashboard for "${storeSlug}"`);
  }
  return dashboard;
}

const amasFigures = dashboardOf("amasfashion").figures;

function total(points: PerformancePoint[], key: "productViews" | "storeViews"): number {
  return points.reduce((sum, point) => sum + point[key], 0);
}

test("the 30 days are 6 pairs of bars that add up to the figure cards", () => {
  const points = performancePoints(amasFigures, "30d");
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
  const week = performancePoints(amasFigures, "7d");
  expect(week.at(-1)?.label).toBe("Dec 12");
  expect(week).toHaveLength(7);
  expect(performancePoints(amasFigures, "90d")).toHaveLength(13);
  expect(performanceSeries.map(({ label }) => label)).toEqual(["Product views", "Store visits"]);
});

test("the best day of the week is an average, not the day there are most of", () => {
  const days = clicksByWeekday(amasFigures.days);
  expect(days.map(({ name }) => name.slice(0, 3)).join(" ")).toBe("Mon Tue Wed Thu Fri Sat Sun");
  expect(busiestDay(days)).toEqual({ name: "Saturday", average: 9.6 });
  expect(bestSellingProduct(amasFigures.topProducts)?.name).toBe("Ankara Dress");
  expect(bestSellingProduct([])).toBeUndefined();

  // One Monday with 6 clicks beats two Fridays with 5 each.
  const [friday] = amasFigures.days;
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
  expect(analyticsPoints(amasFigures, "30d")).toHaveLength(30);
  expect(rangeTotal(amasFigures, "30d", "storeViews")).toBe(2340);
  expect(rangeTotal(amasFigures, "30d", "productViews")).toBe(5810);
  expect(rangeTotal(amasFigures, "30d", "whatsappClicks")).toBe(186);
  // The last week is the same in both views.
  const lastWeek = analyticsPoints(amasFigures, "90d").slice(-1);
  expect(rangeTotal(amasFigures, "7d", "whatsappClicks")).toBe(
    metricTotal(lastWeek, "whatsappClicks"),
  );
  // Ama's Fashion's products, as they were before every shop had its own.
  expect(
    popularProducts(amasFigures, "30d").map(({ name, views, clicks }) => [name, views, clicks]),
  ).toEqual([
    ["Ankara Dress", 1240, 42],
    ["Kente Top", 980, 36],
    ["Adinkra Earrings", 670, 28],
    ["Kente Tunic", 520, 19],
  ]);
});

// ── Each shop's own dashboard (18.5) ─────────────────────────

test("every shop's dashboard has only its own products and details", () => {
  for (const store of sampleStorefronts) {
    const dashboard = dashboardOf(store.slug);
    const { business, products, categories, figures, settings } = dashboard;
    expect(business.name).toBe(store.name);
    expect(business.dashboardPath).toBe(`/dashboard/${store.slug}`);
    expect(settings.business.businessName).toBe(store.name);
    expect(settings.business.region, store.name).not.toBe("");
    expect(settings.account.fullName).toBe(business.ownerName);
    expect(settings.account.email).toContain("@example.com");

    // The most viewed products and the activity are the shop's own.
    const names = products.map(({ name }) => name);
    expect(figures.topProducts.length, store.name).toBeGreaterThan(0);
    for (const { name } of figures.topProducts) {
      expect(names).toContain(name);
    }
    expect(business.activity[0]?.description).toMatch(/^Updated the price of /);
    expect(names.some((name) => business.activity[0]?.description.endsWith(name))).toBe(true);

    // Every product is in a category the product form offers.
    const categoryNames = categories.map(({ name }) => name);
    for (const { name, category } of products) {
      expect(categoryNames, name).toContain(category);
    }
  }
});

test("a shop's figures agree with each other in every period", () => {
  for (const store of sampleStorefronts) {
    const { figures } = dashboardOf(store.slug);
    const onSale = publishedProducts(store).length;

    for (const { key: range } of dateRangeOptions) {
      const points = performancePoints(figures, range);
      expect(total(points, "storeViews")).toBe(rangeTotal(figures, range, "storeViews"));

      // The listed products never have more than the shop. When they are all
      // it sells, they have exactly that.
      const listed = popularProducts(figures, range);
      const views = listed.reduce((sum, product) => sum + product.views, 0);
      const clicks = listed.reduce((sum, product) => sum + product.clicks, 0);
      const shopViews = rangeTotal(figures, range, "productViews");
      const shopClicks = rangeTotal(figures, range, "whatsappClicks");
      expect(views, `${store.name} ${range}`).toBeLessThanOrEqual(shopViews);
      expect(clicks, `${store.name} ${range}`).toBeLessThanOrEqual(shopClicks);
      if (onSale <= 4) {
        expect([views, clicks], `${store.name} ${range}`).toEqual([shopViews, shopClicks]);
      }

      const sources = trafficSources(figures, range);
      expect(sources.reduce((sum, { percent }) => sum + percent, 0)).toBe(100);
      expect(sources.at(-1)?.key).toBe("direct");
    }
  }
});

test("each shop has its own busiest day and plan", () => {
  const bestDay = (slug: string) => busiestDay(clicksByWeekday(dashboardOf(slug).figures.days)).name;
  expect(bestDay("kojosgadgets")).toBe("Monday");
  expect(bestDay("abenasnaturals")).toBe("Friday");

  for (const store of sampleStorefronts) {
    const { subscription, payments } = dashboardOf(store.slug);
    const plan = findPlan(subscription.planId);
    // The free plan has no end date and no payments.
    expect(subscription.renewsOn === null, store.name).toBe(plan.monthlyPrice === 0);
    expect(payments.length === 0, store.name).toBe(plan.monthlyPrice === 0);
    expect(new Set(payments.map(({ reference }) => reference)).size).toBe(payments.length);
    const dates = payments.map(({ date }) => date);
    expect(dates).toEqual([...dates].sort().reverse());
  }

  expect(dashboardOf("kofissnacks").subscription).toMatchObject({
    status: "Expired",
    renewsOn: "2026-11-14",
  });
  expect(findVendorDashboard("no-such-shop")).toBeUndefined();
});

test("switching shop keeps the page, except on one product", () => {
  expect(samePageOfShop("/dashboard/amasfashion", "hoodhub")).toBe("/dashboard/hoodhub");
  expect(samePageOfShop("/dashboard/amasfashion/website/story", "hoodhub")).toBe(
    "/dashboard/hoodhub/website/story",
  );
  expect(samePageOfShop("/dashboard/amasfashion/products/new", "hoodhub")).toBe(
    "/dashboard/hoodhub/products/new",
  );
  expect(samePageOfShop("/dashboard/amasfashion/products/prod-1/edit", "hoodhub")).toBe(
    "/dashboard/hoodhub/products",
  );
});

test("a new store can't take the name of a dashboard page", () => {
  for (const name of ["welcome", "products", "settings"]) {
    expect(checkStoreSlug(name), name).not.toBeUndefined();
  }
});
