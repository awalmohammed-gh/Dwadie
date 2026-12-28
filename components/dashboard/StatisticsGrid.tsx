"use client";

import type { ReactElement } from "react";
import { Eye, MessageCircle, Package, Store } from "lucide-react";
import { StatisticsCard } from "@/components/dashboard/StatisticsCard";
import { useVendorDashboard } from "@/components/dashboard/VendorDashboardProvider";
import { useLiveProductCount } from "@/components/products/useVendorProducts";
import { rangeTotal } from "@/lib/analytics";

// The row of key figure cards at the top of the overview (7.16).
//
// Client Component: the open shop's figures reach it through React context.

type Statistic = {
  label: string;
  value: number;
  icon: ReactElement;
  /** Small grey line under the label, e.g. the period it covers. */
  note?: string;
};

// ── Styles ───────────────────────────────────────────────────

// Columns (SM5), with 16px between cards:
//   below 352px → 1 column (very narrow phones)
//   352px+      → 2 columns (phones and tablets)
//   1024px+     → 4 columns (laptops)
// A <dl>: each card is a label and its figure (SM3).
const gridStyles =
  "grid grid-cols-1 gap-4 min-[22rem]:grid-cols-2 lg:grid-cols-4";

export function StatisticsGrid() {
  const { figures } = useVendorDashboard();
  const liveProductCount = useLiveProductCount();

  // The four figures (SM1). "Live products" has no note: it is a count right
  // now, not a total over a period.
  const last30Days = "Last 30 days";
  const statistics: Statistic[] = [
    { label: "Live products", value: liveProductCount, icon: <Package /> },
    {
      label: "Product views",
      value: rangeTotal(figures, "30d", "productViews"),
      icon: <Eye />,
      note: last30Days,
    },
    {
      label: "Store visits",
      value: rangeTotal(figures, "30d", "storeViews"),
      icon: <Store />,
      note: last30Days,
    },
    {
      label: "WhatsApp clicks",
      value: rangeTotal(figures, "30d", "whatsappClicks"),
      icon: <MessageCircle />,
      note: last30Days,
    },
  ];

  return (
    <dl className={gridStyles}>
      {statistics.map((statistic) => (
        <StatisticsCard key={statistic.label} {...statistic} />
      ))}
    </dl>
  );
}
