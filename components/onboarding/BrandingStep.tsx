import { CoverUpload } from "@/components/onboarding/CoverUpload";
import { LogoUpload } from "@/components/onboarding/LogoUpload";
import { WebsiteTemplateSelector } from "@/components/onboarding/WebsiteTemplateSelector";
import type { OnboardingImageField, OnboardingValues } from "@/lib/onboarding";
import { recommendedTemplateForCategory } from "@/lib/store-templates";
import type { StoreTemplateId } from "@/lib/types";

// Step 3, "Branding": website template selection (pre-filled with the
// recommendation from Step 1's business category), then the optional logo
// and cover uploads.

type BrandingStepProps = {
  values: OnboardingValues;
  /** Called when the vendor switches website templates. */
  onTemplateChange?: (templateId: StoreTemplateId) => void;
  /** Called with a chosen picture, or null when it is removed. */
  onImageChange: (field: OnboardingImageField, file: File | null) => void;
};

export function BrandingStep({
  values,
  onTemplateChange,
  onImageChange,
}: BrandingStepProps) {
  const recommendedId =
    values.category !== ""
      ? recommendedTemplateForCategory(values.category)
      : undefined;

  return (
    <div className="space-y-8">
      {onTemplateChange !== undefined && (
        <div className="space-y-2.5">
          <div>
            <h2 className="font-heading text-base font-bold text-foreground">
              Website template
            </h2>
            <p className="mt-0.5 text-sm text-muted-foreground">
              Choose a design to see it with your branding in the preview.
            </p>
          </div>

          <WebsiteTemplateSelector
            value={values.templateId}
            recommendedId={recommendedId}
            name="onboarding-website-template"
            compact
            onChange={onTemplateChange}
          />
        </div>
      )}

      <div className="space-y-5 border-t border-border pt-5">
        <LogoUpload
          image={values.logo}
          onSelect={(file) => onImageChange("logo", file)}
          onRemove={() => onImageChange("logo", null)}
        />

        <CoverUpload
          image={values.cover}
          onSelect={(file) => onImageChange("cover", file)}
          onRemove={() => onImageChange("cover", null)}
        />
      </div>
    </div>
  );
}
