import { Textarea } from "@/components/ui/Textarea";

// 8.17 ProductDescriptionField: Minimum 160px textarea and description guidance.

type ProductDescriptionFieldProps = {
  value: string;
  onChange: (value: string) => void;
  error?: string;
  className?: string;
};

export function ProductDescriptionField({
  value,
  onChange,
  error,
  className,
}: ProductDescriptionFieldProps) {
  return (
    <Textarea
      label="Description"
      name="productDescription"
      maxLength={1000}
      placeholder="Share material, fit, dimensions, or care details…"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      helperText="Mention fabric, sizing, or handmade details to help customers buy with confidence."
      error={error}
      className={["[&_textarea]:min-h-40", className].filter(Boolean).join(" ")}
    />
  );
}
