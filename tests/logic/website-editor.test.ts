import { expect, test } from "@playwright/test";
import { amasFashionWebsite, websiteFor } from "@/lib/store-website";
import {
  checkSections,
  sectionNote,
  sectionsChangesFrom,
  sectionsValuesFrom,
} from "@/lib/sections-editor";
import { shownPromotion, type HomepageSection } from "@/lib/store-sections";
import { sampleStorefronts } from "@/lib/storefront";
import type { StoreTemplateId } from "@/lib/types";
import {
  checkContact,
  checkHomepage,
  checkPolicies,
  checkQuestions,
  checkStory,
  contactChangesFrom,
  contactValuesFrom,
  coverChanges,
  homepageChangesFrom,
  homepageValuesFrom,
  policiesChangesFrom,
  policiesValuesFrom,
  questionsChangesFrom,
  questionsValuesFrom,
  storyChangesFrom,
  storyValuesFrom,
} from "@/lib/website-editor";

// The website editor's forms (lib/website-editor.ts).

function messagesIn(messages: Record<string, string | undefined>): string[] {
  return Object.keys(messages).filter((field) => messages[field] !== undefined);
}

// Opening a form and saving it untouched must lose nothing.
for (const store of sampleStorefronts) {
  test(`${store.name}: saving without changes keeps the website the same`, () => {
    const website = websiteFor(store);
    const saved = {
      ...website,
      ...homepageChangesFrom(homepageValuesFrom(website), website),
      ...sectionsChangesFrom(sectionsValuesFrom(website), website),
      ...storyChangesFrom(storyValuesFrom(website)),
      ...contactChangesFrom(contactValuesFrom(website)),
      ...questionsChangesFrom(questionsValuesFrom(website)),
      ...policiesChangesFrom(policiesValuesFrom(website), website),
    };
    expect(saved).toEqual(website);

    expect(messagesIn(checkHomepage(homepageValuesFrom(website)))).toEqual([]);
    expect(messagesIn(checkSections(sectionsValuesFrom(website)))).toEqual([]);
    expect(messagesIn(checkStory(storyValuesFrom(website)))).toEqual([]);
    expect(messagesIn(checkContact(contactValuesFrom(website)))).toEqual([]);
    expect(messagesIn(checkQuestions(questionsValuesFrom(website)))).toEqual([]);
    expect(messagesIn(checkPolicies(policiesValuesFrom(website)))).toEqual([]);
  });
}

test("the homepage needs its main words, and words for its picture", () => {
  const built = homepageValuesFrom(amasFashionWebsite);
  const values = {
    ...built,
    heading: " ",
    pictureDescription: "",
    promotion: { ...built.promotion, heading: "" },
  };
  expect(messagesIn(checkHomepage(values))).toEqual([
    "heading",
    "pictureDescription",
    "promotion.heading",
  ]);
  // Nobody sees a promotion that is switched off, so it isn't checked.
  const switchedOff = { ...values, showPromotion: false };
  expect(messagesIn(checkHomepage(switchedOff))).not.toContain("promotion.heading");
});

test("a promotion that is switched off keeps its words for later", () => {
  const values = { ...homepageValuesFrom(amasFashionWebsite), showPromotion: false };
  const changes = homepageChangesFrom(values, amasFashionWebsite);
  expect(changes.promotion).toEqual(amasFashionWebsite.promotion);
  expect(changes.sectionVisibility).toEqual({ promotion: false });

  const saved = { ...amasFashionWebsite, ...changes };
  expect(shownPromotion(saved)).toBeUndefined();
  expect(homepageValuesFrom(saved)).toMatchObject({
    showPromotion: false,
    promotion: { heading: amasFashionWebsite.promotion?.heading },
  });
});

test("a small banner is checked only once something is in it", () => {
  const values = homepageValuesFrom(amasFashionWebsite);
  expect(homepageChangesFrom(values, amasFashionWebsite).heroTiles).toBeUndefined();

  const started = { ...values, secondBanner: { ...values.secondBanner, text: "This week only" } };
  expect(messagesIn(checkHomepage(started))).toEqual(["secondBanner.heading"]);

  // The only one written goes first; a category fills the other place.
  const finished = {
    ...values,
    secondBanner: { ...values.secondBanner, heading: "Gift sets", buttonPage: "shop" },
  };
  expect(messagesIn(checkHomepage(finished))).toEqual([]);
  const heroTiles = homepageChangesFrom(finished, amasFashionWebsite).heroTiles;
  expect(heroTiles?.map(({ heading }) => heading)).toEqual(["Gift sets"]);
});

test.describe("the Sections page", () => {
  test("saves only the switches that changed", () => {
    const values = sectionsValuesFrom(amasFashionWebsite);
    const changes = sectionsChangesFrom(
      { ...values, shown: { ...values.shown, categories: false } },
      amasFashionWebsite,
    );
    expect(changes.sectionVisibility).toEqual({ categories: false });
  });

  test("an empty heading is the template's own", () => {
    const values = sectionsValuesFrom(amasFashionWebsite);
    expect(sectionsChangesFrom(values, amasFashionWebsite).sectionHeadings).toBeUndefined();

    const written = { ...values.headings, categories: " Shop our rails ", deals: "  " };
    expect(
      sectionsChangesFrom({ ...values, headings: written }, amasFashionWebsite).sectionHeadings,
    ).toEqual({ categories: "Shop our rails" });
  });

  test("a renamed group keeps its address, and a new one never takes another's", () => {
    const website = {
      ...amasFashionWebsite,
      promotionalCollections: [{ id: "gifts", title: "Gifts", productSlugs: ["kente-top"] }],
    };
    const values = sectionsValuesFrom(website);
    const added = (id: string, title: string) => ({ id, address: "", title, productSlugs: [] });
    const groups = [
      ...values.groups.map((group) => ({ ...group, title: "Presents" })),
      added("a", "Gifts"),
      added("b", "&&"),
    ];
    const saved = sectionsChangesFrom({ ...values, groups }, website).promotionalCollections;
    expect(saved?.map(({ id, title }) => [id, title])).toEqual([
      ["gifts", "Presents"],
      ["gifts-2", "Gifts"],
      ["group", "&&"],
    ]);
  });

  test("a group needs a name of its own", () => {
    const group = { address: "", productSlugs: [] };
    const groups = [
      { ...group, id: "a", title: "Gifts" },
      { ...group, id: "b", title: "gifts " },
      { ...group, id: "c", title: "" },
    ];
    const values = { ...sectionsValuesFrom(amasFashionWebsite), groups };
    expect(messagesIn(checkSections(values))).toEqual(["groups.1.title", "groups.2.title"]);
  });

  test("says why a section doesn't show", () => {
    const values = sectionsValuesFrom({ ...amasFashionWebsite, newArrivalSlugs: [] });
    const facts = {
      categoryCount: 1,
      productCount: 3,
      dealCount: 1,
      hasCloseUp: false,
      materialCount: 2,
      hasKinds: false,
    };
    const noteIn = (templateId: StoreTemplateId, section: HomepageSection) =>
      sectionNote(section, values, { ...amasFashionWebsite, templateId }, facts);

    expect(noteIn("tech", "categories")).toContain("two of your categories");
    expect(noteIn("tech", "deals")).toContain("two discounted products");
    expect(noteIn("boutique", "deals")).toContain("two discounted products");
    expect(noteIn("fragrance", "deals")).toBeUndefined();
    expect(noteIn("beauty", "groups")).toContain("two groups have");
    expect(noteIn("fresh", "groups")).toContain("a group has");
    expect(noteIn("artisan", "closeUp")).toContain("material, measurements or care");
    expect(noteIn("artisan", "materials")).toContain("three different materials");
    expect(noteIn("tech", "newArrivals")).toContain("Hidden for now");
    expect(noteIn("tech", "featuredProducts")).toBeUndefined();
    expect(noteIn("tech", "promotion")).toBeUndefined();
  });
});

test("only a policy whose words changed gets a new date", () => {
  const values = policiesValuesFrom(amasFashionWebsite);
  const changed = {
    policies: values.policies.map((policy) =>
      policy.key === "returns" ? { ...policy, summary: "New words." } : policy,
    ),
  };
  const saved = policiesChangesFrom(changed, amasFashionWebsite).policies ?? [];
  for (const policy of saved) {
    const before = amasFashionWebsite.policies.find(({ key }) => key === policy.key);
    if (policy.key === "returns") {
      expect(policy.updatedOn).not.toBe(before?.updatedOn);
    } else {
      expect(policy).toEqual(before);
    }
  }
});

test.describe("a new cover", () => {
  const cover = amasFashionWebsite.story.image?.src;

  test("replaces the old one, and leaves pictures the vendor chose", () => {
    const changes = coverChanges(amasFashionWebsite, "Ama's Fashion", cover, "/new.jpg");
    expect(changes.story?.image?.src).toBe("/new.jpg");
    expect(changes.story?.paragraphs).toEqual(amasFashionWebsite.story.paragraphs);
    // The opening section shows a dress, not the cover.
    expect(changes.hero).toBeUndefined();
  });

  test("comes back after the cover was removed", () => {
    const removed = coverChanges(amasFashionWebsite, "Ama's Fashion", cover, undefined);
    expect(removed.story).toBeDefined();
    expect(removed.story?.image).toBeUndefined();

    const website = { ...amasFashionWebsite, ...removed };
    const added = coverChanges(website, "Ama's Fashion", undefined, "/new.jpg");
    expect(added.story?.image?.src).toBe("/new.jpg");
  });
});
