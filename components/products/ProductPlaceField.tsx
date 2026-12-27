import { RadioGroup } from "@/components/ui/RadioGroup";
import { productPlaceLabels } from "@/lib/product-list";
import type { ProductPlace } from "@/lib/types";

// "Where to sell it" on the product form (18.2): the vendor's own shop, the
// Dwadie marketplace, or both.

type ProductPlaceFieldProps = {
  value: ProductPlace;
  onChange: (place: ProductPlace) => void;
};

const places: { value: ProductPlace; label: string; description: string }[] = [
  {
    value: "everywhere",
    label: productPlaceLabels.everywhere,
    description: "The most customers can find it.",
  },
  {
    value: "shop",
    label: productPlaceLabels.shop,
    description: "Only on your own website.",
  },
  {
    value: "marketplace",
    label: productPlaceLabels.marketplace,
    description: "Only on Dwadie, not on your website.",
  },
];

export function ProductPlaceField({ value, onChange }: ProductPlaceFieldProps) {
  return (
    <RadioGroup
      legend="Where to sell it"
      name="productPlace"
      options={places}
      value={value}
      onChange={(event) => onChange(event.target.value as ProductPlace)}
    />
  );
}
