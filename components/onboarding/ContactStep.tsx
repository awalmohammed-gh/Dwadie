import { CityField } from "@/components/onboarding/CityField";
import { RegionSelector } from "@/components/onboarding/RegionSelector";
import { WhatsAppNumberField } from "@/components/onboarding/WhatsAppNumberField";
import type { OnboardingErrors, OnboardingTextField, OnboardingValues } from "@/lib/onboarding";

// Step 2, "Contact": the WhatsApp number, then the region and city. From
// 640px the region and city sit side by side. Part of the onboarding flow
// (6.19).

type ContactStepProps = {
  values: OnboardingValues;
  /** The messages to show now (empty until Continue is first pressed). */
  errors: OnboardingErrors;
  onChange: (field: OnboardingTextField, value: string) => void;
};

export function ContactStep({ values, errors, onChange }: ContactStepProps) {
  return (
    <div className="space-y-6">
      <WhatsAppNumberField
        dialCode={values.dialCode}
        number={values.whatsappNumber}
        onDialCodeChange={(dialCode) => onChange("dialCode", dialCode)}
        onNumberChange={(number) => onChange("whatsappNumber", number)}
        error={errors.whatsappNumber}
      />
      {/* Region first, then the town in it: the order of a Ghana address. */}
      <div className="grid gap-6 sm:grid-cols-2">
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
  );
}
