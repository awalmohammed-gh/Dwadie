"use client";

// "Storefront performance" on the overview (7.19, bars since 18.7): product
// views and store visits over time, in a white card with a period picker, a key, and a
// switch between the chart and a table of the same figures.
//
// Client Component: it remembers whether the table is showing. It can
// remember the chosen period itself too, but on the overview
// DashboardOverview passes value and onChange, so this picker and the one
// at the top of the page always show the same period.
//
// Built from:
//   - DateRangeSelector (7.17) for the period
//   - ChartLegend (7.18) for the key
//   - PerformancePlot, the drawing itself
//   - PerformanceTable, the same figures as a table (CH4)

import { useId, useState } from "react";
import { ChartColumn, Table2 } from "lucide-react";
import { ChartLegend } from "@/components/dashboard/ChartLegend";
import { DateRangeSelector } from "@/components/dashboard/DateRangeSelector";
import { PerformancePlot } from "@/components/dashboard/PerformancePlot";
import { PerformanceTable } from "@/components/dashboard/PerformanceTable";
import { useVendorDashboard } from "@/components/dashboard/VendorDashboardProvider";
import { dateRangeOptions, performanceSeries, type DateRangeKey } from "@/lib/dashboard";
import { performanceBarPeriods, performancePoints } from "@/lib/shop-figures";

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

// Under the chart: the sample-data note on the left, the switch on the right.
// They stack if the card is too narrow for both.
const footerRow = "mt-3 flex flex-wrap items-center justify-between gap-2";

// 12px grey note.
const sampleNoteStyles = "text-xs text-muted-foreground";

// A text button with an icon. 44px tall for touch; dark green text,
// underlined on hover (CH7). 13px, like the card's other small text.
const switchButtonStyles =
  "inline-flex min-h-11 items-center gap-1.5 rounded-control px-2 text-[13px] font-semibold " +
  "text-primary underline-offset-4 hover:underline [&_svg]:size-4";

export function PerformanceChart({ value, onChange }: PerformanceChartProps) {
  const headingId = useId();
  const { figures: shopFigures } = useVendorDashboard();

  // Used only when the parent doesn't pass value. Last 30 days at first,
  // matching the statistics cards.
  const [internalRange, setInternalRange] = useState<DateRangeKey>("30d");

  // Chart first; the switch under it shows the table instead.
  const [showTable, setShowTable] = useState(false);

  const range = value ?? internalRange;

  // Tell the parent when it owns the period; otherwise remember it here.
  function handleRangeChange(next: DateRangeKey) {
    if (onChange) {
      onChange(next);
    } else {
      setInternalRange(next);
    }
  }

  const points = performancePoints(shopFigures, range);

  // e.g. "Product views and store visits, last 30 days". Read to screen
  // readers as the chart's name, and as the table's caption.
  const rangeLabel =
    dateRangeOptions.find((option) => option.key === range)?.label ?? "";
  const description = `Product views and store visits, ${rangeLabel.toLowerCase()}`;

  // What shows in the card, and what the switch offers instead.
  let figures = <PerformancePlot points={points} description={description} />;
  let switchLabel = "View as table";
  let switchIcon = <Table2 aria-hidden="true" />;

  if (showTable) {
    figures = <PerformanceTable points={points} caption={description} />;
    switchLabel = "View as chart";
    switchIcon = <ChartColumn aria-hidden="true" />;
  }

  return (
    <section aria-labelledby={headingId} className={cardStyles}>
      <div className={headerRow}>
        <div>
          <h2 id={headingId} className={titleStyles}>
            Storefront performance
          </h2>
          <p className={descriptionStyles}>
            Product views and store visits, {performanceBarPeriods[range]}.
          </p>
        </div>

        <DateRangeSelector value={range} onChange={handleRangeChange} />
      </div>

      <div className={legendSpacing}>
        <ChartLegend series={performanceSeries} />
      </div>

      {figures}

      <div className={footerRow}>
        {/* The figures are invented for now; the chart says so itself (DA1).
            Remove this once the numbers come from the backend. */}
        <p className={sampleNoteStyles}>Sample data for illustration.</p>

        <button
          type="button"
          onClick={() => setShowTable(!showTable)}
          className={switchButtonStyles}
        >
          {switchIcon}
          {switchLabel}
        </button>
      </div>
    </section>
  );
}
