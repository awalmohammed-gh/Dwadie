"use client";

import { HeroEditor } from "@/components/website-editor/HeroEditor";
import { HighlightsEditor } from "@/components/website-editor/HighlightsEditor";
import { FeaturedPicker } from "@/components/website-editor/FeaturedPicker";
import { PromotionEditor } from "@/components/website-editor/PromotionEditor";
import { SavedWebsite } from "@/components/website-editor/SavedWebsite";
import { useWebsiteForm } from "@/components/website-editor/useWebsiteForm";
import { WebsiteForm } from "@/components/website-editor/WebsiteForm";
import { SettingsSection } from "@/components/settings/SettingsSection";
import { Input } from "@/components/ui/Input";
import type { StoreWebsite } from "@/lib/types";
import {
  checkHomepage,
  homepageChangesFrom,
  homepageValuesFrom,
  websiteLimits,
  type WebsiteChoice,
} from "@/lib/website-editor";

// The website editor's Homepage tab (17.11), in the order the homepage
// shows it: the lines on every page, the opening section, the reasons to
// buy, the featured collections and products, and the promotion.
//
// Client Component: it keeps the values (useWebsiteForm).

type HomepageFormProps = {
  /** The website the page was built with (websiteFor). */
  builtWebsite: StoreWebsite;
  /** What the store has to feature and link to. */
  categories: WebsiteChoice[];
  products: WebsiteChoice[];
};

// The boxes in a panel, one under another, 24px apart.
const fieldsStyles = "flex flex-col gap-6";

export function HomepageForm({ builtWebsite, categories, products }: HomepageFormProps) {
  return (
    <SavedWebsite builtWebsite={builtWebsite}>
      {(website) => (
        <HomepageFields website={website} categories={categories} products={products} />
      )}
    </SavedWebsite>
  );
}

function HomepageFields({
  website,
  categories,
  products,
}: Omit<HomepageFormProps, "builtWebsite"> & { website: StoreWebsite }) {
  const form = useWebsiteForm({
    website,
    valuesFrom: homepageValuesFrom,
    checkValues: checkHomepage,
    changesFrom: homepageChangesFrom,
  });
  const { values, shownErrors, updateValue } = form;

  return (
    <WebsiteForm form={form}>
      <SettingsSection title="On every page" description="Shown on all of your website's pages.">
        <div className={fieldsStyles}>
          <Input
            label="Announcement (optional)"
            name="announcement"
            value={values.announcement}
            onChange={(event) => updateValue("announcement", event.target.value)}
            maxLength={websiteLimits.announcement}
            helperText="The thin bar at the very top, for news such as free delivery."
          />
          <Input
            label="About your store in one line"
            name="tagline"
            value={values.tagline}
            onChange={(event) => updateValue("tagline", event.target.value)}
            maxLength={websiteLimits.tagline}
            helperText="Shown under your store's name at the bottom."
            error={shownErrors.tagline}
          />
        </div>
      </SettingsSection>

      <HeroEditor
        values={values}
        errors={shownErrors}
        onChange={updateValue}
        categories={categories}
        products={products}
      />

      <HighlightsEditor
        highlights={values.highlights}
        errors={shownErrors}
        onChange={(highlights) => updateValue("highlights", highlights)}
      />

      <SettingsSection
        title="Featured"
        description="The collections and products your homepage shows first."
      >
        <div className={fieldsStyles}>
          <FeaturedPicker
            title="Collections"
            choices={categories}
            chosenSlugs={values.featuredCategorySlugs}
            onChange={(slugs) => updateValue("featuredCategorySlugs", slugs)}
            largestCount={websiteLimits.featuredCategories}
            emptyText="Collections appear here once your categories have published products."
          />
          <FeaturedPicker
            title="Products"
            choices={products}
            chosenSlugs={values.featuredProductSlugs}
            onChange={(slugs) => updateValue("featuredProductSlugs", slugs)}
            largestCount={websiteLimits.featuredProducts}
            emptyText="Products appear here once you have published some."
          />
        </div>
      </SettingsSection>

      <PromotionEditor
        values={values}
        errors={shownErrors}
        onChange={updateValue}
        categories={categories}
        products={products}
      />
    </WebsiteForm>
  );
}
