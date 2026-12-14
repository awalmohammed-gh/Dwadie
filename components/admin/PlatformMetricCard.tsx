import type { ReactElement } from "react";
import { MetricIcon } from "@/components/dashboard/MetricIcon";

// One platform figure on the admin overview (15.7), e.g. "24 Registered
// businesses". Server Component: no state.
//
// Must sit inside a <dl> (PlatformMetricsGrid): the label is a <dt> and
// the figure a <dd>, so screen readers hear them as a pair.
//
//   Registered businesses   [icon]   ← row 1: label and the icon tile
//   24                               ← row 2: the figure, 30px
//   3 waiting for review             ← row 3: the note

type PlatformMetricCardProps = {
  /** What the figure is, e.g. "Registered businesses". */
  label: string;
  /** The figure, already written out, e.g. "24" or "GH₵870". */
  value: string;
  /** A lucide outline icon, e.g. <Building2 />. Decorative. */
  icon: ReactElement;
  /** A short grey line under the figure. */
  note?: string;
};

// ── Styles ───────────────────────────────────────────────────

// White card, 12px corners, 1px grey edge, 20px inside. A two-column
// grid: the label takes the room, the icon its own width.
const cardStyles =
  "grid grid-cols-[1fr_auto] items-center gap-x-3 rounded-xl border border-border " +
  "bg-surface p-5";

// display: contents lets the <dt>'s two parts sit in the card's grid.
const termStyles = "contents";

// Row 1: 13px label, dark text at 80%.
const labelStyles = "col-start-1 row-start-1 text-[13px] font-medium text-foreground/80";

// Row 1, right: the 40px icon tile (the approved MetricIcon).
const iconCell = "col-start-2 row-start-1";

// Row 2: 30px bold figure. tabular-nums gives every digit the same
// width, so figures line up across cards.
const valueStyles =
  "col-span-2 row-start-2 mt-3 font-heading text-[1.875rem] font-bold leading-none " +
  "text-foreground tabular-nums";

// Row 3: 12px grey note (5.57:1 on white).
const noteStyles = "col-span-2 row-start-3 mt-2 text-xs text-muted-foreground";

export function PlatformMetricCard({ label, value, icon, note }: PlatformMetricCardProps) {
  return (
    <div className={cardStyles}>
      {/* The icon sits inside the <dt>: a <dl> allows only <dt> and <dd>
          in each group. MetricIcon hides it from screen readers. */}
      <dt className={termStyles}>
        <span className={labelStyles}>{label}</span>
        <span className={iconCell}>
          <MetricIcon icon={icon} />
        </span>
      </dt>
      <dd className={valueStyles}>{value}</dd>
      {note && <dd className={noteStyles}>{note}</dd>}
    </div>
  );
}
