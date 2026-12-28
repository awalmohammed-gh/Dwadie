"use client";

import { useId, useState } from "react";
import { ChartLine, Table2 } from "lucide-react";
import { AnalyticsTrendPlot } from "@/components/analytics/AnalyticsTrendPlot";
import { AnalyticsTrendTable } from "@/components/analytics/AnalyticsTrendTable";
import { useVendorDashboard } from "@/components/dashboard/VendorDashboardProvider";
import {
  analyticsMetrics,
  findMetric,
  rangeLabel,
  type AnalyticsMetricKey,
} from "@/lib/analytics";
import type { DateRangeKey } from "@/lib/dashboard";
import { analyticsPoints } from "@/lib/shop-figures";

// One figure over time (14.6): a white card with the figure's name as its
// heading, a switch to choose which figure to show (storefront views,
// product views or WhatsApp checkout attempts), and the green line (with
// its dates and numbers on the axes) for the page's date range (14.2).
// Under it, a switch between the line and a table of the same figures.
//
// The figure shown is the vendor's to change ("editable"); the period
// comes from the page, so the cards, chart, products and sources always
// cover the same days.
//
// Client Component: it remembers whether the table is showing. The page
// keeps the figure and the period.

type AnalyticsTrendChartProps = {
  range: DateRangeKey;
  metricKey: AnalyticsMetricKey;
  onMetricChange: (key: AnalyticsMetricKey) => void;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// White card, 12px corners, light edge, 24px inside on laptops, 20px on
// phones.
const cardStyles = "rounded-xl border border-border bg-surface p-5 sm:p-6";

// 18px heading and a 13px grey line.
const titleStyles = "font-heading text-lg font-semibold text-foreground";
const descriptionStyles = "mt-0.5 text-[13px] text-muted-foreground";

// The figure switch, 16px under the heading: a grey track holding three
// parts that wrap on narrow phones.
const switchStyles = "mt-4 inline-flex flex-wrap gap-1 rounded-xl bg-muted p-1";
const optionBaseStyles =
  "inline-flex min-h-8 cursor-pointer items-center rounded-lg px-3 text-[13px] font-semibold " +
  "transition-colors duration-150 has-[:focus-visible]:outline-2 " +
  "has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary";
const chosenOptionStyles = "bg-surface text-foreground shadow-sm";
const otherOptionStyles = "text-muted-foreground hover:text-foreground";

// The drawing or table, 20px under the switch.
const figuresSpacing = "mt-5";

// Under the chart: the sample note on the left, the view switch on the
// right; they stack when the card is too narrow.
const footerRow = "mt-3 flex flex-wrap items-center justify-between gap-2";
const sampleNoteStyles = "text-xs text-muted-foreground";

// A text button with an icon, 44px tall for touch, as on the overview.
const viewSwitchStyles =
  "inline-flex min-h-11 items-center gap-1.5 rounded-control px-2 text-[13px] font-semibold " +
  "text-primary underline-offset-4 hover:underline [&_svg]:size-4";

export function AnalyticsTrendChart({
  range,
  metricKey,
  onMetricChange,
  className,
}: AnalyticsTrendChartProps) {
  const headingId = useId();
  const switchName = useId();
  const [showTable, setShowTable] = useState(false);
  const { figures: shopFigures } = useVendorDashboard();

  const metric = findMetric(metricKey);
  const points = analyticsPoints(shopFigures, range);

  // e.g. "Storefront views, last 30 days": the drawing's and table's name.
  const description = `${metric.label}, ${rangeLabel(range).toLowerCase()}`;

  let figures = (
    <AnalyticsTrendPlot
      points={points}
      metricKey={metricKey}
      unit={metric.unit}
      description={description}
    />
  );
  let viewSwitchLabel = "View as table";
  let viewSwitchIcon = <Table2 aria-hidden="true" />;
  if (showTable) {
    figures = (
      <AnalyticsTrendTable
        points={points}
        metricKey={metricKey}
        metricLabel={metric.label}
        caption={description}
      />
    );
    viewSwitchLabel = "View as chart";
    viewSwitchIcon = <ChartLine aria-hidden="true" />;
  }

  // The 90 day view groups the days into weeks.
  let periodNote = `Per day, ${rangeLabel(range).toLowerCase()}.`;
  if (range === "90d") {
    periodNote = "Per week, last 90 days.";
  }

  const cardClasses = [cardStyles, className].filter(Boolean).join(" ");

  return (
    <section aria-labelledby={headingId} className={cardClasses}>
      <h2 id={headingId} className={titleStyles}>
        {metric.label} over time
      </h2>
      <p className={descriptionStyles}>{periodNote}</p>

      {/* Radio buttons underneath: arrow keys move between the figures. */}
      <fieldset>
        <legend className="sr-only">Figure to show</legend>
        <div className={switchStyles}>
          {analyticsMetrics.map((option) => {
            const isChosen = option.key === metricKey;
            let stateStyles = otherOptionStyles;
            if (isChosen) {
              stateStyles = chosenOptionStyles;
            }
            return (
              <label key={option.key} className={`${optionBaseStyles} ${stateStyles}`}>
                <input
                  type="radio"
                  name={switchName}
                  value={option.key}
                  checked={isChosen}
                  onChange={() => onMetricChange(option.key)}
                  className="sr-only"
                />
                {option.label}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className={figuresSpacing}>{figures}</div>

      <div className={footerRow}>
        {/* The figures are invented for now (AN2). Remove with the backend. */}
        <p className={sampleNoteStyles}>Sample data for illustration.</p>
        <button
          type="button"
          onClick={() => setShowTable(!showTable)}
          className={viewSwitchStyles}
        >
          {viewSwitchIcon}
          {viewSwitchLabel}
        </button>
      </div>
    </section>
  );
}
