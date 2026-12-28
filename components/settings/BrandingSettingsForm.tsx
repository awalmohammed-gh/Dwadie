"use client";

import { useState } from "react";
import { useVendorDashboard } from "@/components/dashboard/VendorDashboardProvider";
import { useVendorProducts } from "@/components/products/useVendorProducts";
import { HeroStylePicker } from "@/components/onboarding/HeroStylePicker";
import { WebsiteTemplateSelector } from "@/components/onboarding/WebsiteTemplateSelector";
import { AccentColorSelector } from "@/components/settings/AccentColorSelector";
import { CoverEditor } from "@/components/settings/CoverEditor";
import { LogoEditor } from "@/components/settings/LogoEditor";
import { SaveSettingsActions } from "@/components/settings/SaveSettingsActions";
import { SettingsSection } from "@/components/settings/SettingsSection";
import { StorePreview } from "@/components/settings/StorePreview";
import { useSettingsForm } from "@/components/settings/useSettingsForm";
import { SavedWebsite } from "@/components/website-editor/SavedWebsite";
import { websiteNotSavedMessage } from "@/components/website-editor/useWebsiteForm";
import { formatCedis } from "@/lib/format-price";
import { mainPhoto, priceToPay } from "@/lib/product-list";
import type { BrandingSettingsValues } from "@/lib/settings";
import {
  checkDetailColour,
  checkMainColour,
  detailColourSwatches,
  detailColourWorks,
  mainColourSwatches,
  mainColourWorks,
  storeColoursForTemplate,
} from "@/lib/store-colours";
import { sampleCovers, samplePhotosFor } from "@/lib/setup-samples";
import { recommendedHeroStyles, templateHeroStyle } from "@/lib/store-heroes";
import { recommendedTemplateForCategory } from "@/lib/store-templates";
import type {
  StoreBrandColours,
  StoreHeroStyle,
  StorePictures,
  StoreTemplateId,
  StoreWebsite,
} from "@/lib/types";
import { coverChanges, uploadedImageAt } from "@/lib/website-editor";
import { logoLongestSide, preparePicture } from "@/lib/website-picture";
import { saveWebsiteChanges, type WebsiteChanges } from "@/lib/website-store";

// The Branding tab (ST1): the website template, the logo (12.6), the cover
// (12.7) and the store website's two colours (12.9, 17.16), with the store
// preview (12.10) beside them from 1024px and under them on smaller screens,
// then Cancel and Save (12.16, ST9). What is saved shows on the store's
// website (17.18).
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

type BrandingSettingsFormProps = {
  /** The website and pictures the page was built with. */
  builtWebsite: StoreWebsite;
  builtPictures: StorePictures;
};

/** Gives the form the website as last saved in this browser. */
export function BrandingSettingsForm({
  builtWebsite,
  builtPictures,
}: BrandingSettingsFormProps) {
  return (
    <SavedWebsite builtWebsite={builtWebsite}>
      {(website) => (
        <BrandingFields website={website} pictures={website.pictures ?? builtPictures} />
      )}
    </SavedWebsite>
  );
}

/** The colours to save. A colour that is the template's own is left out, so
    the website follows its template until the vendor chooses another. */
function chosenColours(values: BrandingSettingsValues): StoreBrandColours | undefined {
  const own = storeColoursForTemplate(values.templateId);
  const colours: StoreBrandColours = {};
  if (values.mainColor !== own.action) {
    colours.primary = values.mainColor;
  }
  if (values.detailColor !== own.accent) {
    colours.accent = values.detailColor;
  }
  if (colours.primary === undefined && colours.accent === undefined) {
    return undefined;
  }
  return colours;
}

/** The opening to save. The template's own is left out, so the website follows
    its template until the vendor chooses another. */
function chosenHeroStyle(
  { templateId, heroStyle }: BrandingSettingsValues,
  website: StoreWebsite,
): StoreHeroStyle | undefined {
  if (heroStyle === templateHeroStyle(templateId, website.businessType)) {
    return undefined;
  }
  return heroStyle;
}

type BrandingFieldsProps = {
  website: StoreWebsite;
  /** The logo and cover as last saved. */
  pictures: StorePictures;
};

function BrandingFields({ website, pictures }: BrandingFieldsProps) {
  const { business, settings } = useVendorDashboard();
  const businessSettings = settings.business;

  // The picture box whose last file the browser could not open.
  const [unreadablePicture, setUnreadablePicture] = useState<PictureField>();

  // What is typed in the HEX boxes. Not saved values: only the colours
  // they give are saved.
  const [typedMainColor, setTypedMainColor] = useState("");
  const [typedDetailColor, setTypedDetailColor] = useState("");

  const shownColours = storeColoursForTemplate(website.templateId, website.brandColours);
  const initialValues: BrandingSettingsValues = {
    templateId: website.templateId,
    heroStyle: website.heroStyle ?? templateHeroStyle(website.templateId, website.businessType),
    logo: uploadedImageAt(pictures.logo),
    cover: uploadedImageAt(pictures.cover),
    mainColor: shownColours.action,
    detailColor: shownColours.accent,
  };

  const form = useSettingsForm({
    initialValues,
    checkValues: (values) => ({
      mainColor: checkMainColour(typedMainColor, values.templateId),
      detailColor: checkDetailColour(typedDetailColor, values.templateId),
    }),
    saveValues: (values) => {
      const newPictures: StorePictures = {
        logo: values.logo?.previewUrl,
        cover: values.cover?.previewUrl,
      };

      // The parts of the website that show the cover follow the new one.
      let followingChanges: WebsiteChanges = {};
      if (newPictures.cover !== pictures.cover) {
        followingChanges = coverChanges(
          website,
          businessSettings.businessName,
          pictures.cover,
          newPictures.cover,
        );
      }

      if (
        saveWebsiteChanges(website, {
          templateId: values.templateId,
          heroStyle: chosenHeroStyle(values, website),
          brandColours: chosenColours(values),
          pictures: newPictures,
          ...followingChanges,
        })
      ) {
        return undefined;
      }
      return websiteNotSavedMessage;
    },
    onCancel: () => {
      setTypedMainColor("");
      setTypedDetailColor("");
      setUnreadablePicture(undefined);
    },
  });

  /** Changes the template. A colour the vendor chose stays when it can be
      read in the new template; otherwise the new template's own is used. */
  function chooseTemplate(nextTemplate: StoreTemplateId) {
    const { templateId, mainColor, detailColor } = form.values;
    const oldColours = storeColoursForTemplate(templateId);
    const newColours = storeColoursForTemplate(nextTemplate);

    // An opening the vendor chose stays; the old template's own does not.
    if (form.values.heroStyle === templateHeroStyle(templateId, website.businessType)) {
      form.updateValue("heroStyle", templateHeroStyle(nextTemplate, website.businessType));
    }
    form.updateValue("templateId", nextTemplate);
    if (mainColor === oldColours.action || !mainColourWorks(mainColor, nextTemplate)) {
      setTypedMainColor("");
      form.updateValue("mainColor", newColours.action);
    }
    if (detailColor === oldColours.accent || !detailColourWorks(detailColor, nextTemplate)) {
      setTypedDetailColor("");
      form.updateValue("detailColor", newColours.accent);
    }
  }

  async function choosePicture(field: PictureField, file: File) {
    const address = await preparePicture(
      file,
      field === "logo" ? logoLongestSide : undefined,
    );
    if (address === undefined) {
      setUnreadablePicture(field);
      return;
    }
    setUnreadablePicture(undefined);
    form.updateValue(field, { fileName: file.name, previewUrl: address });
  }

  function removePicture(field: PictureField) {
    setUnreadablePicture(undefined);
    form.updateValue(field, null);
  }

  const { templateId, heroStyle, logo, cover, mainColor, detailColor } = form.values;
  // The drawings use the shop's own products. A shop without photos yet has
  // sample ones of what it sells.
  const { products } = useVendorProducts();
  const onSale = products.filter(({ status }) => status === "published");
  const ownPhotos = onSale.flatMap((product) => mainPhoto(product) ?? []);
  const previewProducts = onSale.map((product) => ({
    name: product.name,
    price: formatCedis(priceToPay(product)),
    imageSrc: mainPhoto(product),
  }));

  const storeDetails = `${business.category} · ${businessSettings.city}`;
  const recommendedTemplateId = recommendedTemplateForCategory(business.category);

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
              onChange={chooseTemplate}
            />
          </SettingsSection>
          <SettingsSection
            title="Top of your homepage"
            description="How your homepage opens. The words and photo stay the same."
          >
            <HeroStylePicker
              value={heroStyle}
              recommended={recommendedHeroStyles(
                templateId,
                website.businessType,
                businessSettings.sells.length,
              )}
              templateId={templateId}
              coverSrc={website.hero.image?.src ?? sampleCovers[templateId]}
              productPhotos={
                ownPhotos.length > 0
                  ? ownPhotos.slice(0, 3)
                  : samplePhotosFor(businessSettings, templateId, 3)
              }
              name="settings-hero-style"
              onChange={(style) => form.updateValue("heroStyle", style)}
            />
          </SettingsSection>
          <LogoEditor
            image={logo}
            savedImage={form.savedValues.logo}
            couldNotRead={unreadablePicture === "logo"}
            onSelect={(file) => choosePicture("logo", file)}
            onRemove={() => removePicture("logo")}
          />
          <CoverEditor
            image={cover}
            savedImage={form.savedValues.cover}
            couldNotRead={unreadablePicture === "cover"}
            onSelect={(file) => choosePicture("cover", file)}
            onRemove={() => removePicture("cover")}
          />
          <SettingsSection
            title="Main colour"
            description="Buttons, links, the bar at the top and the bottom of your website."
          >
            <AccentColorSelector
              name="mainColor"
              swatches={mainColourSwatches(templateId)}
              checkColor={(text) => checkMainColour(text, templateId)}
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
              swatches={detailColourSwatches(templateId)}
              checkColor={(text) => checkDetailColour(text, templateId)}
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
            storeName={businessSettings.businessName}
            storeDetails={storeDetails}
            products={previewProducts}
            logoSrc={logo?.previewUrl}
            coverSrc={cover?.previewUrl}
            accentColor={mainColor}
            priceColor={detailColor}
          />
          <p className={previewNoteStyles}>
            Saved changes show on your website and in the marketplace, for now only in
            this browser.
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
