import { Input } from "@/components/ui/Input";

// The business name box (6.4): the approved 48px Input with a label and a
// line saying where the name appears.
//
// Used inside the onboarding's Client Component (6.19, BN4), which passes the
// value and is told of each change.

type BusinessNameFieldProps = {
  value: string;
  /** Called with the new text on every change. */
  onChange: (value: string) => void;
  /** The message to show, e.g. "Enter your business name." */
  error?: string;
  /** For layout only. */
  className?: string;
};

// Long enough for "Adjoa's Natural Hair & Beauty Studio" and more (BN2).
const businessNameMaxLength = 60;

export function BusinessNameField({ value, onChange, error, className }: BusinessNameFieldProps) {
  return (
    <Input
      label="Business name"
      name="businessName"
      // "organization": browsers can offer a saved business name (BN3).
      autoComplete="organization"
      placeholder="Ama's Kitchen"
      maxLength={businessNameMaxLength}
      // The guidance line (BN1), replaced by the message when there is one.
      helperText="The name customers will see on your store."
      value={value}
      onChange={(event) => onChange(event.target.value)}
      error={error}
      className={className}
    />
  );
}
