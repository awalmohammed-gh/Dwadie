import { materialsIn } from "@/lib/materials";
import { isLongAnswer } from "@/lib/product-details";
import type { ProductDetail, StoreProductCard } from "@/lib/types";

// What a Tech shop (17.58) filters and compares by, and an Artisan shop (17.60)
// filters by: the vendor's answers in the product form, such as "Storage",
// "Condition" and "Material", and the options a shopper
// chooses from, such as 128 GB or 256 GB. Nothing is guessed: a product without
// an answer is "Not stated".

export type DetailFilterKey = "brand" | "storage" | "memory" | "condition" | "material";

/** What is chosen, e.g. { storage: ["256 GB"] }. */
export type DetailChoices = Partial<Record<DetailFilterKey, string[]>>;

export type DetailFilter = {
  /** Its name in the page's address. */
  key: DetailFilterKey;
  label: string;
  /** What a vendor may have called it, in small letters. */
  names: string[];
  /** The choices in one answer. */
  read: (answer: string) => string[];
};

/** Every filter there is. Each design shows the ones that suit it. */
export const detailFilters: DetailFilter[] = [
  { key: "brand", label: "Brand", names: ["brand"], read: wordsIn },
  { key: "storage", label: "Storage", names: ["storage"], read: amountsIn },
  { key: "memory", label: "Memory", names: ["memory (ram)", "memory", "ram"], read: amountsIn },
  { key: "condition", label: "Condition", names: ["condition"], read: wordsIn },
  { key: "material", label: "Material", names: ["material"], read: materialsIn },
];

// ── The choices of each filter ───────────────────────────────

const megabytes: Record<string, number> = { MB: 1, GB: 1000, TB: 1_000_000 };

/** The amounts in an answer, so "256GB SSD" and "256 GB" are the same choice. */
function amountsIn(answer: string): string[] {
  const withoutCommas = answer.replace(/(\d),(?=\d{3})/g, "$1");
  const amounts = withoutCommas.matchAll(/(\d+(?:\.\d+)?)\s*(MB|GB|TB)\b/gi);
  return [...amounts].map(([, number, unit = ""]) => `${Number(number)} ${unit.toUpperCase()}`);
}

/** Several answers written together: "Samsung, LG" as "Samsung" and "LG". */
function wordsIn(answer: string): string[] {
  return answer
    .split(",")
    .map((word) => word.trim())
    .filter((word) => word !== "");
}

/** How large an amount is, or undefined for words. */
function sizeOf(choice: string): number | undefined {
  const [number, unit = ""] = choice.split(" ");
  const perUnit = megabytes[unit];
  return perUnit === undefined ? undefined : Number(number) * perUnit;
}

const isSame = (first: string, second: string) => first.toLowerCase() === second.toLowerCase();

/** What a product answers to a filter: the options that can be bought, or else
    the vendor's answer. */
function choicesOf(card: StoreProductCard, { names, read }: DetailFilter): string[] {
  const isAsked = ({ name }: { name: string }) => names.includes(name.trim().toLowerCase());
  const option = card.options?.find(isAsked);
  const answers = option?.values ?? [card.details?.find(isAsked)?.value ?? ""];
  return answers.flatMap(read);
}

const materialFilter = detailFilters.filter(({ key }) => key === "material");

/** What a product is made of, in the order the vendor wrote it. */
export function materialsOf(card: StoreProductCard): string[] {
  return materialFilter.flatMap((filter) => choicesOf(card, filter));
}

/** Every choice of a filter, the smallest amount or first letter first. */
export function detailChoicesIn(cards: StoreProductCard[], filter: DetailFilter): string[] {
  const choices: string[] = [];
  for (const choice of cards.flatMap((card) => choicesOf(card, filter))) {
    if (!choices.some((known) => isSame(known, choice))) {
      choices.push(choice);
    }
  }
  return choices.sort(
    (first, second) =>
      (sizeOf(first) ?? 0) - (sizeOf(second) ?? 0) || first.localeCompare(second),
  );
}

/** Whether a product has one of the chosen answers to every filter in use. */
export function hasChosenDetails(card: StoreProductCard, chosen: DetailChoices): boolean {
  return detailFilters.every((filter) => {
    const wanted = chosen[filter.key] ?? [];
    const own = choicesOf(card, filter);
    return wanted.length === 0 || wanted.some((choice) => own.some((one) => isSame(one, choice)));
  });
}

// ── The details in a list, and side by side ──────────────────

/** Shown first, because shoppers compare these most. */
const comparedMost = [
  "storage",
  "memory (ram)",
  "memory",
  "ram",
  "screen size",
  "battery",
  "condition",
  "warranty",
];

export const notStated = "Not stated";

/** A product's details as short text. What the shopper chooses on the product's
    page, such as "128 GB, 256 GB", stands in for the vendor's one answer. */
function detailsOf(card: StoreProductCard): ProductDetail[] {
  const options = (card.options ?? []).map(({ name, values }) => ({
    name,
    value: values.join(", "),
  }));
  const answers = (card.details ?? []).filter(
    ({ name }) => !options.some((option) => isSame(option.name, name)),
  );
  return [...options, ...answers].filter(
    ({ name, value }) => name.trim() !== "" && value.trim() !== "",
  );
}

/** What a product says about a detail, e.g. "256 GB". */
export function detailText(card: StoreProductCard, detailName: string): string {
  return detailsOf(card).find(({ name }) => isSame(name, detailName))?.value ?? notStated;
}

/** What shoppers ask about something made by hand, and the names of the answers. */
const pieceQuestions = [
  { name: "Material", answers: ["material"] },
  { name: "Size", answers: ["measurements", "dimensions", "size"] },
  { name: "Care", answers: ["care"] },
];

/** A handmade piece's material, size and care, as far as the vendor said
    (Artisan, 17.59). */
export function pieceFacts(card: StoreProductCard): ProductDetail[] {
  return pieceQuestions.flatMap(({ name, answers }) => {
    const values = answers.map((answer) => detailText(card, answer));
    const value = values.find((text) => text !== notStated);
    return value === undefined ? [] : [{ name, value }];
  });
}

/** A detail's place in the order shoppers compare them. The rest come last. */
function comparedPlace(name: string): number {
  const found = comparedMost.indexOf(name.trim().toLowerCase());
  return found < 0 ? comparedMost.length : found;
}

/** The few details that matter most, for beside a price or in a cart (19.1). */
export function keyDetails(details: ProductDetail[], most: number): ProductDetail[] {
  return [...details]
    .sort((first, second) => comparedPlace(first.name) - comparedPlace(second.name))
    .slice(0, most);
}

/** The names of the products' details, the most compared first. */
function detailNames(details: ProductDetail[]): string[] {
  const names: string[] = [];
  for (const { name } of details) {
    if (!names.some((known) => isSame(known, name))) {
      names.push(name);
    }
  }
  return names.sort((first, second) => comparedPlace(first) - comparedPlace(second));
}

/** The columns of the list: up to four short details that at least half of the
    products have. */
export function listedDetails(cards: StoreProductCard[], most = 4): string[] {
  const short = cards.map((card) => detailsOf(card).filter((detail) => !isLongAnswer(detail)));
  return detailNames(short.flat())
    .filter((name) => {
      const answered = short.filter((details) => details.some((one) => isSame(one.name, name)));
      return answered.length * 2 >= cards.length;
    })
    .slice(0, most);
}

export type ComparedDetail = {
  name: string;
  /** One for each product, in the same order. */
  values: string[];
  isDifferent: boolean;
};

/** Every detail of the products side by side. */
export function comparedDetails(cards: StoreProductCard[]): ComparedDetail[] {
  return detailNames(cards.flatMap(detailsOf)).map((name) => {
    const values = cards.map((card) => detailText(card, name));
    return { name, values, isDifferent: values.some((value) => !isSame(value, values[0] ?? "")) };
  });
}
