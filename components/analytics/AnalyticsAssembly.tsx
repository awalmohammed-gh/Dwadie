"use client";

import { useState } from "react";
import { AnalyticsDateRange } from "@/components/analytics/AnalyticsDateRange";
import { AnalyticsDisclaimer } from "@/components/analytics/AnalyticsDisclaimer";
import { AnalyticsHeading } from "@/components/analytics/AnalyticsHeading";
import { AnalyticsTrendChart } from "@/components/analytics/AnalyticsTrendChart";
import { PopularProductsTable } from "@/components/analytics/PopularProductsTable";
import { ProductViewsMetric } from "@/components/analytics/ProductViewsMetric";
import { StoreViewsMetric } from "@/components/analytics/StoreViewsMetric";
import { TrafficSourcesPanel } from "@/components/analytics/TrafficSourcesPanel";
import { WhatsAppClicksMetric } from "@/components/analytics/WhatsAppClicksMetric";
import { useVendorDashboard } from "@/components/dashboard/VendorDashboardProvider";
import {
  popularProducts,
  rangeLabel,
  rangeTotal,
  trafficSources,
  type AnalyticsMetricKey,
} from "@/lib/analytics";
import type { DateRangeKey } from "@/lib/dashboard";

// The Analytics page's content (14.12, AN1), top to bottom:
//
//   heading (14.1)                                  date range (14.2)
//   [Storefront views] [Product views] [WhatsApp checkout attempts]
//   figure over time (14.6)
//   popular products (14.8)          traffic sources (14.10)
//   what the attempts mean (14.11)
//
// One date range covers everything on the page, so every number is for
// the same days.
//
// Client Component: it keeps the date range and the figure the chart
// shows.

// ── Styles ───────────────────────────────────────────────────

// The three figure cards: one column on narrow phones, three from 640px,
// 16px apart, 24px under the heading. A <dl>, as the cards need (SM3).
const metricsGridStyles = "mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3";

// Each block 24px under the one before.
const blockSpacing = "mt-6";

// Products and sources: stacked, then side by side from 1024px (products
// a little wider). minmax(0, ...) lets a column be narrower than the
// products table, which then scrolls inside its card instead of widening
// the page on phones.
const detailsGridStyles =
  "mt-6 grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:items-start";

export function AnalyticsAssembly() {
  const { figures } = useVendorDashboard();

  // Last 30 days at first, as on the overview.
  const [range, setRange] = useState<DateRangeKey>("30d");
  const [metricKey, setMetricKey] = useState<AnalyticsMetricKey>("storeViews");

  const periodLabel = rangeLabel(range);

  return (
    <>
      <AnalyticsHeading>
        <AnalyticsDateRange value={range} onChange={setRange} className="lg:max-w-72 lg:justify-end" />
      </AnalyticsHeading>

      <dl className={metricsGridStyles}>
        <StoreViewsMetric value={rangeTotal(figures, range, "storeViews")} note={periodLabel} />
        <ProductViewsMetric value={rangeTotal(figures, range, "productViews")} note={periodLabel} />
        <WhatsAppClicksMetric value={rangeTotal(figures, range, "whatsappClicks")} note={periodLabel} />
      </dl>

      <AnalyticsTrendChart
        range={range}
        metricKey={metricKey}
        onMetricChange={setMetricKey}
        className={blockSpacing}
      />

      <div className={detailsGridStyles}>
        <PopularProductsTable products={popularProducts(figures, range)} periodLabel={periodLabel} />
        <TrafficSourcesPanel sources={trafficSources(figures, range)} periodLabel={periodLabel} />
      </div>

      <AnalyticsDisclaimer className={blockSpacing} />
    </>
  );
}
