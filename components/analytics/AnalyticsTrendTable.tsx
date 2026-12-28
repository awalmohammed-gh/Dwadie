import { formatCount } from "@/lib/dashboard";
import type { AnalyticsMetricKey } from "@/lib/analytics";
import type { AnalyticsPoint } from "@/lib/shop-figures";

// The trend chart's figures as a table (part of 14.6): every day (or
// week) and its number, for anyone who can't or would rather not read the
// line. The same 240px tall as the drawing, scrolling inside, so the card
// doesn't jump when switching. Newest first.
//
// Server Component: no state.

type AnalyticsTrendTableProps = {
  points: AnalyticsPoint[];
  metricKey: AnalyticsMetricKey;
  /** The figure's name, the number column's heading. */
  metricLabel: string;
  /** Read as the table's name, e.g. "Storefront views, last 30 days". */
  caption: string;
};

// ── Styles ───────────────────────────────────────────────────

// 240px tall, scrolling inside; focusable so the keyboard can scroll it.
const scrollBox = "h-60 overflow-y-auto rounded-lg border border-border";

const tableStyles = "w-full border-collapse text-left text-[13px]";

// The heading row stays at the top while scrolling.
const headCellStyles =
  "sticky top-0 bg-muted px-3 py-2 text-xs font-semibold text-muted-foreground";
const numberHeadStyles = `${headCellStyles} text-right`;

const rowStyles = "border-t border-border";
const cellStyles = "px-3 py-2 text-foreground";
const numberCellStyles = "px-3 py-2 text-right font-medium text-foreground tabular-nums";

export function AnalyticsTrendTable({ points, metricKey, metricLabel, caption }: AnalyticsTrendTableProps) {
  // Newest first, without changing the list passed in.
  const newestFirst = [...points].reverse();

  return (
    // tabIndex 0 and a name: a scrolling area the keyboard can reach.
    <div tabIndex={0} role="region" aria-label={caption} className={scrollBox}>
      <table className={tableStyles}>
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            <th scope="col" className={headCellStyles}>
              Date
            </th>
            <th scope="col" className={numberHeadStyles}>
              {metricLabel}
            </th>
          </tr>
        </thead>
        <tbody>
          {newestFirst.map((point) => (
            <tr key={point.label} className={rowStyles}>
              <th scope="row" className={`${cellStyles} font-normal`}>
                {point.fullLabel}
              </th>
              <td className={numberCellStyles}>{formatCount(point[metricKey])}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
