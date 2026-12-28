import { fewestMaterials, fewestMoreProducts } from "@/lib/store-home";
import {
  fewestDeals,
  fewestGroups,
  mostGroups,
  mostInGroup,
  mostInProductRow,
  type HomepageSection,
} from "@/lib/store-sections";
import type {
  StorePromotionalCollection,
  StoreSectionHeadings,
  StoreSectionVisibility,
  StoreWebsite,
} from "@/lib/types";
import { slugifyCategory } from "@/lib/vendor-categories";
import {
  checkFilledAndDifferent,
  rowsFrom,
  textOrNothing,
  visibilityChanges,
  type EditorRow,
} from "@/lib/website-editor";
import type { WebsiteChanges } from "@/lib/website-store";

// What the website editor's Sections page (18.9) knows apart from how it
// looks, in the same four parts as the other tabs (lib/website-editor.ts).
//
// Plain values and functions, no React.

/** The switches on the page. */
export type SectionSwitch =
  | "highlights"
  | "categories"
  | "deals"
  | "newArrivals"
  | "featuredProducts"
  | "promotionalCollections"
  | "closeUp"
  | "materials"
  | "kinds"
  | "promotion"
  | "story"
  | "whatsappHelp";

const sectionSwitches: SectionSwitch[] = [
  "highlights",
  "categories",
  "deals",
  "newArrivals",
  "featuredProducts",
  "promotionalCollections",
  "closeUp",
  "materials",
  "kinds",
  "promotion",
  "story",
  "whatsappHelp",
];

/** One group of products. */
export type GroupRow = EditorRow<{
  /** Its name in addresses. "" until a new group is saved. */
  address: string;
  title: string;
  productSlugs: string[];
}>;

export type SectionsValues = {
  shown: Record<SectionSwitch, boolean>;
  /** "" for the template's own heading. */
  headings: Record<keyof StoreSectionHeadings, string>;
  categorySlugs: string[];
  newArrivalSlugs: string[];
  featuredSlugs: string[];
  groups: GroupRow[];
};

/** What the store has to show, for saying why a section is empty. */
export type SectionFacts = {
  categoryCount: number;
  productCount: number;
  /** Discounted products in stock. */
  dealCount: number;
  /** Whether a featured product can be shown large (closeUpProduct). */
  hasCloseUp: boolean;
  /** How many materials its products name, as far as the homepage shows them. */
  materialCount: number;
  /** Whether it sells several kinds of products. */
  hasKinds: boolean;
};

export function sectionsValuesFrom(website: StoreWebsite): SectionsValues {
  const shown = Object.fromEntries(
    sectionSwitches.map((part) => [part, website.sectionVisibility?.[part] !== false]),
  ) as SectionsValues["shown"];

  return {
    shown,
    headings: {
      categories: "",
      deals: "",
      newArrivals: "",
      featuredProducts: "",
      closeUp: "",
      materials: "",
      groups: "",
      ...website.sectionHeadings,
    },
    categorySlugs: website.featuredCategorySlugs,
    newArrivalSlugs: website.newArrivalSlugs ?? [],
    featuredSlugs: website.featuredProductSlugs,
    groups: rowsFrom(
      (website.promotionalCollections ?? []).map(({ id, title, productSlugs }) => ({
        address: id,
        title,
        productSlugs,
      })),
    ),
  };
}

export function checkSections({ groups }: SectionsValues): Record<string, string | undefined> {
  const titles = groups.map(({ title }) => title);
  return Object.fromEntries(
    titles.map((_, index) => [
      `groups.${index}.title`,
      checkFilledAndDifferent(
        titles,
        index,
        "Enter a name, or remove this group.",
        "You already have a group with this name.",
      ),
    ]),
  );
}

/** The groups to save. A group keeps its address when it is renamed, so links
    to it still work. A new one's address comes from its name. */
function groupsFrom(rows: GroupRow[]): StorePromotionalCollection[] {
  const taken = new Set(rows.map(({ address }) => address));

  function newAddress(title: string): string {
    const wanted = slugifyCategory(title) || "group";
    let address = wanted;
    for (let number = 2; taken.has(address); number += 1) {
      address = `${wanted}-${number}`;
    }
    taken.add(address);
    return address;
  }

  return rows.map(({ address, title, productSlugs }) => ({
    id: address || newAddress(title),
    title: title.trim(),
    productSlugs,
  }));
}

/** The headings that were filled in, or nothing when none were. */
function headingsFrom(headings: SectionsValues["headings"]): StoreSectionHeadings | undefined {
  const filled = Object.entries(headings).filter(([, text]) => textOrNothing(text) !== undefined);
  if (filled.length === 0) {
    return undefined;
  }
  return Object.fromEntries(filled.map(([section, text]) => [section, text.trim()]));
}

/** An empty list is not saved at all. */
function listOrNothing<Item>(items: Item[]): Item[] | undefined {
  return items.length === 0 ? undefined : items;
}

export function sectionsChangesFrom(
  values: SectionsValues,
  website: StoreWebsite,
): WebsiteChanges {
  const switches: StoreSectionVisibility = values.shown;
  return {
    ...visibilityChanges(website, switches),
    sectionHeadings: headingsFrom(values.headings),
    featuredCategorySlugs: values.categorySlugs,
    newArrivalSlugs: listOrNothing(values.newArrivalSlugs),
    featuredProductSlugs: values.featuredSlugs,
    promotionalCollections: listOrNothing(groupsFrom(values.groups)),
  };
}

export const groupLimits = { most: mostGroups, productsIn: mostInGroup, title: 40 };

// ── Why a section may not show ───────────────────────────────

/** What customers see instead of a section that is switched on but has too
    little to show, or that the website fills in by itself. Undefined when it
    shows what the vendor chose. */
export function sectionNote(
  section: HomepageSection,
  values: SectionsValues,
  website: StoreWebsite,
  facts: SectionFacts,
): string | undefined {
  const { templateId } = website;
  const pickedForYou = "None chosen, so your website picks for you.";

  switch (section) {
    case "highlights":
      return website.highlights.length === 0
        ? "Hidden for now: you have no reasons yet."
        : undefined;

    case "categories":
      if (facts.categoryCount < 2) {
        return "Hidden for now. It shows once two of your categories have published products.";
      }
      return values.categorySlugs.length === 0 ? pickedForYou : undefined;

    case "deals": {
      const fewest = fewestDeals(templateId);
      if (facts.dealCount >= fewest) {
        return undefined;
      }
      const needed = fewest === 1 ? "one discounted product" : "two discounted products";
      return `Hidden for now. It shows once you have ${needed} in stock.`;
    }

    case "newArrivals":
      return newArrivalsNote(values, website, facts);

    case "featuredProducts":
      if (facts.productCount === 0) {
        return "Hidden for now. It shows once you have published products.";
      }
      return values.featuredSlugs.length === 0 ? pickedForYou : undefined;

    case "closeUp":
      return facts.hasCloseUp
        ? undefined
        : "Hidden for now. It shows once a featured product has a photo and says its material, measurements or care.";

    case "materials":
      return facts.materialCount < fewestMaterials
        ? "Hidden for now. It shows once your products name three different materials."
        : undefined;

    case "groups": {
      const filled = values.groups.filter(({ productSlugs }) => productSlugs.length > 0);
      if (filled.length >= fewestGroups(templateId)) {
        return undefined;
      }
      const needed = fewestGroups(templateId) === 1 ? "a group has" : "two groups have";
      return `Hidden for now. It shows once ${needed} products.`;
    }

    case "kinds":
      return facts.hasKinds
        ? undefined
        : "Hidden for now. It shows once you sell several kinds of products.";

    case "promotion":
      return website.promotion === undefined
        ? "Hidden for now: you have no promotion yet."
        : undefined;

    case "storyAndHelp":
      return undefined;
  }
}

/** With no new products chosen, the homepage shows some it left out instead,
    unless each kind of product has a row of its own. */
function newArrivalsNote(
  values: SectionsValues,
  { templateId }: StoreWebsite,
  facts: SectionFacts,
): string | undefined {
  if (values.newArrivalSlugs.length > 0) {
    return undefined;
  }
  const featuredCount = values.featuredSlugs.length || mostInProductRow[templateId];
  const hasMore = facts.productCount - featuredCount >= fewestMoreProducts;
  const hasRowsOfKinds = facts.hasKinds && values.shown.kinds;
  if (hasMore && !hasRowsOfKinds) {
    return 'None chosen, so other products show here instead, as "More to explore".';
  }
  return "Hidden for now. It shows once you choose some products.";
}
