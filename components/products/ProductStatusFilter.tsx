import { useId } from "react";
import { ChevronDown } from "lucide-react";
import type { ProductStatusFilterValue } from "@/lib/types";

// 8.4 ProductStatusFilter: Draft, published and other approved status options.

type ProductStatusFilterProps = {
  value: ProductStatusFilterValue;
  onChange: (status: ProductStatusFilterValue) => void;
  className?: string;
};

const statusOptions: { value: ProductStatusFilterValue; label: string }[] = [
  { value: "all", label: "All statuses" },
  { value: "published", label: "Published" },
  { value: "draft", label: "Draft" },
  { value: "archived", label: "Archived" },
];

export function ProductStatusFilter({
  value,
  onChange,
  className,
}: ProductStatusFilterProps) {
  const selectId = useId();

  return (
    <div
      className={["relative inline-flex", className].filter(Boolean).join(" ")}
    >
      <label htmlFor={selectId} className="sr-only">
        Filter by status
      </label>

      <select
        id={selectId}
        value={value}
        onChange={(event) =>
          onChange(event.target.value as ProductStatusFilterValue)
        }
        className="h-11 w-full cursor-pointer appearance-none rounded-control border border-input bg-surface pr-9 pl-3.5 text-sm font-medium text-foreground transition-colors duration-150 hover:border-muted-foreground focus-visible:border-primary focus-visible:outline-offset-0"
      >
        {statusOptions.map((option) => (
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
