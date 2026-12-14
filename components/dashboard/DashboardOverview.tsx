"use client";

import { useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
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
import { sampleBusiness, type DateRangeKey } from "@/lib/dashboard";

export function DashboardOverview() {
  const [range, setRange] = useState<DateRangeKey>("30d");

  return (
    <div className="flex flex-col gap-5">
      {/* Row 1: Greeting + Date Range + Add Product CTA */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <DashboardPageTitle
          title={`Good morning, ${sampleBusiness.ownerFirstName}`}
          description="Here's how your storefront is performing."
        />

        <div className="flex flex-wrap items-center gap-2.5">
          <DateRangeSelector value={range} onChange={setRange} />

          <Link
            href="/dashboard/products/new"
            className="inline-flex h-9.5 items-center justify-center gap-1.5 rounded-lg bg-primary px-4 text-[13px] font-semibold text-surface transition-colors hover:bg-primary-hover"
          >
            <Plus aria-hidden="true" className="size-4" />
            Add product
          </Link>
        </div>
      </div>

      {/* Row 2: Live Storefront Status Bar */}
      <StorefrontStatusBar />

      {/* Row 3: 4 KPI Metric Cards */}
      <StatisticsGrid />

      {/* Row 4: Two-Column Main Dashboard Grid */}
      <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
        {/* Left Column (2/3 width): Chart, Top Products, Recent Activity */}
        <div className="flex flex-col gap-5 lg:col-span-8">
          <PerformanceChart value={range} onChange={setRange} />
          <TopPerformingProductsPanel />
          <RecentActivityPanel />
        </div>

        {/* Right Column (1/3 width): Quick Actions, Subscription, Checklist */}
        <div className="flex flex-col gap-5 lg:col-span-4">
          <QuickActionsPanel />
          <SubscriptionStatusCard />
          <StorefrontChecklistCard />
        </div>
      </div>
    </div>
  );
}
