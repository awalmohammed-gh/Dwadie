"use client";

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
  /** Optional controlled period (synced with the top overview dropdown). */
  value?: DateRangeKey;
  onChange?: (range: DateRangeKey) => void;
};

export function PerformanceChart({ value, onChange }: PerformanceChartProps) {
  const headingId = useId();
  const [internalRange, setInternalRange] = useState<DateRangeKey>("30d");

  const range = value ?? internalRange;
  function handleRangeChange(next: DateRangeKey) {
    if (onChange) {
      onChange(next);
    } else {
      setInternalRange(next);
    }
  }

  const points = samplePerformance[range];
  const rangeLabel =
    dateRangeOptions.find((option) => option.key === range)?.label ?? "";
  const description = `Product views and store visits, ${rangeLabel.toLowerCase()}`;

  return (
    <section
      aria-labelledby={headingId}
      className="rounded-xl border border-border bg-surface p-5"
    >
      <div className="flex flex-col gap-3 min-[30rem]:flex-row min-[30rem]:items-start min-[30rem]:justify-between">
        <div>
          <h2
            id={headingId}
            className="font-heading text-base font-bold text-foreground"
          >
            Storefront performance
          </h2>
          <p className="mt-0.5 text-[13px] text-muted-foreground">
            Product and store views over time.
          </p>
        </div>

        <DateRangeSelector value={range} onChange={handleRangeChange} />
      </div>

      <div className="mt-3.5 mb-2">
        <ChartLegend series={performanceSeries} />
      </div>

      <PerformancePlot points={points} description={description} />
    </section>
  );
}
