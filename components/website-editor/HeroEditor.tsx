import { SettingsSection } from "@/components/settings/SettingsSection";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { ButtonFields } from "@/components/website-editor/ButtonFields";
import { PictureField } from "@/components/website-editor/PictureField";
import { websiteLimits, type HomepageValues, type WebsiteChoice } from "@/lib/website-editor";

// The homepage's opening section in the website editor (17.11): the short
// line, heading, sentence, picture and one or two buttons.
//
// Server Component: no state. The homepage form keeps the values.

type HeroEditorProps = {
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

export function HeroEditor({
  values,
  errors,
  onChange,
  categories,
  products,
}: HeroEditorProps) {
  return (
    <SettingsSection
      title="Opening section"
      description="The first thing customers see on your homepage."
    >
      <div className={fieldsStyles}>
        <Input
          label="Short line above the heading (optional)"
          name="eyebrow"
          value={values.eyebrow}
          onChange={(event) => onChange("eyebrow", event.target.value)}
          maxLength={websiteLimits.eyebrow}
          placeholder="New season"
        />
        <Input
          label="Heading"
          name="heading"
          value={values.heading}
          onChange={(event) => onChange("heading", event.target.value)}
          maxLength={websiteLimits.heading}
          error={errors.heading}
        />
        <Textarea
          label="Text"
          name="text"
          value={values.text}
          onChange={(event) => onChange("text", event.target.value)}
          maxLength={websiteLimits.shortText}
          error={errors.text}
        />
        <PictureField
          name="picture"
          picture={values.picture}
          description={values.pictureDescription}
          onPictureChange={(picture) => onChange("picture", picture)}
          onDescriptionChange={(description) => onChange("pictureDescription", description)}
          error={errors.pictureDescription}
        />
        <ButtonFields
          title="Main button"
          name="button"
          label={values.buttonLabel}
          page={values.buttonPage}
          onLabelChange={(label) => onChange("buttonLabel", label)}
          onPageChange={(page) => onChange("buttonPage", page)}
          error={errors.buttonLabel}
          categories={categories}
          products={products}
        />
        <ButtonFields
          title="Second button"
          name="secondButton"
          label={values.secondButtonLabel}
          page={values.secondButtonPage}
          onLabelChange={(label) => onChange("secondButtonLabel", label)}
          onPageChange={(page) => onChange("secondButtonPage", page)}
          helperText="Leave empty for only one button."
          categories={categories}
          products={products}
        />
      </div>
    </SettingsSection>
  );
}
