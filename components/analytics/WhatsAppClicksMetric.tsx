import { MessageCircle } from "lucide-react";
import { StatisticsCard } from "@/components/dashboard/StatisticsCard";

// How many times shoppers pressed "Send order on WhatsApp" in the chosen
// period (14.5): the approved statistic card (7.15) with a chat icon,
// labelled "WhatsApp checkout attempts". An attempt opens WhatsApp; it
// isn't a sale (14.11).
//
// Must sit inside a <dl>, as the statistic card needs (SM3).
//
// Server Component: no state.

type WhatsAppClicksMetricProps = {
  /** The total for the chosen period. */
  value: number;
  /** The period, e.g. "Last 30 days". */
  note: string;
};

export function WhatsAppClicksMetric({ value, note }: WhatsAppClicksMetricProps) {
  return <StatisticsCard label="WhatsApp checkout attempts" value={value} icon={<MessageCircle />} note={note} />;
}
