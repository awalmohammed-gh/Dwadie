"use client";

import { useVendorDashboard } from "@/components/dashboard/VendorDashboardProvider";
import { Select } from "@/components/ui/Select";

// 8.18 ProductCategorySelector: Approved select using the open shop's own
// categories. Hidden ones too, so a product can wait in one that customers
// don't see yet.

type ProductCategorySelectorProps = {
  value: string;
  onChange: (category: string) => void;
  error?: string;
  className?: string;
};

export function ProductCategorySelector({
  value,
  onChange,
  error,
  className,
}: ProductCategorySelectorProps) {
  const { categories } = useVendorDashboard();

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
      {categories.map(({ id, name }) => (
        <option key={id} value={name}>
          {name}
        </option>
      ))}
    </Select>
  );
}
