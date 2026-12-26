import { Select } from "@/components/ui/Select";
import {
  adminBusinessCategories,
  businessStatusDetails,
  businessStatusOrder,
  type AdminBusinessCategory,
  type AdminBusinessStatus,
} from "@/lib/admin";
import { subscriptionPlans } from "@/lib/subscription";
import type { PlanId } from "@/lib/types";

// The three filters above the businesses table (15.10): category,
// business status and subscription plan, each the approved Select with
// "All" first. Each change shows the matching businesses at once.
//
// No "use client" of its own: it is used inside AdminBusinessDirectory,
// which keeps the chosen values in the page's address.

export type BusinessFilterChoices = {
  category: AdminBusinessCategory | "all";
  status: AdminBusinessStatus | "all";
  plan: PlanId | "all";
};

type AdminBusinessFiltersProps = {
  value: BusinessFilterChoices;
  onChange: (value: BusinessFilterChoices) => void;
  className?: string;
};

// One column on phones, three side by side from 640px, 12px apart.
const gridStyles = "grid grid-cols-1 gap-3 sm:grid-cols-3";

/** Whether every filter is on "All". */
export function allFiltersOff(value: BusinessFilterChoices): boolean {
  return value.category === "all" && value.status === "all" && value.plan === "all";
}

export function AdminBusinessFilters({ value, onChange, className }: AdminBusinessFiltersProps) {
  const classes = [gridStyles, className].filter(Boolean).join(" ");

  return (
    <div className={classes}>
      <Select
        label="Category"
        value={value.category}
        onChange={(event) =>
          onChange({ ...value, category: event.target.value as BusinessFilterChoices["category"] })
        }
      >
        <option value="all">All categories</option>
        {adminBusinessCategories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </Select>

      <Select
        label="Business status"
        value={value.status}
        onChange={(event) =>
          onChange({ ...value, status: event.target.value as BusinessFilterChoices["status"] })
        }
      >
        <option value="all">All statuses</option>
        {businessStatusOrder.map((status) => (
          <option key={status} value={status}>
            {businessStatusDetails[status].label}
          </option>
        ))}
      </Select>

      <Select
        label="Subscription"
        value={value.plan}
        onChange={(event) =>
          onChange({ ...value, plan: event.target.value as BusinessFilterChoices["plan"] })
        }
      >
        <option value="all">All plans</option>
        {subscriptionPlans.map((plan) => (
          <option key={plan.id} value={plan.id}>
            {plan.name}
          </option>
        ))}
      </Select>
    </div>
  );
}

