"use client";

import Link from "next/link";
import { useDashboardHref } from "@/components/dashboard/VendorDashboardProvider";
import { SettingsSection } from "@/components/settings/SettingsSection";
import { Switch } from "@/components/ui/Switch";
import { FeaturedPicker } from "@/components/website-editor/FeaturedPicker";
import { GroupsEditor } from "@/components/website-editor/GroupsEditor";
import { SavedWebsite } from "@/components/website-editor/SavedWebsite";
import { SectionPanel } from "@/components/website-editor/SectionPanel";
import { useWebsiteForm } from "@/components/website-editor/useWebsiteForm";
import { WebsiteForm } from "@/components/website-editor/WebsiteForm";
import {
  checkSections,
  sectionNote,
  sectionsChangesFrom,
  sectionsValuesFrom,
  type SectionSwitch,
  type SectionsValues,
} from "@/lib/sections-editor";
import { pickBySlug } from "@/lib/store-catalog";
import { closeUpProduct, materialTiles, storeDeals } from "@/lib/store-home";
import { cardsInTurns, severalKinds } from "@/lib/store-kinds";
import {
  mostCategoryTiles,
  mostChosenCategories,
  mostInProductRow,
  templateHeadings,
  templateSections,
  type HomepageSection,
} from "@/lib/store-sections";
import type {
  StoreCategoryLink,
  StorefrontStore,
  StoreProductCard,
  StoreSectionHeadings,
  StoreWebsite,
} from "@/lib/types";

// The website editor's Sections tab (18.9): the sections of the shop's own
// template, in the order customers meet them. Each can be switched on or off,
// and some have a heading and products to choose.
//
// What a section says when it has too little to show comes from
// lib/sections-editor.ts.
//
// Client Component: it keeps the values (useWebsiteForm).

type SectionsFormProps = {
  store: StorefrontStore;
  /** The website the page was built with (websiteFor). */
  builtWebsite: StoreWebsite;
  /** Every category and product the store shows. */
  categories: StoreCategoryLink[];
  cards: StoreProductCard[];
};

type SectionsFieldsProps = Omit<SectionsFormProps, "builtWebsite"> & { website: StoreWebsite };

const introStyles = "text-sm text-muted-foreground";
const switchesStyles = "flex flex-col gap-3";
const linkStyles =
  "inline-flex min-h-11 items-center self-start text-sm font-semibold text-primary " +
  "underline-offset-4 hover:underline";

export function SectionsForm({ builtWebsite, ...shop }: SectionsFormProps) {
  return (
    <SavedWebsite builtWebsite={builtWebsite}>
      {(website) => <SectionsFields website={website} {...shop} />}
    </SavedWebsite>
  );
}

function SectionsFields({ website, store, categories, cards }: SectionsFieldsProps) {
  const dashboardHref = useDashboardHref();
  const form = useWebsiteForm({
    website,
    valuesFrom: sectionsValuesFrom,
    checkValues: checkSections,
    changesFrom: sectionsChangesFrom,
  });
  const { values, shownErrors, updateValue } = form;
  const { templateId } = website;

  const usualHeadings = templateHeadings(store, website, categories);
  const chosenCards = pickBySlug(cards, values.featuredSlugs);
  const featuredCards =
    chosenCards.length > 0 ? chosenCards : cardsInTurns(store, categories, cards);
  const facts = {
    categoryCount: categories.length,
    productCount: cards.length,
    dealCount: storeDeals(cards).length,
    hasCloseUp: closeUpProduct(featuredCards) !== undefined,
    materialCount: materialTiles(cards).length,
    hasKinds: severalKinds(store, categories).length > 0,
  };

  let categoriesDescription = "Pictures that lead to your categories.";
  if (templateId === "fragrance") {
    categoriesDescription =
      "Pictures that lead to your categories, and to your perfumes by scent.";
  }
  // Boutique has a link to all of them beside the heading instead.
  if (templateId !== "boutique" && categories.length > mostCategoryTiles[templateId]) {
    categoriesDescription += " You have more than fit, so the last one leads to all of them.";
  }

  /** What a section's switch needs. */
  function switchFor(part: SectionSwitch) {
    return {
      name: part,
      isShown: values.shown[part],
      onShownChange: (isShown: boolean) =>
        updateValue("shown", { ...values.shown, [part]: isShown }),
    };
  }

  /** What a section's heading box needs. */
  function headingFor(section: keyof SectionsValues["headings"], usual?: string) {
    return {
      value: values.headings[section],
      usual,
      onChange: (heading: string) =>
        updateValue("headings", { ...values.headings, [section]: heading }),
    };
  }

  function usualHeading(section: keyof StoreSectionHeadings) {
    return headingFor(section, usualHeadings[section]);
  }

  function renderSection(section: HomepageSection) {
    const note = sectionNote(section, values, website, facts);

    switch (section) {
      case "highlights":
        return (
          <SectionPanel
            key={section}
            title="Reasons to buy"
            description="A few words and an icon each, in a strip near the top of your homepage."
            switchLabel="Show reasons to buy"
            {...switchFor("highlights")}
            note={note}
          >
            <Link href={dashboardHref("/website")} className={linkStyles}>
              Change them on the Homepage page
            </Link>
          </SectionPanel>
        );

      case "categories":
        return (
          <SectionPanel
            key={section}
            title="Categories"
            description={categoriesDescription}
            switchLabel="Show categories"
            {...switchFor("categories")}
            note={note}
            // Tech's category pictures stand without a heading.
            heading={templateId === "tech" ? headingFor("categories") : usualHeading("categories")}
          >
            <FeaturedPicker
              title="Categories to show"
              noun="categories"
              choices={categories}
              chosenSlugs={values.categorySlugs}
              onChange={(slugs) => updateValue("categorySlugs", slugs)}
              largestCount={mostChosenCategories(templateId, categories.length)}
              emptyText="Categories appear here once they have published products."
            />
          </SectionPanel>
        );

      case "deals":
        return (
          <SectionPanel
            key={section}
            title="Deals"
            description="Your discounted products, the largest discount first. They come from your products' prices."
            switchLabel="Show deals"
            {...switchFor("deals")}
            note={note}
            heading={usualHeading("deals")}
          />
        );

      case "newArrivals":
        return (
          <SectionPanel
            key={section}
            title="New arrivals"
            description="A row for the products you added last."
            switchLabel="Show new arrivals"
            {...switchFor("newArrivals")}
            note={note}
            heading={usualHeading("newArrivals")}
          >
            <FeaturedPicker
              title="New products to show"
              noun="products"
              choices={cards}
              chosenSlugs={values.newArrivalSlugs}
              onChange={(slugs) => updateValue("newArrivalSlugs", slugs)}
              largestCount={mostInProductRow[templateId]}
              emptyText="Products appear here once you have published some."
            />
          </SectionPanel>
        );

      case "featuredProducts":
        return (
          <SectionPanel
            key={section}
            title="Featured products"
            description="The products you most want customers to see."
            switchLabel="Show featured products"
            {...switchFor("featuredProducts")}
            note={note}
            heading={usualHeading("featuredProducts")}
          >
            <FeaturedPicker
              title="Products to feature"
              noun="products"
              choices={cards}
              chosenSlugs={values.featuredSlugs}
              onChange={(slugs) => updateValue("featuredSlugs", slugs)}
              largestCount={mostInProductRow[templateId]}
              emptyText="Products appear here once you have published some."
            />
          </SectionPanel>
        );

      case "closeUp":
        return (
          <SectionPanel
            key={section}
            title="One product up close"
            description="A large photo of your first featured product, with its material, size and care."
            switchLabel="Show one product up close"
            {...switchFor("closeUp")}
            note={note}
            heading={usualHeading("closeUp")}
          />
        );

      case "materials":
        return (
          <SectionPanel
            key={section}
            title="Materials"
            description="Pictures that lead to your products by what they are made of. They come from the Material box on your products."
            switchLabel="Show materials"
            {...switchFor("materials")}
            note={note}
            heading={usualHeading("materials")}
          />
        );

      case "groups":
        return (
          <SectionPanel
            key={section}
            title="Product groups"
            description={
              templateId === "beauty"
                ? "Products you put together yourself. Each group has its own page."
                : "Products you put together yourself, in a row under each group's name."
            }
            switchLabel="Show product groups"
            {...switchFor("promotionalCollections")}
            note={note}
            heading={templateId === "beauty" ? usualHeading("groups") : undefined}
          >
            <GroupsEditor
              groups={values.groups}
              products={cards}
              templateId={templateId}
              errors={shownErrors}
              onChange={(groups) => updateValue("groups", groups)}
            />
          </SectionPanel>
        );

      case "kinds":
        return (
          <SectionPanel
            key={section}
            title="A row for each kind of product"
            description="For a shop that sells several kinds of products, such as fashion and electronics. Filled in for you."
            switchLabel="Show a row for each kind"
            {...switchFor("kinds")}
            note={note}
          />
        );

      case "promotion":
        return (
          <SectionPanel
            key={section}
            title="Promotion"
            description="A wide banner for an offer or a new collection."
            switchLabel="Show the promotion"
            {...switchFor("promotion")}
            note={note}
          >
            <Link href={dashboardHref("/website")} className={linkStyles}>
              Change it on the Homepage page
            </Link>
          </SectionPanel>
        );

      case "storyAndHelp":
        return (
          <SettingsSection
            key={section}
            title="Our story and WhatsApp help"
            description="The last part of your homepage."
          >
            <div className={switchesStyles}>
              <Switch
                label="Show our story"
                name="show.story"
                checked={values.shown.story}
                onChange={(event) => switchFor("story").onShownChange(event.target.checked)}
              />
              <Switch
                label="Show WhatsApp help"
                name="show.whatsappHelp"
                checked={values.shown.whatsappHelp}
                onChange={(event) => switchFor("whatsappHelp").onShownChange(event.target.checked)}
              />
              <Link href={dashboardHref("/website/story")} className={linkStyles}>
                Change the words on the Our story page
              </Link>
            </div>
          </SettingsSection>
        );
    }
  }

  return (
    <WebsiteForm form={form}>
      <p className={introStyles}>
        Your homepage&apos;s sections, in the order customers see them. The opening section at the
        top and the footer always stay.
      </p>
      {templateSections[templateId].map(renderSection)}
    </WebsiteForm>
  );
}
