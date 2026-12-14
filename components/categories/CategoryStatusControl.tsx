import { Badge } from "@/components/ui/Badge";
import { RadioGroup } from "@/components/ui/RadioGroup";
import { categoryStatusLabels } from "@/lib/vendor-categories";
import type { VendorCategoryStatus } from "@/lib/types";

// 9.5 CategoryStatusControl: Active or inactive selection with semantic badge preview.

type CategoryStatusControlProps = {
  value: VendorCategoryStatus;
  onChange: (status: VendorCategoryStatus) => void;
  className?: string;
};

const statusOptions = [
  {
    value: "active",
    label: "Active",
    description: "Visible in your storefront navigation and category filters.",
  },
  {
    value: "inactive",
    label: "Inactive",
    description: "Hidden from shoppers without removing assigned products.",
  },
];

export function CategoryStatusControl({
  value,
  onChange,
  className,
}: CategoryStatusControlProps) {
  const isActive = value === "active";

  return (
    <div className={className}>
      <div className="mb-1 flex items-center justify-between gap-3">
        <span className="text-xs font-medium text-muted-foreground">
          Current storefront badge
        </span>
        <Badge variant={isActive ? "success" : "neutral"}>
          {categoryStatusLabels[value]}
        </Badge>
      </div>

      <RadioGroup
        legend="Category status"
        name="categoryStatus"
        options={statusOptions}
        value={value}
        onChange={(event) =>
          onChange(event.target.value as VendorCategoryStatus)
        }
      />
    </div>
  );
}
