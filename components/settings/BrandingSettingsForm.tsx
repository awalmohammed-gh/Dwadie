"use client";

import { useState } from "react";
import { AccentColorSelector } from "@/components/settings/AccentColorSelector";
import { CoverEditor } from "@/components/settings/CoverEditor";
import { LogoEditor } from "@/components/settings/LogoEditor";
import { SaveSettingsActions } from "@/components/settings/SaveSettingsActions";
import { SettingsSection } from "@/components/settings/SettingsSection";
import { StorePreview } from "@/components/settings/StorePreview";
import { useSettingsForm } from "@/components/settings/useSettingsForm";
import { SavedWebsite } from "@/components/website-editor/SavedWebsite";
import { websiteNotSavedMessage } from "@/components/website-editor/useWebsiteForm";
import type { UploadedImage } from "@/lib/onboarding";
import {
  initialBrandingSettings,
  initialBusinessSettings,
  type BrandingSettingsValues,
} from "@/lib/settings";
import {
  checkDetailColour,
  checkMainColour,
  storeColours,
  websiteSwatches,
} from "@/lib/store-colours";
import type { StoreWebsite } from "@/lib/types";
import { saveWebsiteChanges } from "@/lib/website-store";

// The Branding tab (ST1): the logo (12.6), the cover (12.7) and the store
// website's two colours (12.9, 17.16), with the store preview (12.10) beside
// them from 1024px and under them on smaller screens, then Cancel and Save
// (12.16, ST9).
//
// Saved colours show on the store's website. The logo and cover do not yet:
// they need somewhere to be uploaded to.
//
// The preview follows every change before it is saved.
//
// Client Component: it keeps the values (useSettingsForm) and what is
// typed in the HEX boxes.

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

/** Gives the form the website as last saved in this browser. */
export function BrandingSettingsForm({ builtWebsite }: { builtWebsite: StoreWebsite }) {
  return (
    <SavedWebsite builtWebsite={builtWebsite}>
      {(website) => <BrandingFields website={website} />}
    </SavedWebsite>
  );
}

function BrandingFields({ website }: { website: StoreWebsite }) {
  // What is typed in the HEX boxes. Not saved values: only the colours
  // they give are saved.
  const [typedMainColor, setTypedMainColor] = useState("");
  const [typedDetailColor, setTypedDetailColor] = useState("");

  const shownColours = storeColours(website.brandColours);
  const initialValues: BrandingSettingsValues = {
    ...initialBrandingSettings,
    mainColor: shownColours.primary,
    detailColor: shownColours.accent,
  };

  const form = useSettingsForm({
    initialValues,
    checkValues: () => ({
      mainColor: checkMainColour(typedMainColor),
      detailColor: checkDetailColour(typedDetailColor),
    }),
    saveValues: (values) => {
      const brandColours = { primary: values.mainColor, accent: values.detailColor };
      if (saveWebsiteChanges(website, { brandColours })) {
        return undefined;
      }
      return websiteNotSavedMessage;
    },
    onCancel: () => {
      setTypedMainColor("");
      setTypedDetailColor("");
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

  const { logo, cover, mainColor, detailColor } = form.values;
  const storeDetails = `${initialBusinessSettings.category} · ${initialBusinessSettings.city}`;

  return (
    <form noValidate onSubmit={form.save}>
      <div className={layoutStyles}>
        <div className={panelsStyles}>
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
            title="Main colour"
            description="Buttons, links, the bar at the top and the bottom of your website."
          >
            <AccentColorSelector
              name="mainColor"
              swatches={websiteSwatches}
              checkColor={checkMainColour}
              value={mainColor}
              onChange={(color) => form.updateValue("mainColor", color)}
              typedColor={typedMainColor}
              onTypedColorChange={setTypedMainColor}
              showError={form.hasTriedToSave}
            />
          </SettingsSection>
          <SettingsSection
            title="Detail colour"
            description="Prices and small details on your website."
          >
            <AccentColorSelector
              name="detailColor"
              swatches={websiteSwatches}
              checkColor={checkDetailColour}
              helperText="A HEX colour dark enough to read on white."
              contrastLabel="On white"
              value={detailColor}
              onChange={(color) => form.updateValue("detailColor", color)}
              typedColor={typedDetailColor}
              onTypedColorChange={setTypedDetailColor}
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
            accentColor={mainColor}
            priceColor={detailColor}
          />
          <p className={previewNoteStyles}>
            Saved colours show on your website, for now only in this browser. A new logo
            or cover isn&apos;t shown there yet.
          </p>
        </div>
      </div>

      <SaveSettingsActions
        hasChanges={form.hasChanges}
        onCancel={form.cancel}
        statusMessage={form.statusMessage}
        isProblem={form.saveFailed}
        statusRef={form.statusRef}
        className={actionsStyles}
      />
    </form>
  );
}
