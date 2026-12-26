import { SettingsSection } from "@/components/settings/SettingsSection";
import { Input } from "@/components/ui/Input";
import { Switch } from "@/components/ui/Switch";
import { Textarea } from "@/components/ui/Textarea";
import { ButtonFields } from "@/components/website-editor/ButtonFields";
import { PictureField } from "@/components/website-editor/PictureField";
import { websiteLimits, type HomepageValues, type WebsiteChoice } from "@/lib/website-editor";

// The homepage's promotion in the website editor (17.11): a switch, then
// its heading, text, picture and button while it is on.
//
// Server Component: no state. The homepage form keeps the values.

type PromotionEditorProps = {
  values: HomepageValues;
  errors: Record<string, string | undefined>;
  onChange: <Field extends keyof HomepageValues>(
    field: Field,
    value: HomepageValues[Field],
  ) => void;
  categories: WebsiteChoice[];
  products: WebsiteChoice[];
};

const fieldsStyles = "flex flex-col gap-6";

export function PromotionEditor({
  values,
  errors,
  onChange,
  categories,
  products,
}: PromotionEditorProps) {
  return (
    <SettingsSection
      title="Promotion"
      description="A wide banner on your homepage, for an offer or a new collection."
    >
      <div className={fieldsStyles}>
        <Switch
          label="Show a promotion"
          name="showPromotion"
          checked={values.showPromotion}
          onChange={(event) => onChange("showPromotion", event.target.checked)}
        />

        {values.showPromotion && (
          <>
            <Input
              label="Heading"
              name="promotionHeading"
              value={values.promotionHeading}
              onChange={(event) => onChange("promotionHeading", event.target.value)}
              maxLength={websiteLimits.heading}
              error={errors.promotionHeading}
            />
            <Textarea
              label="Text (optional)"
              name="promotionText"
              value={values.promotionText}
              onChange={(event) => onChange("promotionText", event.target.value)}
              maxLength={websiteLimits.shortText}
            />
            <PictureField
              name="promotionPicture"
              picture={values.promotionPicture}
              description={values.promotionPictureDescription}
              onPictureChange={(picture) => onChange("promotionPicture", picture)}
              onDescriptionChange={(description) =>
                onChange("promotionPictureDescription", description)
              }
              error={errors.promotionPictureDescription}
            />
            <ButtonFields
              title="Button"
              name="promotionButton"
              label={values.promotionButtonLabel}
              page={values.promotionButtonPage}
              onLabelChange={(label) => onChange("promotionButtonLabel", label)}
              onPageChange={(page) => onChange("promotionButtonPage", page)}
              error={errors.promotionButtonLabel}
              categories={categories}
              products={products}
            />
          </>
        )}
      </div>
    </SettingsSection>
  );
}
