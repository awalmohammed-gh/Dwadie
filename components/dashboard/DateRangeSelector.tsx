import { useId, type ChangeEvent } from "react";
import { ChevronDown } from "lucide-react";
import { dateRangeOptions, type DateRangeKey } from "@/lib/dashboard";

type DateRangeSelectorProps = {
  /** The chosen period. */
  value: DateRangeKey;
  /** Called with the new period when the vendor picks one. */
  onChange: (value: DateRangeKey) => void;
};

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
    <div className="relative inline-flex shrink-0 self-start">
      <label htmlFor={selectId} className="sr-only">
        Date range
      </label>

      <select
        id={selectId}
        value={value}
        onChange={handleChange}
        className="h-9.5 cursor-pointer appearance-none rounded-lg border border-border bg-surface pr-8.5 pl-3.5 text-[13px] font-medium text-foreground transition-colors duration-150 hover:border-muted-foreground/60 focus-visible:border-primary focus-visible:outline-offset-0"
      >
        {dateRangeOptions.map((option) => (
          <option key={option.key} value={option.key}>
            {option.label}
          </option>
        ))}
      </select>

      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-2.5 size-4 -translate-y-1/2 text-muted-foreground"
      />
    </div>
  );
}
