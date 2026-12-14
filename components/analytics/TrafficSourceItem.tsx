import { analyticsGreen } from "@/lib/analytics";

// One place visitors came from (14.9): its name on the left, its share of
// storefront visits on the right ("38%"), and under them a bar as long as
// that share of the full width.
//
// The words carry the number; the bar is for seeing the shares at a
// glance, so it is hidden from screen readers. Every bar is the same green:
// the length shows the size, not the colour.
//
// Server Component: no state. Used inside a list (<ul>).

type TrafficSourceItemProps = {
  label: string;
  /** A whole percentage, 0 to 100. */
  percent: number;
};

// ── Styles ───────────────────────────────────────────────────

// The name and the share, 8px over the bar.
const labelRow = "mb-2 flex items-baseline justify-between gap-3 text-sm";
const labelStyles = "text-foreground";
const percentStyles = "font-semibold text-foreground tabular-nums";

// The 8px grey track with round ends; the green part grows from the left.
const trackStyles = "h-2 w-full overflow-hidden rounded-full bg-muted";
const fillStyles = "h-full rounded-full";

export function TrafficSourceItem({ label, percent }: TrafficSourceItemProps) {
  // Never below 0% or above 100%, even if a number is odd.
  const width = Math.min(Math.max(percent, 0), 100);

  return (
    <li>
      <div className={labelRow}>
        <span className={labelStyles}>{label}</span>
        <span className={percentStyles}>{percent}%</span>
      </div>
      <div aria-hidden="true" className={trackStyles}>
        <div className={fillStyles} style={{ width: `${width}%`, backgroundColor: analyticsGreen }} />
      </div>
    </li>
  );
}
