import { Eye } from "lucide-react";
import { StatisticsCard } from "@/components/dashboard/StatisticsCard";

// How many times product pages were opened in the chosen period (14.4): the
// approved statistic card (7.15) with an eye icon, labelled "Product
// views".
//
// Must sit inside a <dl>, as the statistic card needs (SM3).
//
// Server Component: no state.

type ProductViewsMetricProps = {
  /** The total for the chosen period. */
  value: number;
  /** The period, e.g. "Last 30 days". */
  note: string;
};

export function ProductViewsMetric({ value, note }: ProductViewsMetricProps) {
  return <StatisticsCard label="Product views" value={value} icon={<Eye />} note={note} />;
}
