import { useId } from "react";
import { ChevronDown } from "lucide-react";
import type { ProductAvailabilityFilterValue } from "@/lib/types";

// 8.5 ProductAvailabilityFilter: All, in stock and out of stock options.

type ProductAvailabilityFilterProps = {
  value: ProductAvailabilityFilterValue;
  onChange: (availability: ProductAvailabilityFilterValue) => void;
  className?: string;
};

const availabilityOptions: {
  value: ProductAvailabilityFilterValue;
  label: string;
}[] = [
  { value: "all", label: "All availability" },
  { value: "in_stock", label: "In stock" },
  { value: "out_of_stock", label: "Out of stock" },
];

export function ProductAvailabilityFilter({
  value,
  onChange,
  className,
}: ProductAvailabilityFilterProps) {
  const selectId = useId();

  return (
    <div
      className={["relative inline-flex", className].filter(Boolean).join(" ")}
    >
      <label htmlFor={selectId} className="sr-only">
        Filter by availability
      </label>

      <select
        id={selectId}
        value={value}
        onChange={(event) =>
          onChange(event.target.value as ProductAvailabilityFilterValue)
        }
        className="h-11 w-full cursor-pointer appearance-none rounded-control border border-input bg-surface pr-9 pl-3.5 text-sm font-medium text-foreground transition-colors duration-150 hover:border-muted-foreground focus-visible:border-primary focus-visible:outline-offset-0"
      >
        {availabilityOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground"
      />
    </div>
  );
}
