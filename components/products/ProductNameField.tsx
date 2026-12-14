import { Input } from "@/components/ui/Input";

// 8.15 ProductNameField: Labeled 48px input with validation.

type ProductNameFieldProps = {
  value: string;
  onChange: (value: string) => void;
  error?: string;
  className?: string;
};

export function ProductNameField({
  value,
  onChange,
  error,
  className,
}: ProductNameFieldProps) {
  return (
    <Input
      label="Product name"
      name="productName"
      required
      maxLength={120}
      placeholder="e.g. Tailored Ankara Wrap Dress"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      helperText="Use a clear, descriptive title shoppers will search for."
      error={error}
      className={className}
    />
  );
}
