"use client";

import { useState } from "react";
import { WebsiteTemplateSelector } from "@/components/onboarding/WebsiteTemplateSelector";
import { AccentColorSelector } from "@/components/settings/AccentColorSelector";
import { CoverEditor } from "@/components/settings/CoverEditor";
import { LogoEditor } from "@/components/settings/LogoEditor";
import { SaveSettingsActions } from "@/components/settings/SaveSettingsActions";
import { SettingsSection } from "@/components/settings/SettingsSection";
import { StorePreview } from "@/components/settings/StorePreview";
import { useSettingsForm } from "@/components/settings/useSettingsForm";
import type { UploadedImage } from "@/lib/onboarding";
import {
  checkAccentColor,
  initialBrandingSettings,
  initialBusinessSettings,
} from "@/lib/settings";
import { recommendedTemplateForCategory } from "@/lib/store-templates";

// The Branding tab (ST1): the logo (12.6), the cover (12.7) and the accent
// colour (12.9), with the store preview (12.10) beside them from 1024px
// and under them on smaller screens, then Cancel and Save (12.16, ST9).
//
// The preview follows every change before it is saved.
//
// Client Component: it keeps the values (useSettingsForm) and what is
// typed in the HEX box.

type PictureField = "logo" | "cover";

// ── Styles ───────────────────────────────────────────────────

// The panels and the preview: one column, then from 1024px the panels on
// the left and a 320px preview on the right, 24px apart.
const layoutStyles =
  "grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start";

// The panels one under another, 24px apart.
const panelsStyles = "flex flex-col gap-6";

// From 1024px the preview stays in view while the panels scroll, 24px
// under the dashboard's top bar.
const previewColumnStyles = "lg:sticky lg:top-24";

// The note under the preview: 13px grey.
const previewNoteStyles = "mt-3 text-[13px] text-muted-foreground";

// The buttons, 24px under everything.
const actionsStyles = "mt-6";

/** A picture's preview address made on this device (blob:), which must be
    let go once nothing shows it. Pictures already on the site aren't. */
function isDevicePreview(image: UploadedImage | null): image is UploadedImage {
  return image !== null && image.previewUrl.startsWith("blob:");
}

export function BrandingSettingsForm() {
  // What is typed in the HEX box. Not a saved value: only the colour it
  // gives is saved.
  const [typedColor, setTypedColor] = useState("");

  const form = useSettingsForm({
    initialValues: initialBrandingSettings,
    checkValues: () => ({ accentColor: checkAccentColor(typedColor) }),
    onCancel: () => {
      setTypedColor("");
      releaseUnsavedPicture("logo");
      releaseUnsavedPicture("cover");
    },
  });

  /** Lets the browser free a picture that was chosen but not saved, once
      it is replaced, removed or cancelled. Saved pictures are kept: there
      is no server to upload them to yet. */
  function releaseUnsavedPicture(field: PictureField) {
    const image = form.values[field];
    if (isDevicePreview(image) && image !== form.savedValues[field]) {
      URL.revokeObjectURL(image.previewUrl);
    }
  }

  function choosePicture(field: PictureField, file: File) {
    releaseUnsavedPicture(field);
    form.updateValue(field, { fileName: file.name, previewUrl: URL.createObjectURL(file) });
  }

  function removePicture(field: PictureField) {
    releaseUnsavedPicture(field);
    form.updateValue(field, null);
  }

  const { templateId, logo, cover, accentColor } = form.values;
  const storeDetails = `${initialBusinessSettings.category} · ${initialBusinessSettings.city}`;
  const recommendedTemplateId = recommendedTemplateForCategory(
    initialBusinessSettings.category,
  );

  return (
    <form noValidate onSubmit={form.save}>
      <div className={layoutStyles}>
        <div className={panelsStyles}>
          <SettingsSection
            title="Website template"
            description="Switch your store's website layout at any time without losing your products, categories or orders."
          >
            <WebsiteTemplateSelector
              value={templateId}
              recommendedId={recommendedTemplateId}
              name="settings-website-template"
              onChange={(nextTemplate) =>
                form.updateValue("templateId", nextTemplate)
              }
            />
          </SettingsSection>
          <LogoEditor
            image={logo}
            savedImage={form.savedValues.logo}
            onSelect={(file) => choosePicture("logo", file)}
            onRemove={() => removePicture("logo")}
          />
          <CoverEditor
            image={cover}
            savedImage={form.savedValues.cover}
            onSelect={(file) => choosePicture("cover", file)}
            onRemove={() => removePicture("cover")}
          />
          <SettingsSection
            title="Accent colour"
            description="Used for prices and buttons on your store page."
          >
            <AccentColorSelector
              value={accentColor}
              onChange={(color) => form.updateValue("accentColor", color)}
              typedColor={typedColor}
              onTypedColorChange={setTypedColor}
              showError={form.hasTriedToSave}
            />
          </SettingsSection>
        </div>

        <div className={previewColumnStyles}>
          <StorePreview
            storeName={initialBusinessSettings.businessName}
            storeDetails={storeDetails}
            logoSrc={logo?.previewUrl}
            coverSrc={cover?.previewUrl}
            accentColor={accentColor}
          />
          <p className={previewNoteStyles}>
            Your store page will use the accent colour in a later update.
          </p>
        </div>
      </div>

      <SaveSettingsActions
        hasChanges={form.hasChanges}
        onCancel={form.cancel}
        statusMessage={form.statusMessage}
        statusRef={form.statusRef}
        className={actionsStyles}
      />
    </form>
  );
}
