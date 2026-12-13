import { CoverUpload } from "@/components/onboarding/CoverUpload";
import { LogoUpload } from "@/components/onboarding/LogoUpload";
import type { OnboardingImageField, OnboardingValues } from "@/lib/onboarding";

// Step 3, "Branding": the logo, then the cover, 32px apart. Both optional.
// Part of the onboarding flow (6.19).

type BrandingStepProps = {
  values: OnboardingValues;
  /** Called with a chosen picture, or null when it is removed. */
  onImageChange: (field: OnboardingImageField, file: File | null) => void;
};

export function BrandingStep({ values, onImageChange }: BrandingStepProps) {
  return (
    <div className="space-y-8">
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
  );
}
