import { Select } from "@/components/ui/Select";
import { vendorStoreCategories } from "@/lib/vendor-categories";

// 8.18 ProductCategorySelector: Approved select using business-specific categories.

type ProductCategorySelectorProps = {
  value: string;
  onChange: (category: string) => void;
  categories?: readonly string[];
  error?: string;
  className?: string;
};

export function ProductCategorySelector({
  value,
  onChange,
  categories = vendorStoreCategories,
  error,
  className,
}: ProductCategorySelectorProps) {
  return (
    <Select
      label="Category"
      name="productCategory"
      required
      placeholder="Select a store category"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      helperText="Organizes this item inside your storefront catalog."
      error={error}
      className={className}
    >
      {categories.map((category) => (
        <option key={category} value={category}>
          {category}
        </option>
      ))}
    </Select>
  );
}
