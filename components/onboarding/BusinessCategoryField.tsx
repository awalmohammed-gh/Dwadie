import { Select } from "@/components/ui/Select";
import { businessCategories } from "@/lib/onboarding";

// The business category list (6.5): the approved Select with the
// marketplace's categories (CG1), starting on "Choose a category".
//
// Used inside the onboarding's Client Component (6.19, CG3), which passes the
// value and is told of each change.

type BusinessCategoryFieldProps = {
  value: string;
  /** Called with the chosen category. */
  onChange: (value: string) => void;
  /** The message to show, e.g. "Choose a category." */
  error?: string;
  /** For layout only. */
  className?: string;
};

export function BusinessCategoryField({
  value,
  onChange,
  error,
  className,
}: BusinessCategoryFieldProps) {
  return (
    <Select
      label="Business category"
      name="category"
      placeholder="Choose a category"
      // No required (CG2): the page marks optional boxes "(optional)" instead
      // of starring required ones. Continue checks that one is chosen.
      helperText="Customers use this to find you in the marketplace."
      value={value}
      onChange={(event) => onChange(event.target.value)}
      error={error}
      className={className}
    >
      {businessCategories.map((category) => (
        <option key={category} value={category}>
          {category}
        </option>
      ))}
    </Select>
  );
}
