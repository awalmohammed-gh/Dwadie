import { expect, test } from "@playwright/test";
import { amasFashionWebsite, websiteFor } from "@/lib/store-website";
import { sampleStorefronts } from "@/lib/storefront";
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
      ...homepageChangesFrom(homepageValuesFrom(website)),
      ...storyChangesFrom(storyValuesFrom(website)),
      ...contactChangesFrom(contactValuesFrom(website)),
      ...questionsChangesFrom(questionsValuesFrom(website)),
      ...policiesChangesFrom(policiesValuesFrom(website), website),
    };
    expect(saved).toEqual(website);

    expect(messagesIn(checkHomepage(homepageValuesFrom(website)))).toEqual([]);
    expect(messagesIn(checkStory(storyValuesFrom(website)))).toEqual([]);
    expect(messagesIn(checkContact(contactValuesFrom(website)))).toEqual([]);
    expect(messagesIn(checkQuestions(questionsValuesFrom(website)))).toEqual([]);
    expect(messagesIn(checkPolicies(policiesValuesFrom(website)))).toEqual([]);
  });
}

test("the homepage needs its main words, and words for its picture", () => {
  const values = {
    ...homepageValuesFrom(amasFashionWebsite),
    heading: " ",
    pictureDescription: "",
    promotionHeading: "",
  };
  expect(messagesIn(checkHomepage(values))).toEqual([
    "heading",
    "pictureDescription",
    "promotionHeading",
  ]);
  // A promotion that is switched off isn't checked or saved.
  const withoutPromotion = { ...values, showPromotion: false };
  expect(messagesIn(checkHomepage(withoutPromotion))).not.toContain("promotionHeading");
  expect(homepageChangesFrom(withoutPromotion).promotion).toBeUndefined();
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
