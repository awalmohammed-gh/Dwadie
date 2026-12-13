import { DashboardPageTitle } from "@/components/dashboard/DashboardPageTitle";
import { PerformanceChart } from "@/components/dashboard/PerformanceChart";
import { QuickActionsPanel } from "@/components/dashboard/QuickActionsPanel";
import { RecentActivityPanel } from "@/components/dashboard/RecentActivityPanel";
import { StatisticsGrid } from "@/components/dashboard/StatisticsGrid";
import { SubscriptionStatusCard } from "@/components/dashboard/SubscriptionStatusCard";

// The dashboard's Overview page content (7.26). Only puts the approved
// dashboard pieces in order; it adds nothing of its own (DO1).
// Server Component: no state. The chart inside runs in the browser.
//
//   phones and tablets → everything in one column
//   1024px+            → two rows of a wide card (two thirds) and a narrow one (one third):
//                          chart            | quick actions
//                          recent activity  | subscription

// ── Styles ───────────────────────────────────────────────────

// 24px between the title, the figures and each row of cards.
const pageStack = "flex flex-col gap-6";

// One column, then three columns from 1024px, 24px apart.
const cardRow = "grid grid-cols-1 gap-6 lg:grid-cols-3";

// The wide card in each row takes two of the three columns.
const wideCard = "lg:col-span-2";

// The narrow cards don't stretch to the wide card's height.
const narrowCard = "lg:self-start";

export function DashboardOverview() {
  return (
    <div className={pageStack}>
      <DashboardPageTitle
        title="Overview"
        description="Here's how your business is performing."
      />

      <StatisticsGrid />

      <div className={cardRow}>
        <div className={wideCard}>
          <PerformanceChart />
        </div>
        <div className={narrowCard}>
          <QuickActionsPanel />
        </div>
      </div>

      <div className={cardRow}>
        <div className={wideCard}>
          <RecentActivityPanel />
        </div>
        <div className={narrowCard}>
          <SubscriptionStatusCard />
        </div>
      </div>
    </div>
  );
}
