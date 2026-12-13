import type { ReactElement } from "react";
import { MetricIcon } from "@/components/dashboard/MetricIcon";
import { formatCount } from "@/lib/dashboard";

// One key figure on the dashboard (7.15), e.g. "Product views 5,810".
// Server Component: no state.
//
// Must sit inside a <dl> (StatisticsGrid): the label is a <dt> and the
// number a <dd>, so screen readers hear them as a pair (SM3).

type StatisticsCardProps = {
  /** What the figure is, e.g. "Product views". */
  label: string;
  /** The figure itself. Shown with thousands commas. */
  value: number;
  /** A lucide outline icon for the green tile, e.g. <Eye />. */
  icon: ReactElement;
  /** Optional small grey line under the figure, e.g. "Last 30 days". */
  note?: string;
};

// ── Styles ───────────────────────────────────────────────────

// White card, 12px corners, 1px grey edge, 20px padding (SM4).
const cardStyles = "rounded-xl border border-border bg-surface p-5";

// The icon tile on its own line, then 16px of space.
// flex (not block) stops a stray gap under the tile from the text line.
const iconSpacing = "mb-4 flex";

// 13px grey label.
const labelStyles = "text-[0.8125rem] leading-5 text-muted-foreground";

// 30px figure. tabular-nums gives every digit the same width, so figures
// line up across cards.
const valueStyles =
  "mt-1 font-heading text-[1.875rem] leading-9 font-semibold text-foreground tabular-nums";

// 12px grey note.
const noteStyles = "mt-1 text-xs text-muted-foreground";

export function StatisticsCard({ label, value, icon, note }: StatisticsCardProps) {
  return (
    <div className={cardStyles}>
      {/* The icon sits inside the <dt>: a <dl> allows only <dt> and <dd>
          in each group. It is hidden from screen readers. */}
      <dt className={labelStyles}>
        <span className={iconSpacing}>
          <MetricIcon icon={icon} />
        </span>
        {label}
      </dt>
      <dd className={valueStyles}>{formatCount(value)}</dd>
      {note && <dd className={noteStyles}>{note}</dd>}
    </div>
  );
}
