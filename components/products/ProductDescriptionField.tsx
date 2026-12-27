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
      placeholder="What makes this product special?"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      helperText="Say what it is and why customers like it. Facts such as size or material go under Details."
      error={error}
      className={["[&_textarea]:min-h-40", className].filter(Boolean).join(" ")}
    />
  );
}
