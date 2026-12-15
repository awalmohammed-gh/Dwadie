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

const recommendationBoxStyles =
  "mt-3 flex items-start gap-3 rounded-xl border border-primary/20 " +
  "bg-primary-soft/60 px-4 py-3 text-sm text-foreground";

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

      <div>
        <BusinessCategoryField
          value={values.category}
          onChange={(value) => onChange("category", value)}
          error={errors.category}
        />

        {recommendedTemplate !== undefined && (
          <div role="status" className={recommendationBoxStyles}>
            <Sparkles
              aria-hidden="true"
              className="mt-0.5 size-4.5 shrink-0 text-primary"
            />
            <div>
              <p className="font-semibold text-primary">
                Recommended website template: {recommendedTemplate.label}
              </p>
              <p className="mt-0.5 text-xs leading-5 text-muted-foreground">
                {recommendedTemplate.description} You can customize or switch
                templates in the Branding step without losing your products.
              </p>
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
