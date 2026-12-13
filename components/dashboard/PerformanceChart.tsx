"use client";

// "Storefront performance" on the overview (7.19): store views and product
// views over time, in a white card with a period picker, a key, and a
// switch between the chart and a table of the same figures.
//
// Client Component: it remembers the chosen period and whether the table
// is showing.
//
// Built from:
//   - DateRangeSelector (7.17) for the period
//   - ChartLegend (7.18) for the key
//   - PerformancePlot, the drawing itself
//   - PerformanceTable, the same figures as a table (CH4)

import { useId, useState } from "react";
import { ChartLine, Table2 } from "lucide-react";
import { ChartLegend } from "@/components/dashboard/ChartLegend";
import { DateRangeSelector } from "@/components/dashboard/DateRangeSelector";
import { PerformancePlot } from "@/components/dashboard/PerformancePlot";
import { PerformanceTable } from "@/components/dashboard/PerformanceTable";
import {
  dateRangeOptions,
  performanceSeries,
  samplePerformance,
  type DateRangeKey,
} from "@/lib/dashboard";

// ── Styles ───────────────────────────────────────────────────

// White card, 12px corners, 1px grey edge, 20px padding: the same as the
// statistics cards.
const cardStyles = "rounded-xl border border-border bg-surface p-5";

// Heading on the left, period picker on the right; stacked on narrow phones.
const headerRow =
  "flex flex-col gap-3 min-[30rem]:flex-row min-[30rem]:items-start min-[30rem]:justify-between";

const titleStyles = "font-heading text-base font-semibold text-foreground";
const descriptionStyles = "mt-0.5 text-[0.8125rem] text-muted-foreground";

// The key sits between the heading and the chart.
const legendSpacing = "mt-4 mb-2";

// Under the chart: the sample-data note on the left, the switch on the right.
const footerRow = "mt-3 flex flex-wrap items-center justify-between gap-2";

const sampleNoteStyles = "text-xs text-muted-foreground";

// A text button with an icon. 44px tall for touch; dark green text,
// underlined on hover (CH7).
const switchButtonStyles =
  "inline-flex min-h-11 items-center gap-1.5 rounded-control px-2 text-sm font-semibold " +
  "text-primary underline-offset-4 hover:underline [&_svg]:size-4";

export function PerformanceChart() {
  const headingId = useId();

  // Last 30 days at first, matching the statistics cards above.
  const [range, setRange] = useState<DateRangeKey>("30d");
  const [showTable, setShowTable] = useState(false);

  const points = samplePerformance[range];

  // e.g. "Store views and product views, last 30 days".
  const rangeLabel = dateRangeOptions.find((option) => option.key === range)?.label ?? "";
  const description = `Store views and product views, ${rangeLabel.toLowerCase()}`;

  // What shows in the card, and what the switch offers instead.
  let figures = <PerformancePlot points={points} description={description} />;
  let switchLabel = "View as table";
  let switchIcon = <Table2 aria-hidden="true" />;

  if (showTable) {
    figures = <PerformanceTable points={points} caption={description} />;
    switchLabel = "View as chart";
    switchIcon = <ChartLine aria-hidden="true" />;
  }

  return (
    <section aria-labelledby={headingId} className={cardStyles}>
      <div className={headerRow}>
        <div>
          <h2 id={headingId} className={titleStyles}>
            Storefront performance
          </h2>
          <p className={descriptionStyles}>How many people visited your store and products</p>
        </div>

        <DateRangeSelector value={range} onChange={setRange} />
      </div>

      <div className={legendSpacing}>
        <ChartLegend series={performanceSeries} />
      </div>

      {figures}

      <div className={footerRow}>
        {/* The figures are invented for now; the chart says so itself (DA1). */}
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
