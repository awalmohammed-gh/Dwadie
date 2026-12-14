"use client";

// "Storefront performance" on the overview (7.19): product views and store
// visits over time, in a white card with a period picker and a key.
//
// Client Component: it can remember the chosen period itself, but on the
// overview DashboardOverview passes value and onChange, so this picker and
// the one at the top of the page always show the same period.
//
// Built from:
//   - DateRangeSelector (7.17) for the period
//   - ChartLegend (7.18) for the key
//   - PerformancePlot, the drawing itself
//
// NOTE: the "View as table" switch and PerformanceTable are no longer shown,
// so screen reader users can't reach the day by day figures (CH4). The
// figures are also no longer labelled as sample data (DA1).

import { useId, useState } from "react";
import { ChartLegend } from "@/components/dashboard/ChartLegend";
import { DateRangeSelector } from "@/components/dashboard/DateRangeSelector";
import { PerformancePlot } from "@/components/dashboard/PerformancePlot";
import {
  dateRangeOptions,
  performanceSeries,
  samplePerformance,
  type DateRangeKey,
} from "@/lib/dashboard";

type PerformanceChartProps = {
  /** The chosen period, when the parent owns it. Leave out to let the chart
      remember it itself. */
  value?: DateRangeKey;
  /** Called with the new period. Give it together with value. */
  onChange?: (range: DateRangeKey) => void;
};

// ── Styles ───────────────────────────────────────────────────

// White card, 12px corners, 1px grey edge, 20px padding.
const cardStyles = "rounded-xl border border-border bg-surface p-5";

// Heading on the left, period picker on the right; stacked on narrow phones.
const headerRow =
  "flex flex-col gap-3 min-[30rem]:flex-row min-[30rem]:items-start min-[30rem]:justify-between";

// 16px bold heading and a 13px grey line under it.
const titleStyles = "font-heading text-base font-bold text-foreground";
const descriptionStyles = "mt-0.5 text-[13px] text-muted-foreground";

// The key sits between the heading and the chart.
const legendSpacing = "mt-3.5 mb-2";

export function PerformanceChart({ value, onChange }: PerformanceChartProps) {
  const headingId = useId();

  // Used only when the parent doesn't pass value. Last 30 days at first,
  // matching the statistics cards.
  const [internalRange, setInternalRange] = useState<DateRangeKey>("30d");

  const range = value ?? internalRange;

  // Tell the parent when it owns the period; otherwise remember it here.
  function handleRangeChange(next: DateRangeKey) {
    if (onChange) {
      onChange(next);
    } else {
      setInternalRange(next);
    }
  }

  const points = samplePerformance[range];

  // e.g. "Product views and store visits, last 30 days". Read to screen
  // readers as the chart's name.
  const rangeLabel =
    dateRangeOptions.find((option) => option.key === range)?.label ?? "";
  const description = `Product views and store visits, ${rangeLabel.toLowerCase()}`;

  return (
    <section aria-labelledby={headingId} className={cardStyles}>
      <div className={headerRow}>
        <div>
          <h2 id={headingId} className={titleStyles}>
            Storefront performance
          </h2>
          <p className={descriptionStyles}>Product and store views over time.</p>
        </div>

        <DateRangeSelector value={range} onChange={handleRangeChange} />
      </div>

      <div className={legendSpacing}>
        <ChartLegend series={performanceSeries} />
      </div>

      <PerformancePlot points={points} description={description} />
    </section>
  );
}
