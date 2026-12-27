import { Select } from "@/components/ui/Select";
import { sampleBusiness } from "@/lib/dashboard";
import { marketplaceCategories } from "@/lib/marketplace";

// Where a store category's products are listed on the marketplace (17.36). A
// store that sells creams and shoes can put its shoes under Fashion.

type CategoryMarketplaceFieldProps = {
  /** "" for the store's own category. */
  value: string;
  onChange: (value: string) => void;
};

export function CategoryMarketplaceField({ value, onChange }: CategoryMarketplaceFieldProps) {
  const storeCategory = sampleBusiness.category;
  const others = marketplaceCategories.filter(
    (category) => category !== "All" && category !== storeCategory,
  );

  return (
    <Select
      label="Place on the marketplace"
      name="categoryMarketplace"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      helperText="Customers on Dwadie find these products here."
    >
      <option value="">{storeCategory} (your main category)</option>
      {others.map((category) => (
        <option key={category} value={category}>
          {category}
        </option>
      ))}
    </Select>
  );
}
