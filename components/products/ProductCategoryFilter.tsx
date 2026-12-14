import { useId } from "react";
import { ChevronDown } from "lucide-react";
import { vendorStoreCategories } from "@/lib/vendor-categories";

// 8.3 ProductCategoryFilter: 44px outlined select filter.

type ProductCategoryFilterProps = {
  value: string;
  onChange: (category: string) => void;
  categories?: readonly string[];
  className?: string;
};

export function ProductCategoryFilter({
  value,
  onChange,
  categories = vendorStoreCategories,
  className,
}: ProductCategoryFilterProps) {
  const selectId = useId();

  return (
    <div
      className={["relative inline-flex", className].filter(Boolean).join(" ")}
    >
      <label htmlFor={selectId} className="sr-only">
        Filter by category
      </label>

      <select
        id={selectId}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-11 w-full cursor-pointer appearance-none rounded-control border border-input bg-surface pr-9 pl-3.5 text-sm font-medium text-foreground transition-colors duration-150 hover:border-muted-foreground focus-visible:border-primary focus-visible:outline-offset-0"
      >
        <option value="all">All categories</option>
        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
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
