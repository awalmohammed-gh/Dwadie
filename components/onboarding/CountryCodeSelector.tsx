import { ChevronDown } from "lucide-react";
import { countryDialCodes } from "@/lib/onboarding";

// The compact country code control (6.8): "GH +233" with a small arrow,
// Ghana first and chosen by default (DC1). Made to sit at the start of the
// WhatsApp number box (6.9), so it has no edge or label of its own: the box
// draws the edge and the focus ring, and screen readers hear "Country code".
//
// A native select (DC3), so phones show their own easy picker.
//
// Used inside the onboarding's Client Component (6.19, DC4), which passes
// the value and is told of each change.

type CountryCodeSelectorProps = {
  /** The chosen code, e.g. "+233". */
  value: string;
  /** Called with the chosen code. */
  onChange: (dialCode: string) => void;
  /** For layout only, e.g. a line on its right. */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// The wrapper: as tall as the box, never shrinks, holds the arrow on top.
const wrapperStyles = "relative flex h-full shrink-0";

// The select: no browser arrow (we draw a smaller one), no edge or outline
// (the box has them), 16px text, 36px on the right for the arrow.
const selectStyles =
  "h-full cursor-pointer appearance-none bg-transparent pr-9 pl-4 text-base text-foreground " +
  "focus-visible:outline-none";

// The 16px grey arrow, 12px from the right. Clicks pass through it.
const arrowStyles =
  "pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-muted-foreground";

export function CountryCodeSelector({ value, onChange, className }: CountryCodeSelectorProps) {
  const wrapperClasses = [wrapperStyles, className].filter(Boolean).join(" ");

  return (
    <div className={wrapperClasses}>
      <select
        name="dialCode"
        aria-label="Country code"
        autoComplete="tel-country-code"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={selectStyles}
      >
        {countryDialCodes.map((country) => (
          // title: the country's full name on hover (DC2).
          <option key={country.dialCode} value={country.dialCode} title={country.country}>
            {country.shortName} {country.dialCode}
          </option>
        ))}
      </select>
      <ChevronDown aria-hidden="true" className={arrowStyles} />
    </div>
  );
}
