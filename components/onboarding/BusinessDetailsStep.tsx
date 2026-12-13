import { BusinessCategoryField } from "@/components/onboarding/BusinessCategoryField";
import { BusinessDescriptionField } from "@/components/onboarding/BusinessDescriptionField";
import { BusinessNameField } from "@/components/onboarding/BusinessNameField";
import { BusinessSlugField } from "@/components/onboarding/BusinessSlugField";
import type { OnboardingErrors, OnboardingTextField, OnboardingValues } from "@/lib/onboarding";

// Step 1, "Business": the name, the store link, the category and the
// description, 24px apart. Part of the onboarding flow (6.19).

type BusinessDetailsStepProps = {
  values: OnboardingValues;
  /** The messages to show now (empty until Continue is first pressed). */
  errors: OnboardingErrors;
  onChange: (field: OnboardingTextField, value: string) => void;
};

export function BusinessDetailsStep({ values, errors, onChange }: BusinessDetailsStepProps) {
  return (
    <div className="space-y-6">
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
      <BusinessCategoryField
        value={values.category}
        onChange={(value) => onChange("category", value)}
        error={errors.category}
      />
      <BusinessDescriptionField
        value={values.description}
        onChange={(value) => onChange("description", value)}
      />
    </div>
  );
}
