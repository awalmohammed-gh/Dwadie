"use client";

// The dashboard's Overview page content (7.26). Puts the dashboard pieces in
// order, plus the greeting row with the period picker and "Add product".
//
// Client Component: it holds the chosen period, so the picker at the top
// and the one on the chart always show the same period.
//
//   phones and tablets → everything in one column
//   1024px+            → a wide column (8 of 12) and a narrow one (4 of 12):
//                          chart                | quick actions
//                          best day and product | subscription
//                          top products         | storefront checklist
//                          recent activity      |

import { useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { BestDayAndProductCard } from "@/components/dashboard/BestDayAndProductCard";
import { DashboardPageTitle } from "@/components/dashboard/DashboardPageTitle";
import { DateRangeSelector } from "@/components/dashboard/DateRangeSelector";
import { PerformanceChart } from "@/components/dashboard/PerformanceChart";
import { QuickActionsPanel } from "@/components/dashboard/QuickActionsPanel";
import { RecentActivityPanel } from "@/components/dashboard/RecentActivityPanel";
import { StatisticsGrid } from "@/components/dashboard/StatisticsGrid";
import { StorefrontChecklistCard } from "@/components/dashboard/StorefrontChecklistCard";
import { StorefrontStatusBar } from "@/components/dashboard/StorefrontStatusBar";
import { SubscriptionStatusCard } from "@/components/dashboard/SubscriptionStatusCard";
import { TopPerformingProductsPanel } from "@/components/dashboard/TopPerformingProductsPanel";
import { useTimeOfDayGreeting } from "@/components/dashboard/useTimeOfDayGreeting";
import { sampleBusiness, type DateRangeKey } from "@/lib/dashboard";
import type { StorePictures } from "@/lib/types";

// ── Styles ───────────────────────────────────────────────────

// 20px between the greeting row, the status bar, the figures and the columns.
const pageStack = "flex flex-col gap-5";

// Greeting on the left, controls on the right; stacked below 640px.
const greetingRow =
  "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between";

// The period picker and "Add product", 10px apart.
const greetingControls = "flex flex-wrap items-center gap-2.5";

// "Add product": 38px tall, solid dark green, the same height as the picker.
const addProductStyles =
  "inline-flex h-9.5 items-center justify-center gap-1.5 rounded-lg bg-primary px-4 " +
  "text-[13px] font-semibold text-surface transition-colors hover:bg-primary-hover";

// One column, then 12 columns from 1024px, 20px apart. items-start: each
// column is only as tall as its own cards.
const columnsGrid = "grid grid-cols-1 items-start gap-5 lg:grid-cols-12";

// The wide column takes 8 of the 12, the narrow one the other 4.
const wideColumn = "flex flex-col gap-5 lg:col-span-8";
const narrowColumn = "flex flex-col gap-5 lg:col-span-4";

type DashboardOverviewProps = {
  /** The store's logo and cover the page was built with (17.18). */
  builtPictures: StorePictures;
};

export function DashboardOverview({ builtPictures }: DashboardOverviewProps) {
  // Last 30 days at first, matching the statistics cards.
  const [range, setRange] = useState<DateRangeKey>("30d");

  // "Good morning", "Good afternoon" or "Good evening" from the vendor's
  // clock; "Hello" until the page is running in the browser.
  const greeting = useTimeOfDayGreeting();

  return (
    <div className={pageStack}>
      {/* Row 1: greeting, period picker and "Add product" */}
      <div className={greetingRow}>
        <DashboardPageTitle
          title={`${greeting}, ${sampleBusiness.ownerFirstName}`}
          description="Here's how your storefront is performing."
        />

        <div className={greetingControls}>
          <DateRangeSelector value={range} onChange={setRange} />

          <Link href="/dashboard/products/new" className={addProductStyles}>
            <Plus aria-hidden="true" className="size-4" />
            Add product
          </Link>
        </div>
      </div>

      {/* Row 2: "Your storefront is live" with the store link */}
      <StorefrontStatusBar />

      {/* Row 3: the four figure cards */}
      <StatisticsGrid />

      {/* Row 4: the two columns */}
      <div className={columnsGrid}>
        <div className={wideColumn}>
          <PerformanceChart value={range} onChange={setRange} />
          <BestDayAndProductCard />
          <TopPerformingProductsPanel />
          <RecentActivityPanel />
        </div>

        <div className={narrowColumn}>
          <QuickActionsPanel />
          <SubscriptionStatusCard />
          <StorefrontChecklistCard builtPictures={builtPictures} />
        </div>
      </div>
    </div>
  );
}
