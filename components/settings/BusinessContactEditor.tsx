import { CityField } from "@/components/onboarding/CityField";
import { RegionSelector } from "@/components/onboarding/RegionSelector";
import { WhatsAppNumberField } from "@/components/onboarding/WhatsAppNumberField";
import { SettingsSection } from "@/components/settings/SettingsSection";
import { Input } from "@/components/ui/Input";
import type { BusinessSettingsTextField, BusinessSettingsValues } from "@/lib/settings";

// How customers reach the business and where it is (12.13): the approved
// WhatsApp number field with its country code (6.8, 6.9), an optional
// number for calls (the approved Input as on the sign up form, 5.12), and
// the region and town (6.10, 6.11), as in onboarding (ST6).
//
// Server Component: no state. The tab's form keeps the values.

type BusinessContactEditorProps = {
  values: BusinessSettingsValues;
  /** The messages to show now, by field name. */
  errors: Record<string, string | undefined>;
  onChange: (field: BusinessSettingsTextField, value: string) => void;
};

// ── Styles ───────────────────────────────────────────────────

// The fields one under another, 24px apart, no wider than 640px.
const fieldsStyles = "flex max-w-160 flex-col gap-6";

// Region and town side by side from 640px, as in onboarding.
const placeRow = "grid gap-6 sm:grid-cols-2";

export function BusinessContactEditor({ values, errors, onChange }: BusinessContactEditorProps) {
  return (
    <SettingsSection
      title="Contact and location"
      description="Orders come to your WhatsApp number. Your town shows on your store page."
    >
      <div className={fieldsStyles}>
        <WhatsAppNumberField
          dialCode={values.dialCode}
          number={values.whatsappNumber}
          onDialCodeChange={(dialCode) => onChange("dialCode", dialCode)}
          onNumberChange={(number) => onChange("whatsappNumber", number)}
          error={errors.whatsappNumber}
        />

        {/* type tel: phones show the number keypad (RF2). */}
        <Input
          label="Phone number for calls (optional)"
          name="callNumber"
          type="tel"
          autoComplete="tel"
          inputMode="tel"
          helperText="Only if it's different from your WhatsApp number."
          value={values.callNumber}
          onChange={(event) => onChange("callNumber", event.target.value)}
          error={errors.callNumber}
        />

        {/* Region first, then the town in it: the order of a Ghana address. */}
        <div className={placeRow}>
          <RegionSelector
            value={values.region}
            onChange={(value) => onChange("region", value)}
            error={errors.region}
          />
          <CityField
            value={values.city}
            onChange={(value) => onChange("city", value)}
            error={errors.city}
          />
        </div>
      </div>
    </SettingsSection>
  );
}
