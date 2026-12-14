import { UsageProgressBar } from "@/components/dashboard/UsageProgressBar";

// One thing the plan counts (13.4): its label, how many are used, how many
// the plan allows, and the approved usage bar (7.22), which turns amber
// near the limit. Under it, one grey line says what is left.
//
// With no limit there is nothing to fill, so the bar is left out and the
// line says "No limit on your plan" instead.
//
// Server Component: no state.

type UsageMetricProps = {
  /** e.g. "Products". */
  label: string;
  /** How many are used. */
  used: number;
  /** The plan's allowance, or null for no limit. */
  limit: number | null;
  /** The word for one unit, plural, e.g. "products". */
  unit: string;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// With no limit: the label and the count in one row, as the bar's own row.
const labelRow = "flex items-center justify-between gap-3 text-sm";
const labelStyles = "font-medium text-foreground";
const numbersStyles = "text-muted-foreground tabular-nums";

// The line under: 13px grey, 8px below.
const capacityStyles = "mt-2 text-[13px] text-muted-foreground";

/** e.g. "52 products left on your plan", or "No room left..." at the limit. */
function capacityText(used: number, limit: number | null, unit: string): string {
  if (limit === null) {
    return "No limit on your plan";
  }
  const left = Math.max(limit - used, 0);
  if (left === 0) {
    return `No ${unit} left on your plan`;
  }
  return `${left} ${unit} left on your plan`;
}

export function UsageMetric({ label, used, limit, unit, className }: UsageMetricProps) {
  return (
    <div className={className}>
      {limit === null ? (
        <div className={labelRow}>
          <span className={labelStyles}>{label}</span>
          <span className={numbersStyles}>
            {used} {unit}
          </span>
        </div>
      ) : (
        <UsageProgressBar label={label} used={used} limit={limit} unit={unit} />
      )}
      <p className={capacityStyles}>{capacityText(used, limit, unit)}</p>
    </div>
  );
}
