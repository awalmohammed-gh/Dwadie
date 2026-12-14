import type { ReactElement } from "react";
import { MetricIcon } from "@/components/dashboard/MetricIcon";
import { formatCount } from "@/lib/dashboard";

type StatisticsCardProps = {
  /** What the figure is, e.g. "Product views". */
  label: string;
  /** The figure itself. Shown with thousands commas. */
  value: number;
  /** A lucide outline icon for the green tile, e.g. <Eye />. */
  icon: ReactElement;
  /** Optional small grey line under the label, e.g. "Last 30 days". */
  note?: string;
};

export function StatisticsCard({
  label,
  value,
  icon,
  note,
}: StatisticsCardProps) {
  return (
    <div className="grid grid-cols-[auto_1fr] items-start gap-x-3.5 rounded-xl border border-border bg-surface p-4 sm:px-5 sm:py-4.5">
      <dt className="contents">
        <span className="col-start-1 row-span-3 row-start-1 pt-0.5">
          <MetricIcon icon={icon} />
        </span>
        <span className="col-start-2 row-start-2 mt-1.5 text-[13px] font-medium leading-snug text-foreground/80">
          {label}
        </span>
      </dt>
      <dd className="col-start-2 row-start-1 font-heading text-2xl font-bold leading-none text-foreground tabular-nums sm:text-[1.65rem]">
        {formatCount(value)}
      </dd>
      {note && (
        <dd className="col-start-2 row-start-3 mt-0.5 text-xs text-muted-foreground">
          {note}
        </dd>
      )}
    </div>
  );
}
