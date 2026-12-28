"use client";

// Preview only, not part of the component library.
//
// The Phase 14 previews on /dev/components: every part of the Analytics
// page with its cases, and a link to the real page.

import { useState, type ReactNode } from "react";
import { AnalyticsDateRange } from "@/components/analytics/AnalyticsDateRange";
import { AnalyticsDisclaimer } from "@/components/analytics/AnalyticsDisclaimer";
import { AnalyticsHeading } from "@/components/analytics/AnalyticsHeading";
import { AnalyticsTrendChart } from "@/components/analytics/AnalyticsTrendChart";
import { PopularProductRow } from "@/components/analytics/PopularProductRow";
import { PopularProductsTable } from "@/components/analytics/PopularProductsTable";
import { ProductViewsMetric } from "@/components/analytics/ProductViewsMetric";
import { StoreViewsMetric } from "@/components/analytics/StoreViewsMetric";
import { TrafficSourceItem } from "@/components/analytics/TrafficSourceItem";
import { TrafficSourcesPanel } from "@/components/analytics/TrafficSourcesPanel";
import { WhatsAppClicksMetric } from "@/components/analytics/WhatsAppClicksMetric";
import { useVendorDashboard } from "@/components/dashboard/VendorDashboardProvider";
import { ButtonLink } from "@/components/ui/ButtonLink";
import {
  popularProducts,
  rangeLabel,
  rangeTotal,
  trafficSources,
  type AnalyticsMetricKey,
  type PopularProduct,
} from "@/lib/analytics";
import type { DateRangeKey } from "@/lib/dashboard";
import {
  caseLabelStyles,
  caseStrip,
  casesGrid,
  phaseHeadingStyles,
  previewNoteStyles,
  sectionDescriptionStyles,
  sectionStyles,
  sectionTitleStyles,
} from "./storefront-preview-styles";

// ── Styles ───────────────────────────────────────────────────

// A grey area like the dashboard's page background.
const dashboardBackground = "mt-6 rounded-xl bg-background p-4 sm:p-6";

// The three cards in a row from 640px, as on the page.
const metricsGrid = "mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3";

// ── Placeholder content (preview only) ───────────────────────

// A product with a long name, to show it being cut short.
const longNameProduct: PopularProduct = {
  id: "preview-long-name",
  name: "Handwoven Bolgatanga Market Basket with Leather Handles, Large",
  imageSrc: "/images/landing/product-kente-top.jpg",
  views: 12480,
  clicks: 312,
};

type PreviewSectionProps = {
  title: string;
  description: string;
  children: ReactNode;
};

/** One titled section, like the preview page's own. */
function PreviewSection({ title, description, children }: PreviewSectionProps) {
  return (
    <section className={sectionStyles}>
      <h2 className={sectionTitleStyles}>{title}</h2>
      <p className={sectionDescriptionStyles}>{description}</p>
      {children}
    </section>
  );
}

export function AnalyticsPreviews() {
  // One date range for the previews, as on the page: the cards, chart,
  // products and sources below all follow the picker in 14.2.
  const [range, setRange] = useState<DateRangeKey>("30d");
  const [metricKey, setMetricKey] = useState<AnalyticsMetricKey>("storeViews");
  const periodLabel = rangeLabel(range);
  const { figures, business } = useVendorDashboard();

  return (
    <>
      {/* ── Phase 14: Analytics ─────────────────────────────── */}
      <p className={phaseHeadingStyles}>Phase 14: Analytics</p>

      <PreviewSection
        title="14.1 AnalyticsHeading"
        description="The page's 28px heading (24px on phones) and one grey line. Whatever is passed in sits on the right from 1024px."
      >
        <div className={dashboardBackground}>
          <AnalyticsHeading />
        </div>
      </PreviewSection>

      <PreviewSection
        title="14.2 AnalyticsDateRange"
        description="A 40px picker with a visible label and the exact dates it covers. The previews below follow it."
      >
        <AnalyticsDateRange value={range} onChange={setRange} className="mt-6" />
      </PreviewSection>

      <PreviewSection
        title="14.3 to 14.5 StoreViewsMetric, ProductViewsMetric, WhatsAppClicksMetric"
        description="The approved statistic card, one per figure, with the total for the chosen period."
      >
        <dl className={metricsGrid}>
          <StoreViewsMetric value={rangeTotal(figures, range, "storeViews")} note={periodLabel} />
          <ProductViewsMetric value={rangeTotal(figures, range, "productViews")} note={periodLabel} />
          <WhatsAppClicksMetric value={rangeTotal(figures, range, "whatsappClicks")} note={periodLabel} />
        </dl>
      </PreviewSection>

      <PreviewSection
        title="14.6 AnalyticsTrendChart"
        description="One green line for the chosen figure, with dates and numbers on the axes. Choose the figure, hover for the tooltip, or switch to the table."
      >
        <div className={dashboardBackground}>
          <AnalyticsTrendChart range={range} metricKey={metricKey} onMetricChange={setMetricKey} />
        </div>
        <p className={previewNoteStyles}>Showing: {metricKey}</p>
      </PreviewSection>

      <PreviewSection
        title="14.7 PopularProductRow"
        description="A 40px photo, the name (cut short when long) and the numbers lined up on the right."
      >
        <div className={`${dashboardBackground} overflow-x-auto`}>
          <table className="w-full min-w-90 rounded-xl bg-surface text-left">
            <tbody>
              {popularProducts(figures, range).slice(0, 1).map((product) => (
                <PopularProductRow key={product.id} product={product} />
              ))}
              <PopularProductRow product={longNameProduct} />
            </tbody>
          </table>
        </div>
      </PreviewSection>

      <PreviewSection
        title="14.8 PopularProductsTable"
        description="The most viewed products in the period, with right-aligned numbers."
      >
        <div className={dashboardBackground}>
          <PopularProductsTable products={popularProducts(figures, range)} periodLabel={periodLabel} />
        </div>
      </PreviewSection>

      <PreviewSection
        title="14.9 TrafficSourceItem"
        description="The source's name, its share and a bar as long as that share."
      >
        <div className={casesGrid}>
          <div className={caseStrip}>
            <p className={caseLabelStyles}>A big share</p>
            <ul role="list">
              <TrafficSourceItem label="WhatsApp" percent={38} />
            </ul>
          </div>
          <div className={caseStrip}>
            <p className={caseLabelStyles}>A small share</p>
            <ul role="list">
              <TrafficSourceItem label="Search engines" percent={4} />
            </ul>
          </div>
        </div>
      </PreviewSection>

      <PreviewSection
        title="14.10 TrafficSourcesPanel"
        description="Every source Dwadie can recognise, in a fixed order, adding up to 100%."
      >
        <div className={`${dashboardBackground} max-w-xl`}>
          <TrafficSourcesPanel sources={trafficSources(figures, range)} periodLabel={periodLabel} />
        </div>
      </PreviewSection>

      <PreviewSection
        title="14.11 AnalyticsDisclaimer"
        description="A checkout attempt is a shopper opening WhatsApp with an order: interest, not a completed sale."
      >
        <AnalyticsDisclaimer className="mt-6 max-w-3xl" />
      </PreviewSection>

      <PreviewSection
        title="14.12 AnalyticsAssembly"
        description="The real page puts all of these together, under one date range."
      >
        <ButtonLink href={`${business.dashboardPath}/analytics`} variant="outline" className="mt-6">
          Open the Analytics page
        </ButtonLink>
      </PreviewSection>
    </>
  );
}
