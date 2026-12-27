import { useId } from "react";
import { ChevronDown } from "lucide-react";
import { CountryFlag } from "@/components/checkout/CountryFlag";
import { FieldGroup, fieldGroupInputStyles } from "@/components/onboarding/FieldGroup";
import { countryDialCodes, ghanaDialCode } from "@/lib/onboarding";

// The shopper's WhatsApp number at checkout (17.26): the country's flag and
// code, a thin line, then the number, all in one box.
//
// Used inside the checkout's Client Component, which keeps the values.

type CheckoutPhoneFieldProps = {
  dialCode: string;
  number: string;
  onDialCodeChange: (dialCode: string) => void;
  onNumberChange: (number: string) => void;
  error?: string;
  /** The example without "e.g.", for a narrower box (17.35). */
  hasShortExample?: boolean;
};

// The flag, the code and an arrow, with the real list laid invisibly on top:
// phones then open their own picker, and the box shows the focus ring. The
// smallest phones have no flag, so the whole number fits.
const countryStyles =
  "relative my-2.5 flex shrink-0 items-center gap-2.5 border-r border-input/60 pr-3.5 pl-4 " +
  "text-base font-semibold";
const listStyles = "absolute inset-0 w-full cursor-pointer opacity-0";

export function CheckoutPhoneField({
  dialCode,
  number,
  onDialCodeChange,
  onNumberChange,
  error,
  hasShortExample = false,
}: CheckoutPhoneFieldProps) {
  const inputId = useId();
  const messageId = `${inputId}-message`;
  const country = countryDialCodes.find((candidate) => candidate.dialCode === dialCode);
  const example = hasShortExample ? "24 123 4567" : "e.g. 24 123 4567";
  const placeholder = dialCode === ghanaDialCode ? example : "Phone number";

  return (
    <FieldGroup
      label="WhatsApp number"
      required
      inputId={inputId}
      messageId={messageId}
      error={error}
    >
      <div className={countryStyles}>
        <CountryFlag country={country?.shortName ?? ""} className="max-[359px]:hidden" />
        <span aria-hidden="true">{dialCode}</span>
        <ChevronDown aria-hidden="true" className="size-4" />
        <select
          name="dialCode"
          aria-label="Country code"
          autoComplete="tel-country-code"
          value={dialCode}
          onChange={(event) => onDialCodeChange(event.target.value)}
          className={listStyles}
        >
          {countryDialCodes.map((option) => (
            <option key={option.dialCode} value={option.dialCode}>
              {option.country} ({option.dialCode})
            </option>
          ))}
        </select>
      </div>
      <input
        id={inputId}
        name="whatsAppNumber"
        // type tel: phones show the number keypad.
        type="tel"
        required
        autoComplete="tel-national"
        placeholder={placeholder}
        value={number}
        onChange={(event) => onNumberChange(event.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? messageId : undefined}
        className={fieldGroupInputStyles}
      />
    </FieldGroup>
  );
}
