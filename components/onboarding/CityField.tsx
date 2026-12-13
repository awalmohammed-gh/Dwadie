import { Input } from "@/components/ui/Input";

// The city or town box (6.11): the approved 48px Input.
//
// Used inside the onboarding's Client Component (6.19, CF3), which passes the
// value and is told of each change.

type CityFieldProps = {
  value: string;
  /** Called with the new text on every change. */
  onChange: (value: string) => void;
  /** The message to show, e.g. "Enter your city or town." */
  error?: string;
  /** For layout only. */
  className?: string;
};

export function CityField({ value, onChange, error, className }: CityFieldProps) {
  return (
    <Input
      label="City or town"
      name="city"
      // "address-level2": browsers can fill the town from a saved address.
      autoComplete="address-level2"
      placeholder="Kumasi"
      maxLength={60}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      error={error}
      className={className}
    />
  );
}
