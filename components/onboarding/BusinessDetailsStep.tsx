import { Sparkles } from "lucide-react";
import { BusinessCategoryField } from "@/components/onboarding/BusinessCategoryField";
import { BusinessDescriptionField } from "@/components/onboarding/BusinessDescriptionField";
import { BusinessNameField } from "@/components/onboarding/BusinessNameField";
import { BusinessSlugField } from "@/components/onboarding/BusinessSlugField";
import type {
  OnboardingErrors,
  OnboardingTextField,
  OnboardingValues,
} from "@/lib/onboarding";
import {
  recommendedTemplateForCategory,
  templateDefinitionFor,
} from "@/lib/store-templates";

// Step 1, "Business": the name, the store link, the category (with live
// automatic website template recommendation) and the description, 24px apart.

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
  const recommendedTemplate =
    values.category !== ""
      ? templateDefinitionFor(recommendedTemplateForCategory(values.category))
      : undefined;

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

      <div>
        <BusinessCategoryField
          value={values.category}
          onChange={(value) => onChange("category", value)}
          error={errors.category}
        />

        {recommendedTemplate !== undefined && (
          <div className="mt-3 flex gap-2.5 rounded-xl border border-primary/10 bg-primary-soft/55 px-3.5 py-2.5 text-sm">
            <Sparkles
              aria-hidden="true"
              className="mt-0.5 size-4.5 shrink-0 text-primary"
            />
            <div>
              <p className="font-semibold text-primary">{recommendedTemplate.label} is recommended</p>
              <p className="mt-0.5 text-xs leading-5 text-muted-foreground">{recommendedTemplate.description}</p>
            </div>
          </div>
        )}
      </div>

      <BusinessDescriptionField
        value={values.description}
        onChange={(value) => onChange("description", value)}
      />
    </div>
  );
}
