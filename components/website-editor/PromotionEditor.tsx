import { SettingsSection } from "@/components/settings/SettingsSection";
import { Switch } from "@/components/ui/Switch";
import { BannerFields } from "@/components/website-editor/BannerFields";
import type { HomepageValues, WebsiteChoice } from "@/lib/website-editor";

// The homepage's promotion in the website editor (17.11): a switch, then its
// words, picture and button while it is on. Some templates have room for a
// second banner beside it (18.9). Switching either off keeps its words.
//
// Server Component: no state. The homepage form keeps the values.

type PromotionEditorProps = {
  values: HomepageValues;
  errors: Record<string, string | undefined>;
  onChange: <Field extends keyof HomepageValues>(
    field: Field,
    value: HomepageValues[Field],
  ) => void;
  /** Whether the template shows a second banner (hasSecondPromotion). */
  hasSecond: boolean;
  /** Whether it shows words above the headings (hasPromotionEyebrow). */
  hasEyebrow: boolean;
  categories: WebsiteChoice[];
  products: WebsiteChoice[];
};

const fieldsStyles = "flex flex-col gap-6";

// The second banner: a line above it, with room on both sides.
const secondStyles = "flex flex-col gap-6 border-t border-border pt-6";

export function PromotionEditor({
  values,
  errors,
  onChange,
  hasSecond,
  hasEyebrow,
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
          description="Switching it off keeps your words for next time."
          name="showPromotion"
          checked={values.showPromotion}
          onChange={(event) => onChange("showPromotion", event.target.checked)}
        />

        {values.showPromotion && (
          <BannerFields
            name="promotion"
            values={values.promotion}
            errors={errors}
            onChange={(promotion) => onChange("promotion", promotion)}
            hasEyebrow={hasEyebrow}
            categories={categories}
            products={products}
          />
        )}

        {values.showPromotion && hasSecond && (
          <div role="group" aria-label="Second banner" className={secondStyles}>
            <Switch
              label="Show a second banner beside it"
              name="showSecondPromotion"
              checked={values.showSecondPromotion}
              onChange={(event) => onChange("showSecondPromotion", event.target.checked)}
            />
            {values.showSecondPromotion && (
              <BannerFields
                name="secondPromotion"
                values={values.secondPromotion}
                errors={errors}
                onChange={(secondPromotion) => onChange("secondPromotion", secondPromotion)}
                hasEyebrow={hasEyebrow}
                categories={categories}
                products={products}
              />
            )}
          </div>
        )}
      </div>
    </SettingsSection>
  );
}
