import { Textarea } from "@/components/ui/Textarea";

// 9.4 CategoryDescription: 120px optional textarea.

type CategoryDescriptionProps = {
  value: string;
  onChange: (value: string) => void;
  error?: string;
  className?: string;
};

export function CategoryDescription({
  value,
  onChange,
  error,
  className,
}: CategoryDescriptionProps) {
  return (
    <Textarea
      label="Description (optional)"
      name="categoryDescription"
      maxLength={300}
      placeholder="Briefly describe what shoppers will find in this category…"
      value={value}
      onChange={(event) => onChange(event.target.value)}
      helperText="Optional summary displayed at the top of this category page."
      error={error}
      className={["[&_textarea]:min-h-30", className].filter(Boolean).join(" ")}
    />
  );
}
