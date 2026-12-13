import { TriangleAlert } from "lucide-react";

// How much of a plan's allowance is used (7.22), e.g. "48 of 100 products":
// a label, the numbers, and an 8px bar. Close to the limit, it turns amber
// and says so in words.
// Server Component: no state.

type UsageProgressBarProps = {
  /** What's being counted, e.g. "Products". */
  label: string;
  /** How many are used. */
  used: number;
  /** The plan's allowance. */
  limit: number;
  /** The word for one unit, plural, e.g. "products". Used in the numbers. */
  unit: string;
};

// From this share of the limit, the bar warns (US2): 80%, so 80 of 100.
const warningShare = 0.8;

// ── Styles ───────────────────────────────────────────────────

// Label on the left, numbers on the right, above the bar.
const labelRow = "mb-2 flex items-center justify-between gap-3 text-sm";
const labelStyles = "font-medium text-foreground";
const numbersStyles = "text-muted-foreground tabular-nums";

// 8px grey track with round ends, as the brief asks.
const trackStyles = "h-2 w-full overflow-hidden rounded-full bg-muted";

// The filled part. Its width is set from the numbers.
const fillShape = "h-full rounded-full";
const normalFill = "bg-primary";
// Amber #B45309: 4.4:1 against the grey track, past the 3:1 needed for shapes.
const warningFill = "bg-warning";

// The warning line under the bar: amber icon and dark amber text (US2).
const warningStyles = "mt-2 flex items-center gap-1.5 text-xs text-warning-strong";
const warningIconStyles = "size-4 shrink-0";

export function UsageProgressBar({ label, used, limit, unit }: UsageProgressBarProps) {
  // Never below 0% or above 100%, even if the numbers are odd.
  const share = Math.min(Math.max(used / limit, 0), 1);
  const isNearLimit = share >= warningShare;

  let fillColour = normalFill;
  if (isNearLimit) {
    fillColour = warningFill;
  }

  // e.g. "48 of 100 products".
  const numbers = `${used} of ${limit} ${unit}`;

  return (
    <div>
      <div className={labelRow}>
        <span className={labelStyles}>{label}</span>
        <span className={numbersStyles}>{numbers}</span>
      </div>

      {/* role="meter": a measured amount within a range (US3). Screen readers
          hear the label and "48 of 100 products"; the numbers above are
          therefore only seen. */}
      <div
        role="meter"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={limit}
        aria-valuenow={used}
        aria-valuetext={numbers}
        className={trackStyles}
      >
        <div
          className={`${fillShape} ${fillColour}`}
          style={{ width: `${share * 100}%` }}
        />
      </div>

      {isNearLimit && (
        <p className={warningStyles}>
          <TriangleAlert aria-hidden="true" className={warningIconStyles} />
          You are close to your plan&apos;s limit.
        </p>
      )}
    </div>
  );
}
