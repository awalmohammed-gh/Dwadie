import { Input } from "@/components/ui/Input";

// 9.2 CategoryNameField: 48px labeled input with required validation.

type CategoryNameFieldProps = {
  value: string;
  onChange: (value: string) => void;
  error?: string;
  className?: string;
};

export function CategoryNameField({
  value,
  onChange,
  error,
  className,
}: CategoryNameFieldProps) {
  return (
    <Input
      label="Category name"
      name="categoryName"
      required
      maxLength={80}
      placeholder="e.g. Dresses or Men's Wear"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      helperText="Shown in your storefront navigation and filters."
      error={error}
      className={className}
    />
  );
}
