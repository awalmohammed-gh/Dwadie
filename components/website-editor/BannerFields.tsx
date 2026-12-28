import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { ButtonFields } from "@/components/website-editor/ButtonFields";
import { PictureField } from "@/components/website-editor/PictureField";
import { websiteLimits, type PromotionValues, type WebsiteChoice } from "@/lib/website-editor";

// The boxes of one banner on the homepage (17.11, 18.9): its heading, text,
// picture and button. Boutique's also have a few words above the heading. The promotions and the small banners beside the opening
// picture all use them.
//
// Server Component: no state. The homepage form keeps the values.

type BannerFieldsProps = {
  /** Starts the boxes' names, e.g. "promotion" for "promotion.heading". */
  name: string;
  values: PromotionValues;
  errors: Record<string, string | undefined>;
  onChange: (values: PromotionValues) => void;
  categories: WebsiteChoice[];
  products: WebsiteChoice[];
  /** Whether the template shows words above the heading (hasPromotionEyebrow). */
  hasEyebrow?: boolean;
};

const fieldsStyles = "flex flex-col gap-6";

export function BannerFields({
  name,
  values,
  errors,
  onChange,
  categories,
  products,
  hasEyebrow = false,
}: BannerFieldsProps) {
  return (
    <div className={fieldsStyles}>
      {hasEyebrow && (
        <Input
          label="Words above the heading (optional)"
          name={`${name}.eyebrow`}
          value={values.eyebrow}
          onChange={(event) => onChange({ ...values, eyebrow: event.target.value })}
          maxLength={websiteLimits.eyebrow}
        />
      )}
      <Input
        label="Heading"
        name={`${name}.heading`}
        value={values.heading}
        onChange={(event) => onChange({ ...values, heading: event.target.value })}
        maxLength={websiteLimits.heading}
        error={errors[`${name}.heading`]}
      />
      <Textarea
        label="Text (optional)"
        name={`${name}.text`}
        value={values.text}
        onChange={(event) => onChange({ ...values, text: event.target.value })}
        maxLength={websiteLimits.shortText}
      />
      <PictureField
        name={`${name}.picture`}
        picture={values.picture}
        description={values.pictureDescription}
        onChange={(picture, pictureDescription) =>
          onChange({ ...values, picture, pictureDescription })
        }
        error={errors[`${name}.pictureDescription`]}
      />
      <ButtonFields
        title="Button"
        name={`${name}.button`}
        label={values.buttonLabel}
        page={values.buttonPage}
        onLabelChange={(buttonLabel) => onChange({ ...values, buttonLabel })}
        onPageChange={(buttonPage) => onChange({ ...values, buttonPage })}
        error={errors[`${name}.buttonLabel`]}
        categories={categories}
        products={products}
      />
    </div>
  );
}
