import { Store } from "lucide-react";
import { StatisticsCard } from "@/components/dashboard/StatisticsCard";

// How many times the store page was opened in the chosen period (14.3): the
// approved statistic card (7.15) with a shop icon, labelled "Storefront
// views".
//
// Must sit inside a <dl>, as the statistic card needs (SM3).
//
// Server Component: no state.

type StoreViewsMetricProps = {
  /** The total for the chosen period. */
  value: number;
  /** The period, e.g. "Last 30 days". */
  note: string;
};

export function StoreViewsMetric({ value, note }: StoreViewsMetricProps) {
  return <StatisticsCard label="Storefront views" value={value} icon={<Store />} note={note} />;
}
