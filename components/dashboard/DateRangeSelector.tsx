import { useId, type ChangeEvent } from "react";
import { ChevronDown } from "lucide-react";
import { dateRangeOptions, type DateRangeKey } from "@/lib/dashboard";

// The period picker (7.17): "Last 7 days", "Last 30 days" or "Last 90 days".
// Used twice: at the top of the overview and above the chart. Both share one
// chosen period, held by DashboardOverview.
//
// No "use client" and no state: the parent owns the chosen period and passes
// it in. Because it receives an onChange function, it must be used inside a
// Client Component, such as DashboardOverview or PerformanceChart.
//
// The browser's own <select>, 38px tall, with a label for screen readers
// only (CH1).

type DateRangeSelectorProps = {
  /** The chosen period. */
  value: DateRangeKey;
  /** Called with the new period when the vendor picks one. */
  onChange: (value: DateRangeKey) => void;
};

// ── Styles ───────────────────────────────────────────────────

// relative: the chevron is placed against this box.
// self-start: keeps the box as wide as the field when its parent is a
// stretched column, so the chevron stays inside the field.
const wrapperStyles = "relative inline-flex shrink-0 self-start";

// 38px tall, 8px corners, grey border, white, 13px dark text.
// pr-8.5 leaves room for the chevron. appearance-none hides the browser's arrow.
const fieldStyles =
  "h-9.5 cursor-pointer appearance-none rounded-lg border border-border bg-surface " +
  "pr-8.5 pl-3.5 text-[13px] font-medium text-foreground";

// A slightly darker border on hover, and the global green outline with no
// gap on keyboard focus.
const fieldStates =
  "transition-colors duration-150 hover:border-muted-foreground/60 " +
  "focus-visible:border-primary focus-visible:outline-offset-0";

// 16px grey chevron on the right. pointer-events-none lets clicks reach the field.
const chevronStyles =
  "pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-muted-foreground";

// Only the keys in dateRangeOptions are ever offered, so a chosen value is
// always one of them. This finds it without trusting the raw text.
function toDateRangeKey(value: string): DateRangeKey | undefined {
  const match = dateRangeOptions.find((option) => option.key === value);
  return match?.key;
}

export function DateRangeSelector({ value, onChange }: DateRangeSelectorProps) {
  const selectId = useId();

  function handleChange(event: ChangeEvent<HTMLSelectElement>) {
    const chosen = toDateRangeKey(event.target.value);
    if (chosen !== undefined) {
      onChange(chosen);
    }
  }

  return (
    <div className={wrapperStyles}>
      <label htmlFor={selectId} className="sr-only">
        Date range
      </label>

      <select
        id={selectId}
        value={value}
        onChange={handleChange}
        className={`${fieldStyles} ${fieldStates}`}
      >
        {dateRangeOptions.map((option) => (
          <option key={option.key} value={option.key}>
            {option.label}
          </option>
        ))}
      </select>

      <ChevronDown aria-hidden="true" className={chevronStyles} />
    </div>
  );
}
