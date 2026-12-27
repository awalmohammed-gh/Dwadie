import { BusinessDescriptionField } from "@/components/onboarding/BusinessDescriptionField";
import { BusinessNameField } from "@/components/onboarding/BusinessNameField";
import { ProductKindPicker } from "@/components/onboarding/ProductKindPicker";
import { SettingsSection } from "@/components/settings/SettingsSection";
import type { KindsChoice } from "@/lib/product-kinds";
import type { BusinessSettingsTextField, BusinessSettingsValues } from "@/lib/settings";

// The business's public details (12.5): its name, store link, what it sells
// and description, using the approved onboarding fields (6.4 to 6.6, ST6).
//
// The store link is shown but can't be changed here (ST7): changing it
// would break every link already shared.
//
// Server Component: no state. The tab's form keeps the values.

type BusinessProfileEditorProps = {
  values: BusinessSettingsValues;
  /** The messages to show now, by field name. */
  errors: Record<string, string | undefined>;
  onChange: (field: BusinessSettingsTextField, value: string) => void;
  onKindsChange: (kinds: KindsChoice) => void;
  /** The store link as shown, e.g. "dwadie.co/amasfashion". */
  storeLink: string;
};

// ── Styles ───────────────────────────────────────────────────

// The fields one under another, 24px apart, no wider than 640px.
const fieldsStyles = "flex max-w-160 flex-col gap-6";

// The store link: a label like the Input's, the link in a grey box the
// same height as the fields, and a grey note under it.
const linkLabelStyles = "mb-2 block text-sm font-medium text-foreground";
const linkBoxStyles =
  "flex min-h-12 items-center rounded-control border border-border bg-muted px-4 " +
  "text-base text-foreground";
const linkNoteStyles = "mt-1.5 text-sm text-muted-foreground";

export function BusinessProfileEditor({
  values,
  errors,
  onChange,
  onKindsChange,
  storeLink,
}: BusinessProfileEditorProps) {
  return (
    <SettingsSection
      title="Business profile"
      description="How customers see your business on your store page and the marketplace."
    >
      <div className={fieldsStyles}>
        <BusinessNameField
          value={values.businessName}
          onChange={(value) => onChange("businessName", value)}
          error={errors.businessName}
        />

        <div>
          <p className={linkLabelStyles}>Store link</p>
          <p className={linkBoxStyles}>{storeLink}</p>
          <p className={linkNoteStyles}>
            Your store link can&apos;t be changed here, so links you have shared keep
            working.
          </p>
        </div>

        <ProductKindPicker
          legend="What you sell"
          value={{ category: values.category, sells: values.sells }}
          onChange={onKindsChange}
          error={errors.sells}
        />
        <BusinessDescriptionField
          value={values.description}
          onChange={(value) => onChange("description", value)}
        />
      </div>
    </SettingsSection>
  );
}
