import { checkEmail } from "@/lib/auth-validation";
import type { UploadedImage } from "@/lib/onboarding";
import type {
  StoreHighlight,
  StoreHighlightIcon,
  StorePolicy,
  StorePolicyKey,
  StorePromotion,
  StoreSectionVisibility,
  StoreWebsite,
  StoreWebsiteAction,
  StoreWebsiteDestination,
  StoreWebsiteImage,
} from "@/lib/types";
import type { WebsiteChanges } from "@/lib/website-store";

// Everything the dashboard's website editor (17.10 to 17.16) knows apart
// from how it looks. For each tab:
//
//   ...Values       what its boxes hold, mostly plain text
//   ...ValuesFrom   those values from a saved website
//   check...        each box's message, by name attribute, in page order
//   ...ChangesFrom  the parts of the website to save
//
// Plain values and functions, no React.

type Messages = Record<string, string | undefined>;

// ── Tabs ─────────────────────────────────────────────────────

export type WebsiteTabKey =
  | "homepage"
  | "sections"
  | "story"
  | "contact"
  | "questions"
  | "policies";

type WebsiteTab = {
  key: WebsiteTabKey;
  label: string;
  /** What follows the shop's dashboard address. */
  path: string;
  /** The page it edits: what follows the shop's website address. */
  publicPath: string;
};

/** The editor's tabs, in order, each with its own address. */
export const websiteTabs: WebsiteTab[] = [
  { key: "homepage", label: "Homepage", path: "/website", publicPath: "" },
  { key: "sections", label: "Sections", path: "/website/sections", publicPath: "" },
  { key: "story", label: "Our story", path: "/website/story", publicPath: "/about" },
  { key: "contact", label: "Contact", path: "/website/contact", publicPath: "/contact" },
  { key: "questions", label: "Questions", path: "/website/questions", publicPath: "/faq" },
  {
    key: "policies",
    label: "Policies",
    path: "/website/policies",
    publicPath: "/policies/delivery",
  },
];

export function findWebsiteTab(key: WebsiteTabKey): WebsiteTab {
  const tab = websiteTabs.find((one) => one.key === key);
  if (tab === undefined) {
    throw new Error(`There is no website editor tab "${key}"`);
  }
  return tab;
}

// ── Limits ───────────────────────────────────────────────────
// How much each part of a website can hold, from its design.

export const websiteLimits = {
  announcement: 80,
  tagline: 90,
  eyebrow: 30,
  heading: 70,
  shortText: 220,
  buttonLabel: 25,
  pictureDescription: 150,
  highlightTitle: 30,
  story: 2000,
  valueTitle: 40,
  valueText: 160,
  contactLine: 100,
  hoursDays: 30,
  hoursTimes: 30,
  question: 120,
  answer: 600,
  policyText: 2000,
  /** The homepage's strip shows four. */
  highlights: 4,
  sectionHeading: 50,
  /** The About page's cards sit three across. */
  values: 3,
  openingHours: 7,
  questions: 20,
  policySections: 10,
};

// ── Lists of rows ────────────────────────────────────────────

/** One row of an editable list. The id only tells rows apart on screen
    while they are moved and removed: it is never saved. */
export type EditorRow<Item> = Item & { id: string };

export function rowsFrom<Item>(items: Item[]): EditorRow<Item>[] {
  return items.map((item, index) => ({ ...item, id: `saved-${index + 1}` }));
}

let rowsAdded = 0;

/** An id for a row added by hand. Called when a button is pressed, never
    while a page is built, so the server and browser cannot disagree. */
export function newRowId(): string {
  rowsAdded += 1;
  return `added-${rowsAdded}`;
}

// ── Small checks ─────────────────────────────────────────────

function isEmpty(text: string): boolean {
  return text.trim() === "";
}

function checkFilled(text: string, message: string): string | undefined {
  if (isEmpty(text)) {
    return message;
  }
  return undefined;
}

/** For a row that must be filled in and different from the rows above. */
export function checkFilledAndDifferent(
  texts: string[],
  index: number,
  emptyMessage: string,
  repeatedMessage: string,
): string | undefined {
  const tidied = texts.map((text) => text.trim().toLowerCase());
  const text = tidied[index] ?? "";
  if (text === "") {
    return emptyMessage;
  }
  if (tidied.indexOf(text) < index) {
    return repeatedMessage;
  }
  return undefined;
}

/** A box left empty is not saved at all. */
export function textOrNothing(text: string): string | undefined {
  if (isEmpty(text)) {
    return undefined;
  }
  return text.trim();
}

// ── Switches ─────────────────────────────────────────────────

/** The switches that are different from the website's, to save. Nothing when
    none are, so saving an untouched form changes nothing. */
export function visibilityChanges(
  website: StoreWebsite,
  switches: StoreSectionVisibility,
): WebsiteChanges {
  const changed = Object.entries(switches).filter(([part, isOn]) => {
    const isOnNow = website.sectionVisibility?.[part as keyof StoreSectionVisibility] !== false;
    return isOn !== isOnNow;
  });
  if (changed.length === 0) {
    return {};
  }
  return { sectionVisibility: Object.fromEntries(changed) };
}

// ── Paragraphs ───────────────────────────────────────────────

/** Paragraphs in one box, with an empty line between them. */
function textFromParagraphs(paragraphs: string[]): string {
  return paragraphs.join("\n\n");
}

/** The paragraphs typed in one box: a new one after each empty line. */
function paragraphsFromText(text: string): string[] {
  return text
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim().replace(/\s*\n\s*/g, " "))
    .filter((paragraph) => paragraph !== "");
}

// ── Pictures ─────────────────────────────────────────────────

/** The picture at an address, as the upload boxes show it. */
export function uploadedImageAt(src: string | undefined): UploadedImage | null {
  if (src === undefined) {
    return null;
  }
  // A picture kept inside the saved website has no file name.
  let fileName = "Your picture";
  if (!src.startsWith("data:")) {
    fileName = src.split("/").pop() ?? src;
  }
  return { fileName, previewUrl: src };
}

function uploadedImageFrom(image: StoreWebsiteImage | undefined): UploadedImage | null {
  return uploadedImageAt(image?.src);
}

/** What a new cover changes on the website (17.18). The opening section and
    the story follow the cover while they show it, and one with no picture
    fills up when a store without a cover gets one. A picture the vendor
    chose for either place is left alone. */
export function coverChanges(
  website: StoreWebsite,
  storeName: string,
  oldCover: string | undefined,
  newCover: string | undefined,
): WebsiteChanges {
  let image: StoreWebsiteImage | undefined;
  if (newCover !== undefined) {
    image = { src: newCover, alt: `Cover picture of ${storeName}` };
  }

  const changes: WebsiteChanges = {};
  if (website.hero.image?.src === oldCover) {
    changes.hero = { ...website.hero, image };
  }
  if (website.story.image?.src === oldCover) {
    changes.story = { ...website.story, image };
  }
  return changes;
}

function websiteImageFrom(
  picture: UploadedImage | null,
  description: string,
): StoreWebsiteImage | undefined {
  if (picture === null) {
    return undefined;
  }
  return { src: picture.previewUrl, alt: description.trim() };
}

/** A picture needs words for people who cannot see it. */
function checkPictureDescription(
  picture: UploadedImage | null,
  description: string,
): string | undefined {
  if (picture === null) {
    return undefined;
  }
  return checkFilled(description, "Describe the picture for people who can't see it.");
}

// ── Buttons ──────────────────────────────────────────────────

/** A category or product a button can open or the homepage can show. */
export type WebsiteChoice = {
  slug: string;
  name: string;
};

/** A page as one piece of text, for a list box: "shop", "product:kente-top". */
function textFromDestination(destination: StoreWebsiteDestination): string {
  switch (destination.page) {
    case "collection":
      return `collection:${destination.categorySlug}`;
    case "product":
      return `product:${destination.productSlug}`;
    case "shop":
      return destination.scent === undefined ? "shop" : `scent:${destination.scent}`;
    default:
      return destination.page;
  }
}

/** The scent a list box's text opens the shop on, e.g. "Woody". */
export function scentInPage(page: string): string | undefined {
  return page.match(/^scent:(.+)$/)?.[1];
}

/** The page a list box's text stands for. Anything unknown is the shop. */
function destinationFromText(text: string): StoreWebsiteDestination {
  const [page, slug = ""] = text.split(":");
  switch (page) {
    case "collection":
      return { page, categorySlug: slug };
    case "product":
      return { page, productSlug: slug };
    case "scent":
      return { page: "shop", scent: slug };
    case "about":
    case "contact":
    case "faq":
      return { page };
    default:
      return { page: "shop" };
  }
}

function actionFrom(label: string, page: string): StoreWebsiteAction {
  return { label: label.trim(), to: destinationFromText(page) };
}

// ── Homepage ─────────────────────────────────────────────────

export type HighlightRow = EditorRow<StoreHighlight>;

/** The boxes of one banner. */
export type PromotionValues = {
  eyebrow: string;
  heading: string;
  text: string;
  picture: UploadedImage | null;
  pictureDescription: string;
  buttonLabel: string;
  buttonPage: string;
};

function promotionValuesFrom(promotion: StorePromotion | undefined): PromotionValues {
  return {
    eyebrow: promotion?.eyebrow ?? "",
    heading: promotion?.heading ?? "",
    text: promotion?.text ?? "",
    picture: uploadedImageFrom(promotion?.image),
    pictureDescription: promotion?.image?.alt ?? "",
    buttonLabel: promotion?.action.label ?? "Shop now",
    buttonPage: textFromDestination(promotion?.action.to ?? { page: "shop" }),
  };
}

/** The messages of one banner. `name` starts its boxes' names. */
function checkPromotion(name: string, values: PromotionValues): Messages {
  return {
    [`${name}.heading`]: checkFilled(values.heading, "Enter a heading."),
    [`${name}.pictureDescription`]: checkPictureDescription(
      values.picture,
      values.pictureDescription,
    ),
    [`${name}.buttonLabel`]: checkFilled(values.buttonLabel, "Enter the button's words."),
  };
}

/** The banner to save, or nothing without a heading. */
function promotionFrom(values: PromotionValues): StorePromotion | undefined {
  if (isEmpty(values.heading)) {
    return undefined;
  }
  return {
    eyebrow: textOrNothing(values.eyebrow),
    heading: values.heading.trim(),
    text: textOrNothing(values.text),
    image: websiteImageFrom(values.picture, values.pictureDescription),
    action: actionFrom(textOrNothing(values.buttonLabel) ?? "Shop now", values.buttonPage),
  };
}

/** Whether nothing was written or chosen for a banner. */
function isBannerEmpty({ heading, text, picture }: PromotionValues): boolean {
  return isEmpty(heading) && isEmpty(text) && picture === null;
}

export type HomepageValues = {
  announcement: string;
  tagline: string;
  eyebrow: string;
  heading: string;
  text: string;
  picture: UploadedImage | null;
  pictureDescription: string;
  /** Not in the form: kept so that saving never loses it. */
  overlayOpacity: number | undefined;
  buttonLabel: string;
  buttonPage: string;
  /** "" for no second button. */
  secondButtonLabel: string;
  secondButtonPage: string;
  /** The two small banners beside the opening picture. An empty one shows a
      category. */
  firstBanner: PromotionValues;
  secondBanner: PromotionValues;
  highlights: HighlightRow[];
  showPromotion: boolean;
  promotion: PromotionValues;
  showSecondPromotion: boolean;
  secondPromotion: PromotionValues;
};

/** The icons a highlight can have, with their names in the list box. */
export const highlightIconNames: Record<StoreHighlightIcon, string> = {
  delivery: "Delivery van",
  pickup: "Shop front",
  handmade: "Scissors",
  whatsapp: "Chat bubble",
  quality: "Quality badge",
  selection: "Lightning bolt",
  support: "Headphones",
  sizing: "Clothes hanger",
};

export function homepageValuesFrom(website: StoreWebsite): HomepageValues {
  const { hero, promotion, secondPromotion, sectionVisibility } = website;
  return {
    announcement: website.announcement ?? "",
    tagline: website.tagline,
    eyebrow: hero.eyebrow ?? "",
    heading: hero.heading,
    text: hero.text,
    picture: uploadedImageFrom(hero.image),
    pictureDescription: hero.image?.alt ?? "",
    overlayOpacity: hero.overlayOpacity,
    buttonLabel: hero.action.label,
    buttonPage: textFromDestination(hero.action.to),
    secondButtonLabel: hero.secondaryAction?.label ?? "",
    secondButtonPage: textFromDestination(hero.secondaryAction?.to ?? { page: "about" }),
    firstBanner: promotionValuesFrom(website.heroTiles?.[0]),
    secondBanner: promotionValuesFrom(website.heroTiles?.[1]),
    highlights: rowsFrom(website.highlights),
    showPromotion: promotion !== undefined && sectionVisibility?.promotion !== false,
    promotion: promotionValuesFrom(promotion),
    showSecondPromotion:
      secondPromotion !== undefined && sectionVisibility?.secondPromotion !== false,
    secondPromotion: promotionValuesFrom(secondPromotion),
  };
}

export function checkHomepage(values: HomepageValues): Messages {
  let messages: Messages = {
    tagline: checkFilled(values.tagline, "Enter a short line about your store."),
    heading: checkFilled(values.heading, "Enter a heading."),
    text: checkFilled(values.text, "Enter a sentence or two."),
    pictureDescription: checkPictureDescription(values.picture, values.pictureDescription),
    buttonLabel: checkFilled(values.buttonLabel, "Enter the button's words."),
  };

  if (!isBannerEmpty(values.firstBanner)) {
    messages = { ...messages, ...checkPromotion("firstBanner", values.firstBanner) };
  }
  if (!isBannerEmpty(values.secondBanner)) {
    messages = { ...messages, ...checkPromotion("secondBanner", values.secondBanner) };
  }

  const titles = values.highlights.map((highlight) => highlight.title);
  titles.forEach((_, index) => {
    messages[`highlights.${index}.title`] = checkFilledAndDifferent(
      titles,
      index,
      "Enter a few words, or remove this reason.",
      "You already have this reason.",
    );
  });

  // Nobody sees a promotion that is switched off, so it isn't checked.
  if (values.showPromotion) {
    messages = { ...messages, ...checkPromotion("promotion", values.promotion) };
  }
  if (values.showPromotion && values.showSecondPromotion) {
    messages = { ...messages, ...checkPromotion("secondPromotion", values.secondPromotion) };
  }
  return messages;
}

export function homepageChangesFrom(
  values: HomepageValues,
  website: StoreWebsite,
): WebsiteChanges {
  const heroTiles = [values.firstBanner, values.secondBanner]
    .map(promotionFrom)
    .filter((banner) => banner !== undefined);
  const promotion = promotionFrom(values.promotion);
  const secondPromotion = promotionFrom(values.secondPromotion);

  // A promotion that is switched off keeps its words, so it can be switched
  // on again. The switch means nothing until there is one.
  const switches: StoreSectionVisibility = {};
  if (promotion !== undefined) {
    switches.promotion = values.showPromotion;
  }
  if (secondPromotion !== undefined) {
    switches.secondPromotion = values.showSecondPromotion;
  }

  const changes: WebsiteChanges = {
    announcement: textOrNothing(values.announcement),
    tagline: values.tagline.trim(),
    hero: {
      eyebrow: textOrNothing(values.eyebrow),
      heading: values.heading.trim(),
      text: values.text.trim(),
      image: websiteImageFrom(values.picture, values.pictureDescription),
      overlayOpacity: values.overlayOpacity,
      action: actionFrom(values.buttonLabel, values.buttonPage),
    },
    highlights: values.highlights.map(({ icon, title, description }) => ({
      icon,
      title: title.trim(),
      description,
    })),
    heroTiles: heroTiles.length === 0 ? undefined : heroTiles,
    promotion,
    secondPromotion,
    ...visibilityChanges(website, switches),
  };

  if (changes.hero !== undefined && !isEmpty(values.secondButtonLabel)) {
    changes.hero.secondaryAction = actionFrom(
      values.secondButtonLabel,
      values.secondButtonPage,
    );
  }
  return changes;
}

// ── Our story ────────────────────────────────────────────────

export type ValueRow = EditorRow<{ title: string; text: string }>;

export type StoryValues = {
  heading: string;
  /** Every paragraph, with an empty line between them. */
  story: string;
  picture: UploadedImage | null;
  pictureDescription: string;
  /** e.g. "2019", or "" to leave it out. */
  foundedYear: string;
  values: ValueRow[];
};

export function storyValuesFrom({ story }: StoreWebsite): StoryValues {
  return {
    heading: story.heading,
    story: textFromParagraphs(story.paragraphs),
    picture: uploadedImageFrom(story.image),
    pictureDescription: story.image?.alt ?? "",
    foundedYear: story.foundedYear?.toString() ?? "",
    values: rowsFrom(story.values),
  };
}

const earliestYear = 1900;

/** A year that has certainly begun. The clock is only read for a later
    one, because Next.js does not allow reading it while a page is built. */
const yearAlreadyBegun = 2026;

function checkFoundedYear(text: string): string | undefined {
  if (isEmpty(text)) {
    return undefined;
  }
  const message = "Enter a year like 2019, or leave this empty.";
  if (!/^\d{4}$/.test(text.trim())) {
    return message;
  }
  const year = Number(text);
  if (year < earliestYear) {
    return message;
  }
  if (year > yearAlreadyBegun && year > new Date().getFullYear()) {
    return "This year hasn't started yet.";
  }
  return undefined;
}

export function checkStory(values: StoryValues): Messages {
  const messages: Messages = {
    heading: checkFilled(values.heading, "Enter a heading."),
    story: checkFilled(values.story, "Tell customers a little about your store."),
    foundedYear: checkFoundedYear(values.foundedYear),
    pictureDescription: checkPictureDescription(values.picture, values.pictureDescription),
  };

  const titles = values.values.map((value) => value.title);
  values.values.forEach((value, index) => {
    messages[`values.${index}.title`] = checkFilledAndDifferent(
      titles,
      index,
      "Enter a short title, or remove this card.",
      "You already have a card with this title.",
    );
    messages[`values.${index}.text`] = checkFilled(value.text, "Enter a sentence.");
  });
  return messages;
}

export function storyChangesFrom(values: StoryValues): WebsiteChanges {
  let foundedYear: number | undefined;
  if (!isEmpty(values.foundedYear)) {
    foundedYear = Number(values.foundedYear);
  }
  return {
    story: {
      heading: values.heading.trim(),
      paragraphs: paragraphsFromText(values.story),
      image: websiteImageFrom(values.picture, values.pictureDescription),
      foundedYear,
      values: values.values.map(({ title, text }) => ({
        title: title.trim(),
        text: text.trim(),
      })),
    },
  };
}

// ── Contact ──────────────────────────────────────────────────

export type OpeningHoursRow = EditorRow<{ days: string; hours: string }>;

export type ContactValues = {
  /** "" for none: the page then offers only WhatsApp. */
  email: string;
  address: string;
  areaServed: string;
  responseTime: string;
  openingHours: OpeningHoursRow[];
};

export function contactValuesFrom({ contact }: StoreWebsite): ContactValues {
  return {
    email: contact.email ?? "",
    address: contact.address,
    areaServed: contact.areaServed,
    responseTime: contact.responseTime,
    openingHours: rowsFrom(contact.openingHours),
  };
}

export function checkContact(values: ContactValues): Messages {
  let emailMessage: string | undefined;
  if (!isEmpty(values.email)) {
    emailMessage = checkEmail(values.email);
  }

  const messages: Messages = {
    email: emailMessage,
    responseTime: checkFilled(values.responseTime, "Say how soon you usually reply."),
    address: checkFilled(values.address, "Enter your area, like Osu, Accra."),
    areaServed: checkFilled(values.areaServed, "Say where you deliver."),
  };

  const days = values.openingHours.map((line) => line.days);
  values.openingHours.forEach((line, index) => {
    messages[`openingHours.${index}.days`] = checkFilledAndDifferent(
      days,
      index,
      "Enter the days, or remove this line.",
      "You already have hours for these days.",
    );
    messages[`openingHours.${index}.hours`] = checkFilled(
      line.hours,
      "Enter the hours, or Closed.",
    );
  });
  return messages;
}

export function contactChangesFrom(values: ContactValues): WebsiteChanges {
  return {
    contact: {
      email: textOrNothing(values.email),
      address: values.address.trim(),
      areaServed: values.areaServed.trim(),
      responseTime: values.responseTime.trim(),
      openingHours: values.openingHours.map(({ days, hours }) => ({
        days: days.trim(),
        hours: hours.trim(),
      })),
    },
  };
}

// ── Questions ────────────────────────────────────────────────

export type QuestionRow = EditorRow<{ question: string; answer: string }>;

export type QuestionsValues = {
  questions: QuestionRow[];
};

export function questionsValuesFrom(website: StoreWebsite): QuestionsValues {
  return { questions: rowsFrom(website.faqs) };
}

export function checkQuestions({ questions }: QuestionsValues): Messages {
  const messages: Messages = {};
  const asked = questions.map((entry) => entry.question);
  questions.forEach((entry, index) => {
    messages[`questions.${index}.question`] = checkFilledAndDifferent(
      asked,
      index,
      "Enter the question, or remove it.",
      "You already have this question.",
    );
    messages[`questions.${index}.answer`] = checkFilled(entry.answer, "Enter the answer.");
  });
  return messages;
}

export function questionsChangesFrom({ questions }: QuestionsValues): WebsiteChanges {
  return {
    faqs: questions.map(({ question, answer }) => ({
      question: question.trim(),
      answer: answer.trim(),
    })),
  };
}

// ── Policies ─────────────────────────────────────────────────

export type PolicySectionRow = EditorRow<{ heading: string; text: string }>;

/** One policy. Its title is fixed: customers look for the same four. */
export type PolicyValues = {
  key: StorePolicyKey;
  title: string;
  summary: string;
  sections: PolicySectionRow[];
};

export type PoliciesValues = {
  policies: PolicyValues[];
};

export function policiesValuesFrom(website: StoreWebsite): PoliciesValues {
  return {
    policies: website.policies.map((policy) => ({
      key: policy.key,
      title: policy.title,
      summary: policy.summary,
      sections: rowsFrom(
        policy.sections.map((section) => ({
          heading: section.heading,
          text: textFromParagraphs(section.paragraphs),
        })),
      ),
    })),
  };
}

export function checkPolicies({ policies }: PoliciesValues): Messages {
  const messages: Messages = {};
  for (const policy of policies) {
    messages[`${policy.key}.summary`] = checkFilled(policy.summary, "Enter one sentence.");

    const headings = policy.sections.map((section) => section.heading);
    policy.sections.forEach((section, index) => {
      messages[`${policy.key}.${index}.heading`] = checkFilledAndDifferent(
        headings,
        index,
        "Enter a heading, or remove this part.",
        "This policy already has a part with this heading.",
      );
      messages[`${policy.key}.${index}.text`] = checkFilled(
        section.text,
        "Enter the text for this part.",
      );
    });
  }
  return messages;
}

/** Today as "YYYY-MM-DD", by the vendor's own clock. */
function todayAsText(): string {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${today.getFullYear()}-${month}-${day}`;
}

/** The policies to save. A policy whose words changed is dated today; the
    others keep their date. */
export function policiesChangesFrom(
  { policies }: PoliciesValues,
  website: StoreWebsite,
): WebsiteChanges {
  return {
    policies: policies.map((policy) => {
      const saved = website.policies.find((candidate) => candidate.key === policy.key);
      const words: Omit<StorePolicy, "updatedOn"> = {
        key: policy.key,
        title: policy.title,
        summary: policy.summary.trim(),
        sections: policy.sections.map((section) => ({
          heading: section.heading.trim(),
          paragraphs: paragraphsFromText(section.text),
        })),
      };

      const isUnchanged =
        saved !== undefined &&
        saved.summary === words.summary &&
        JSON.stringify(saved.sections.map(({ heading, paragraphs }) => [heading, paragraphs])) ===
          JSON.stringify(words.sections.map(({ heading, paragraphs }) => [heading, paragraphs]));
      if (isUnchanged) {
        return saved;
      }
      return { ...words, updatedOn: todayAsText() };
    }),
  };
}
