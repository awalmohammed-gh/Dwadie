import { RadioGroup } from "@/components/ui/RadioGroup";
import type { VendorProductAvailability } from "@/lib/types";

// 8.24 ProductAvailabilityControl: Labeled available and unavailable options.

type ProductAvailabilityControlProps = {
  value: VendorProductAvailability;
  onChange: (value: VendorProductAvailability) => void;
  className?: string;
};

const availabilityChoices = [
  {
    value: "in_stock",
    label: "In stock",
    description: "Customers can add this item and order it on WhatsApp.",
  },
  {
    value: "out_of_stock",
    label: "Out of stock",
    description: "Shown on your storefront as temporarily unavailable.",
  },
];

export function ProductAvailabilityControl({
  value,
  onChange,
  className,
}: ProductAvailabilityControlProps) {
  return (
    <RadioGroup
      legend="Availability"
      name="productAvailability"
      options={availabilityChoices}
      value={value}
      onChange={(event) =>
        onChange(event.target.value as VendorProductAvailability)
      }
      className={className}
    />
  );
}
