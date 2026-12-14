import { SettingsSection } from "@/components/settings/SettingsSection";
import { SocialPlatformField } from "@/components/settings/SocialPlatformField";
import { socialPlatformOrder, type SocialSettingsValues } from "@/lib/settings";
import type { SocialPlatform } from "@/lib/types";

// The store's social accounts (12.12): one field (12.11) per platform,
// WhatsApp, Instagram, Facebook and TikTok, all optional. Filled ones show
// as round icons in the store's footer (10.26).
//
// Server Component: no state. The tab's form keeps the values.

type SocialLinksEditorProps = {
  values: SocialSettingsValues;
  /** The messages to show now, by platform. */
  errors: Partial<Record<SocialPlatform, string>>;
  onChange: (platform: SocialPlatform, value: string) => void;
};

// The fields one under another, 20px apart, no wider than 560px.
const fieldsStyles = "flex max-w-140 flex-col gap-5";

export function SocialLinksEditor({ values, errors, onChange }: SocialLinksEditorProps) {
  return (
    <SettingsSection
      title="Social links"
      description="Add your store's own accounts. They show as icons at the bottom of your store page."
    >
      <div className={fieldsStyles}>
        {socialPlatformOrder.map((platform) => (
          <SocialPlatformField
            key={platform}
            platform={platform}
            value={values[platform]}
            onChange={(value) => onChange(platform, value)}
            error={errors[platform]}
          />
        ))}
      </div>
    </SettingsSection>
  );
}
