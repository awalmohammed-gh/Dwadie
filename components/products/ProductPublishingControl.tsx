import { RadioGroup } from "@/components/ui/RadioGroup";
import type { VendorProductStatus } from "@/lib/types";

// 8.25 ProductPublishingControl: Draft and published status controls.

type ProductPublishingControlProps = {
  value: VendorProductStatus;
  onChange: (value: VendorProductStatus) => void;
  className?: string;
};

const publishingChoices = [
  {
    value: "published",
    label: "Published",
    description: "Visible to shoppers visiting your public storefront.",
  },
  {
    value: "draft",
    label: "Draft",
    description: "Saved privately while you finish photos or pricing.",
  },
];

export function ProductPublishingControl({
  value,
  onChange,
  className,
}: ProductPublishingControlProps) {
  const normalizedValue = value === "archived" ? "draft" : value;

  return (
    <RadioGroup
      legend="Publishing status"
      name="productStatus"
      options={publishingChoices}
      value={normalizedValue}
      onChange={(event) => onChange(event.target.value as VendorProductStatus)}
      className={className}
    />
  );
}
