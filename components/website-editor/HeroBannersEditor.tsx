import { SettingsSection } from "@/components/settings/SettingsSection";
import { BannerFields } from "@/components/website-editor/BannerFields";
import type { HomepageValues, WebsiteChoice } from "@/lib/website-editor";

// The two small banners beside the homepage's opening picture (18.9), for a
// shop that opens with "Photo and banners". One left empty shows a category.
//
// Server Component: no state. The homepage form keeps the values.

type HeroBannersEditorProps = {
  values: HomepageValues;
  errors: Record<string, string | undefined>;
  onChange: <Field extends keyof HomepageValues>(
    field: Field,
    value: HomepageValues[Field],
  ) => void;
  categories: WebsiteChoice[];
  products: WebsiteChoice[];
};

const bannersStyles = "flex flex-col gap-6";

// Each banner in its own light box, like the rows of the other lists.
const bannerStyles = "rounded-xl border border-border p-4";
const bannerNameStyles = "mb-4 text-sm font-semibold text-foreground";

const banners = [
  { field: "firstBanner", name: "First banner" },
  { field: "secondBanner", name: "Second banner" },
] as const;

export function HeroBannersEditor({
  values,
  errors,
  onChange,
  categories,
  products,
}: HeroBannersEditorProps) {
  return (
    <SettingsSection
      title="Banners beside the opening picture"
      description="Two small banners of your own. One left empty shows one of your categories."
    >
      <div className={bannersStyles}>
        {banners.map(({ field, name }) => (
          <div key={field} role="group" aria-label={name} className={bannerStyles}>
            <p className={bannerNameStyles}>{name}</p>
            <BannerFields
              name={field}
              values={values[field]}
              errors={errors}
              onChange={(banner) => onChange(field, banner)}
              categories={categories}
              products={products}
            />
          </div>
        ))}
      </div>
    </SettingsSection>
  );
}
