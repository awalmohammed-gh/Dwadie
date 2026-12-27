import { CoverUpload } from "@/components/onboarding/CoverUpload";
import { HeroStylePicker } from "@/components/onboarding/HeroStylePicker";
import { LogoUpload } from "@/components/onboarding/LogoUpload";
import { WebsiteTemplateSelector } from "@/components/onboarding/WebsiteTemplateSelector";
import type { OnboardingImageField, OnboardingValues } from "@/lib/onboarding";
import { sampleCovers, samplePhotosFor } from "@/lib/setup-samples";
import { businessTypeForCategory } from "@/lib/store-business-types";
import { recommendedHeroStyles } from "@/lib/store-heroes";
import { recommendedTemplateForCategory } from "@/lib/store-templates";
import type { StoreHeroStyle, StoreTemplateId } from "@/lib/types";

// Step 3, "Design" (17.36): the template, how the homepage opens, then the
// optional logo and cover. The first two are already chosen from what the
// vendor sells, so they can simply continue.

type DesignStepProps = {
  values: OnboardingValues;
  onTemplateChange: (templateId: StoreTemplateId) => void;
  onHeroStyleChange: (heroStyle: StoreHeroStyle) => void;
  /** Called with a chosen picture, or null when it is removed. */
  onImageChange: (field: OnboardingImageField, file: File | null) => void;
};

const headingStyles = "font-heading text-base font-bold text-foreground";
const helpStyles = "mt-0.5 mb-3 text-sm text-muted-foreground";

export function DesignStep({
  values,
  onTemplateChange,
  onHeroStyleChange,
  onImageChange,
}: DesignStepProps) {
  const { templateId, category, sells } = values;

  return (
    <div className="space-y-8">
      <section aria-labelledby="template-heading">
        <h2 id="template-heading" className={headingStyles}>
          Template
        </h2>
        <p className={helpStyles}>The colours and lettering. You can sell anything in any of them.</p>
        <WebsiteTemplateSelector
          value={templateId}
          recommendedId={recommendedTemplateForCategory(category)}
          name="onboarding-website-template"
          compact
          onChange={onTemplateChange}
        />
      </section>

      <section aria-labelledby="opening-heading">
        <h2 id="opening-heading" className={headingStyles}>
          Top of your homepage
        </h2>
        <p className={helpStyles}>The first thing customers see.</p>
        <HeroStylePicker
          value={values.heroStyle}
          recommended={recommendedHeroStyles(
            templateId,
            businessTypeForCategory(category),
            sells.length,
          )}
          templateId={templateId}
          coverSrc={values.cover?.previewUrl ?? sampleCovers[templateId]}
          productPhotos={samplePhotosFor({ category, sells }, templateId, 3)}
          name="onboarding-hero-style"
          onChange={onHeroStyleChange}
        />
      </section>

      <div className="space-y-5 border-t border-border pt-6">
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
