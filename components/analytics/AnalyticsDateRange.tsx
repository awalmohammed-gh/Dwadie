import { useId, type ChangeEvent } from "react";
import { ChevronDown } from "lucide-react";
import { rangeDatesText } from "@/lib/analytics";
import { dateRangeOptions, type DateRangeKey } from "@/lib/dashboard";

// The period the page shows (14.2): a 40px picker with "Last 7 days",
// "Last 30 days" or "Last 90 days", labelled "Date range", and under it
// the exact dates the period covers ("13 Nov 2026 to 12 Dec 2026"), so
// nobody has to work them out.
//
// The browser's own <select>, styled like the overview's picker (7.17)
// but 40px tall with a visible label. Screen readers hear the dates after
// the choice.
//
// Server Component: no state. Because it takes onChange, it is used inside
// a Client Component (the analytics assembly, 14.12).

type AnalyticsDateRangeProps = {
  value: DateRangeKey;
  onChange: (range: DateRangeKey) => void;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// The label and the picker side by side, 10px apart; the dates under the
// picker.
const rowStyles = "flex flex-wrap items-center gap-x-2.5 gap-y-1";
const labelStyles = "text-sm font-medium text-foreground";

// relative: the chevron is placed against this box.
const fieldWrapperStyles = "relative inline-flex";

// 40px tall, 8px corners, grey edge, white, 14px text; room on the right
// for the chevron. appearance-none hides the browser's own arrow.
const fieldStyles =
  "h-10 cursor-pointer appearance-none rounded-lg border border-border bg-surface " +
  "pr-9 pl-3.5 text-sm font-medium text-foreground " +
  "transition-colors duration-150 hover:border-muted-foreground/60 " +
  "focus-visible:border-primary focus-visible:outline-offset-0";

// 16px grey chevron on the right. Clicks pass through it to the picker.
const chevronStyles =
  "pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground";

// The dates: 13px grey, a full line of their own under the label and
// picker, lined up to the right on laptops.
const datesStyles = "w-full text-[13px] text-muted-foreground lg:text-right";

/** The chosen key, found among the offered ones without trusting the raw
    text (as in 7.17). */
function toDateRangeKey(value: string): DateRangeKey | undefined {
  const match = dateRangeOptions.find((option) => option.key === value);
  return match?.key;
}

export function AnalyticsDateRange({ value, onChange, className }: AnalyticsDateRangeProps) {
  const selectId = useId();
  const datesId = `${selectId}-dates`;

  function handleChange(event: ChangeEvent<HTMLSelectElement>) {
    const chosen = toDateRangeKey(event.target.value);
    if (chosen !== undefined) {
      onChange(chosen);
    }
  }

  const rowClasses = [rowStyles, className].filter(Boolean).join(" ");

  return (
    <div className={rowClasses}>
      <label htmlFor={selectId} className={labelStyles}>
        Date range
      </label>
      <div className={fieldWrapperStyles}>
        <select
          id={selectId}
          value={value}
          onChange={handleChange}
          aria-describedby={datesId}
          className={fieldStyles}
        >
          {dateRangeOptions.map((option) => (
            <option key={option.key} value={option.key}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown aria-hidden="true" className={chevronStyles} />
      </div>
      <p id={datesId} className={datesStyles}>
        {rangeDatesText(value)}
      </p>
    </div>
  );
}
