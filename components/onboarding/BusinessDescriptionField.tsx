import { Textarea } from "@/components/ui/Textarea";

// The business description (6.6): the approved Textarea, at least 140px
// tall, with a character count and a helper line. Optional (BD3).
//
// Used inside the onboarding's Client Component (6.19, BD4), which passes the
// value and is told of each change.

type BusinessDescriptionFieldProps = {
  value: string;
  /** Called with the new text on every change. */
  onChange: (value: string) => void;
  /** For layout only. */
  className?: string;
};

// The most characters (BD2): about three short sentences, enough for the
// store page without a wall of text. The count turns amber at 270 (90%).
const descriptionMaxLength = 300;

// The approved Textarea starts at 120px; the brief asks for 140px (BD1).
// The Textarea passes style on to the box itself, so this sets only its
// starting height and keeps every approved style.
const startingHeight = { minHeight: "8.75rem" };

export function BusinessDescriptionField({
  value,
  onChange,
  className,
}: BusinessDescriptionFieldProps) {
  return (
    <Textarea
      label="Description (optional)"
      name="description"
      placeholder="Handmade Ankara dresses and tops, made to order in Accra."
      helperText="A few words about what you sell. It appears on your store."
      maxLength={descriptionMaxLength}
      style={startingHeight}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      className={className}
    />
  );
}
