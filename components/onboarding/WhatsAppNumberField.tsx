import { useId } from "react";
import { CountryCodeSelector } from "@/components/onboarding/CountryCodeSelector";
import { FieldGroup, fieldGroupInputStyles } from "@/components/onboarding/FieldGroup";
import { ghanaDialCode } from "@/lib/onboarding";

// The WhatsApp number (6.9): the country code (6.8) and the number in one
// box, split by a light line (WA1), with a line saying what it is for.
// A Ghana number works with or without its first 0 (WA2): see
// checkWhatsAppNumber in lib/onboarding.ts.
//
// Used inside the onboarding's Client Component (6.19, WA4), which passes
// the values and is told of each change.

type WhatsAppNumberFieldProps = {
  /** The chosen country code, e.g. "+233". */
  dialCode: string;
  /** The typed number, e.g. "24 123 4567". */
  number: string;
  onDialCodeChange: (dialCode: string) => void;
  onNumberChange: (number: string) => void;
  /** The message to show, e.g. "Enter a Ghana number, like 24 123 4567." */
  error?: string;
  /** For layout only. */
  className?: string;
};

// The light line between the code and the number.
const dividerStyles = "border-r border-border";

export function WhatsAppNumberField({
  dialCode,
  number,
  onDialCodeChange,
  onNumberChange,
  error,
  className,
}: WhatsAppNumberFieldProps) {
  const inputId = useId();
  const messageId = `${inputId}-message`;

  // A Ghana example after +233 (WA3); a neutral word for other countries.
  let placeholder = "Phone number";
  if (dialCode === ghanaDialCode) {
    placeholder = "24 123 4567";
  }

  return (
    <FieldGroup
      label="WhatsApp number"
      inputId={inputId}
      messageId={messageId}
      helperText="Customers will send their orders to this number."
      error={error}
      className={className}
    >
      <CountryCodeSelector value={dialCode} onChange={onDialCodeChange} className={dividerStyles} />
      <input
        id={inputId}
        name="whatsappNumber"
        // type tel: phones show the number keypad.
        type="tel"
        autoComplete="tel-national"
        placeholder={placeholder}
        value={number}
        onChange={(event) => onNumberChange(event.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={messageId}
        className={fieldGroupInputStyles}
      />
    </FieldGroup>
  );
}
