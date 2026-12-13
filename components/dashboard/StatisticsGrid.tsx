import type { ReactElement } from "react";
import { Eye, MessageCircle, Package, Store } from "lucide-react";
import { StatisticsCard } from "@/components/dashboard/StatisticsCard";
import { sampleStatistics, type StatisticKey } from "@/lib/dashboard";

// The row of key figure cards at the top of the overview (7.16).
// Server Component: no state.

// One icon per figure (SM1).
const statisticIcons: Record<StatisticKey, ReactElement> = {
  products: <Package />,
  productViews: <Eye />,
  storeViews: <Store />,
  whatsappClicks: <MessageCircle />,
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
  return (
    <dl className={gridStyles}>
      {sampleStatistics.map((statistic) => (
        <StatisticsCard
          key={statistic.key}
          label={statistic.label}
          value={statistic.value}
          icon={statisticIcons[statistic.key]}
          note={statistic.note}
        />
      ))}
    </dl>
  );
}
