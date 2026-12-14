import { Banknote, Building2, CreditCard } from "lucide-react";
import { PlatformMetricCard } from "@/components/admin/PlatformMetricCard";
import { formatCount } from "@/lib/dashboard";
import { formatRevenue, type PlatformMetrics } from "@/lib/admin";

// The three platform figures at the top of the admin overview (15.8):
// registered businesses, active subscriptions and platform revenue.
// Server Component: no state.
//
// One column on phones, three side by side from 640px.

type PlatformMetricsGridProps = {
  metrics: PlatformMetrics;
  /** For layout only (outer spacing). */
  className?: string;
};

const gridStyles = "grid grid-cols-1 gap-4 sm:grid-cols-3";

/** "1 waiting for review" or "3 waiting for review". */
function waitingNote(count: number): string {
  if (count === 1) {
    return "1 waiting for review";
  }
  return `${formatCount(count)} waiting for review`;
}

export function PlatformMetricsGrid({ metrics, className }: PlatformMetricsGridProps) {
  const classes = [gridStyles, className].filter(Boolean).join(" ");

  return (
    <dl className={classes}>
      <PlatformMetricCard
        label="Registered businesses"
        value={formatCount(metrics.registeredBusinesses)}
        icon={<Building2 />}
        note={waitingNote(metrics.pendingReview)}
      />
      <PlatformMetricCard
        label="Active subscriptions"
        value={formatCount(metrics.activeSubscriptions)}
        icon={<CreditCard />}
        note="Paid plans that haven't expired"
      />
      {/* ADM8: the monthly value of those paid plans, a yearly plan
          counting as a twelfth of its price. */}
      <PlatformMetricCard
        label="Platform revenue"
        value={formatRevenue(metrics.monthlyRevenue)}
        icon={<Banknote />}
        note="Per month, from active paid plans"
      />
    </dl>
  );
}
