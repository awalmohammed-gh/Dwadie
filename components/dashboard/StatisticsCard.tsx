import type { ReactElement } from "react";
import { MetricIcon } from "@/components/dashboard/MetricIcon";
import { formatCount } from "@/lib/dashboard";

// One key figure on the dashboard (7.15), e.g. "5,810 Product views".
// Server Component: no state.
//
// Must sit inside a <dl> (StatisticsGrid): the label is a <dt> and the
// number a <dd>, so screen readers hear them as a pair (SM3).
//
// Layout: the icon tile on the left, and beside it, top to bottom, the
// figure, the label and the note. In the code the label comes first, as a
// <dl> needs, so the grid places each part in its row:
//
//   [icon] | 5,810          ← row 1: the figure
//          | Product views  ← row 2: the label
//          | Last 30 days   ← row 3: the note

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

// ── Styles ───────────────────────────────────────────────────

// White card, 12px corners, 1px grey edge. A two-column grid: the icon's own
// width, then the rest; 14px between the columns. 16px padding on phones;
// from 640px 20px at the sides and 18px top and bottom (SM4).
const cardStyles =
  "grid grid-cols-[auto_1fr] items-start gap-x-3.5 rounded-xl border border-border " +
  "bg-surface p-4 sm:px-5 sm:py-4.5";

// display: contents lets the <dt>'s two parts sit in the card's grid
// directly, as if the <dt> box weren't there.
const termStyles = "contents";

// The icon tile: left column, across all three rows, 2px down to line up
// with the figure.
const iconCell = "col-start-1 row-span-3 row-start-1 pt-0.5";

// Row 2: 13px label, dark text at 80%.
const labelStyles =
  "col-start-2 row-start-2 mt-1.5 text-[13px] font-medium leading-snug text-foreground/80";

// Row 1: 24px bold figure, 26.4px from 640px. tabular-nums gives every digit
// the same width, so figures line up across cards.
const valueStyles =
  "col-start-2 row-start-1 font-heading text-2xl font-bold leading-none " +
  "text-foreground tabular-nums sm:text-[1.65rem]";

// Row 3: 12px grey note.
const noteStyles = "col-start-2 row-start-3 mt-0.5 text-xs text-muted-foreground";

export function StatisticsCard({
  label,
  value,
  icon,
  note,
}: StatisticsCardProps) {
  return (
    <div className={cardStyles}>
      {/* The icon sits inside the <dt>: a <dl> allows only <dt> and <dd>
          in each group. It is hidden from screen readers. */}
      <dt className={termStyles}>
        <span className={iconCell}>
          <MetricIcon icon={icon} />
        </span>
        <span className={labelStyles}>{label}</span>
      </dt>
      <dd className={valueStyles}>{formatCount(value)}</dd>
      {note && <dd className={noteStyles}>{note}</dd>}
    </div>
  );
}
