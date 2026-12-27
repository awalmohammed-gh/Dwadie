import { BusinessDescriptionField } from "@/components/onboarding/BusinessDescriptionField";
import { BusinessNameField } from "@/components/onboarding/BusinessNameField";
import { BusinessSlugField } from "@/components/onboarding/BusinessSlugField";
import type {
  OnboardingErrors,
  OnboardingTextField,
  OnboardingValues,
} from "@/lib/onboarding";

// Step 1, "Business": the name, the store link and the description, 20px
// apart. What the store sells has a step of its own (17.36).

type BusinessDetailsStepProps = {
  values: OnboardingValues;
  /** Validation messages shown once Continue has been pressed on this step. */
  errors: OnboardingErrors;
  onChange: (field: OnboardingTextField, value: string) => void;
};

export function BusinessDetailsStep({
  values,
  errors,
  onChange,
}: BusinessDetailsStepProps) {
  return (
    <div className="space-y-5">
      <BusinessNameField
        value={values.businessName}
        onChange={(value) => onChange("businessName", value)}
        error={errors.businessName}
      />
      <BusinessSlugField
        value={values.storeSlug}
        onChange={(value) => onChange("storeSlug", value)}
        error={errors.storeSlug}
      />
      <BusinessDescriptionField
        value={values.description}
        onChange={(value) => onChange("description", value)}
      />
    </div>
  );
}
