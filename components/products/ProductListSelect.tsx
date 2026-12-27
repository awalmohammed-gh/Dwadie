import { useId } from "react";
import { ChevronDown } from "lucide-react";

// A choice above the product list: a category, the stock or the order (8.3 to
// 8.5, one component since 18.1). 44px tall, its name read by screen readers
// only, because the first option already says what it is.

type ProductListSelectProps<Value extends string> = {
  /** The choice's name for screen readers, e.g. "Filter by category". */
  label: string;
  value: Value;
  options: readonly { value: Value; label: string }[];
  onChange: (value: Value) => void;
  /** For layout only (outer spacing and width). */
  className?: string;
};

// 16px text on phones stops the iPhone from zooming in.
const selectStyles =
  "h-11 w-full cursor-pointer truncate appearance-none rounded-control border border-input " +
  "bg-surface pr-9 pl-3.5 text-base font-medium text-foreground transition-colors duration-150 " +
  "hover:border-muted-foreground focus-visible:border-primary focus-visible:outline-offset-0 " +
  "sm:text-sm";

const chevronStyles =
  "pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground";

export function ProductListSelect<Value extends string>({
  label,
  value,
  options,
  onChange,
  className = "",
}: ProductListSelectProps<Value>) {
  const selectId = useId();

  function handleChange(chosen: string) {
    const option = options.find((candidate) => candidate.value === chosen);
    if (option !== undefined) {
      onChange(option.value);
    }
  }

  return (
    <div className={`relative min-w-0 ${className}`}>
      <label htmlFor={selectId} className="sr-only">
        {label}
      </label>
      <select
        id={selectId}
        value={value}
        onChange={(event) => handleChange(event.target.value)}
        className={selectStyles}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown aria-hidden="true" className={chevronStyles} />
    </div>
  );
}
