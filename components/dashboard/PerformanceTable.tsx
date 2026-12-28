import { formatCount, performanceSeries } from "@/lib/dashboard";
import type { PerformancePoint } from "@/lib/shop-figures";

// The chart's figures as a table (part of 7.19), for anyone who prefers
// numbers, can't see the bars, or is using a screen reader (CH4).
// Server Component: no state. Shown in place of the chart by PerformanceChart.

type PerformanceTableProps = {
  points: PerformancePoint[];
  /** Names the table, e.g. "Product views and store visits, last 30 days". */
  caption: string;
};

// ── Styles ───────────────────────────────────────────────────

// The same 220px as the chart (PerformancePlot's plotHeight), so the card
// doesn't change height when switching. Longer tables scroll inside it (CH7).
// If the chart's height changes, change this too.
const scrollArea = "h-55 overflow-y-auto rounded-lg border border-border";

const tableStyles = "w-full border-collapse text-left text-sm";

// The header row stays at the top while the rows scroll under it.
const headerCellStyles =
  "sticky top-0 bg-muted px-3 py-2 text-xs font-semibold text-foreground";

const cellStyles = "border-t border-border px-3 py-2 text-foreground";

// Figures line up on the right, every digit the same width.
const numberCellStyles = "text-right tabular-nums";

export function PerformanceTable({ points, caption }: PerformanceTableProps) {
  return (
    // tabIndex and the region name let keyboard users focus the box and
    // scroll it with the arrow keys.
    <div tabIndex={0} role="region" aria-label={caption} className={scrollArea}>
      <table className={tableStyles}>
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            <th scope="col" className={headerCellStyles}>
              Date
            </th>
            {performanceSeries.map((series) => (
              <th
                key={series.key}
                scope="col"
                className={`${headerCellStyles} ${numberCellStyles}`}
              >
                {series.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {points.map((point) => (
            <tr key={point.fullLabel}>
              <th scope="row" className={`${cellStyles} font-normal`}>
                {point.fullLabel}
              </th>
              {performanceSeries.map((series) => (
                <td key={series.key} className={`${cellStyles} ${numberCellStyles}`}>
                  {formatCount(point[series.key])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
