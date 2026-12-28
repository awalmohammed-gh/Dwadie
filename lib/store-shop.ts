import { discountPercentage } from "@/components/marketplace/DiscountBadge";
import { scentFamilyOf } from "@/lib/fragrance";
import { formatCedis } from "@/lib/format-price";
import {
  detailChoicesIn,
  detailFilters,
  hasChosenDetails,
  type DetailChoices,
  type DetailFilterKey,
} from "@/lib/store-details";
import { sortStoreProductCards } from "@/lib/store-listing";
import type { PriceRange, ProductSort, StoreProductCard } from "@/lib/types";

// The shop page of a Beauty (17.35), Fragrance, Boutique (17.57), Tech (17.58),
// Artisan (17.60) or Fresh (17.62) store: what a shopper has chosen there, kept
// in the page's address so that Back, a refresh and a shared link all show the
// same products:
//
//   /abenasnaturals/shop?min=50&max=100&stock=1&offers=1&sort=price-low-high&page=2
//
// Only what differs from "everything, in the store's own order" is written.

export type ShopChoices = {
  /** Scent families, e.g. ["Woody", "Amber"]. Empty shows them all. */
  scents: string[];
  /** e.g. ["S", "M"]: what comes in one of them. Empty shows every size. */
  sizes: string[];
  /** e.g. ["Burgundy"]. Empty shows every colour. */
  colours: string[];
  /** The vendor's answers in the product form, e.g. { storage: ["256 GB"] }. */
  details: DetailChoices;
  price: PriceRange;
  inStockOnly: boolean;
  offersOnly: boolean;
  sort: ProductSort;
  /** Cards beside each other, or one product to a line (Tech). */
  view: "grid" | "list";
  /** Counts from 1. */
  page: number;
};

export const everyProduct: ShopChoices = {
  scents: [],
  sizes: [],
  colours: [],
  details: {},
  price: {},
  inStockOnly: false,
  offersOnly: false,
  sort: "recommended",
  view: "grid",
  page: 1,
};

/** How many products one page shows, unless the design says otherwise: two
    full rows on a computer. */
export const productsPerPage = 8;

const sorts: ProductSort[] = [
  "recommended",
  "price-low-high",
  "price-high-low",
  "highest-discount",
];

// ── The address ──────────────────────────────────────────────

/** An amount in cedis, or undefined when it isn't one. */
function readAmount(text: string | null): number | undefined {
  if (text === null || !/^\d+(\.\d{1,2})?$/.test(text)) {
    return undefined;
  }
  return Number(text);
}

/** Several choices written together, e.g. "S,M". */
function readList(text: string | null): string[] {
  return (text ?? "").split(",").filter((choice) => choice !== "");
}

function readDetails(address: URLSearchParams): DetailChoices {
  const details: DetailChoices = {};
  for (const { key } of detailFilters) {
    const chosen = readList(address.get(key));
    if (chosen.length > 0) {
      details[key] = chosen;
    }
  }
  return details;
}

/** The choices an address asks for. Anything that makes no sense is left out. */
export function readShopChoices(address: URLSearchParams): ShopChoices {
  const page = Number(address.get("page"));
  return {
    scents: readList(address.get("scent")),
    sizes: readList(address.get("size")),
    colours: readList(address.get("colour")),
    details: readDetails(address),
    price: { min: readAmount(address.get("min")), max: readAmount(address.get("max")) },
    inStockOnly: address.get("stock") === "1",
    offersOnly: address.get("offers") === "1",
    sort: sorts.find((sort) => sort === address.get("sort")) ?? "recommended",
    view: address.get("view") === "list" ? "list" : "grid",
    page: Number.isInteger(page) && page > 1 ? page : 1,
  };
}

/** A page's address with these choices, e.g. "/abenasnaturals/shop?page=2". */
export function shopChoicesHref(pageHref: string, choices: ShopChoices): string {
  const address = new URLSearchParams();
  if (choices.scents.length > 0) {
    address.set("scent", choices.scents.join(","));
  }
  if (choices.sizes.length > 0) {
    address.set("size", choices.sizes.join(","));
  }
  if (choices.colours.length > 0) {
    address.set("colour", choices.colours.join(","));
  }
  for (const { key } of detailFilters) {
    const chosen = choices.details[key] ?? [];
    if (chosen.length > 0) {
      address.set(key, chosen.join(","));
    }
  }
  if (choices.price.min !== undefined) {
    address.set("min", String(choices.price.min));
  }
  if (choices.price.max !== undefined) {
    address.set("max", String(choices.price.max));
  }
  if (choices.inStockOnly) {
    address.set("stock", "1");
  }
  if (choices.offersOnly) {
    address.set("offers", "1");
  }
  if (choices.sort !== "recommended") {
    address.set("sort", choices.sort);
  }
  if (choices.view === "list") {
    address.set("view", "list");
  }
  if (choices.page > 1) {
    address.set("page", String(choices.page));
  }

  const words = address.toString();
  return words === "" ? pageHref : `${pageHref}?${words}`;
}

// ── The products ─────────────────────────────────────────────

export function isOnOffer(card: StoreProductCard): boolean {
  return discountPercentage(card.originalPrice, card.price) >= 1;
}

/** "GH₵100 to GH₵500", "From GH₵100" or "Up to GH₵500". Undefined without a
    limit. */
export function priceRangeText({ min, max }: PriceRange): string | undefined {
  if (min !== undefined && max !== undefined) {
    return `${formatCedis(min)} to ${formatCedis(max)}`;
  }
  if (min !== undefined) {
    return `From ${formatCedis(min)}`;
  }
  return max === undefined ? undefined : `Up to ${formatCedis(max)}`;
}

export type ActiveFilter = {
  /** What is chosen, e.g. "256 GB". */
  label: string;
  /** What to change to take it away. */
  without: Partial<ShopChoices>;
};

/** Every filter that is on, one by one. The order, the view and the page are
    not filters. */
export function activeFilters(choices: ShopChoices): ActiveFilter[] {
  const { scents, sizes, colours, details, price, inStockOnly, offersOnly } = choices;
  const without = (list: string[], choice: string) => changedList(list, choice, false);

  const filters: ActiveFilter[] = [
    ...scents.map((scent) => ({ label: scent, without: { scents: without(scents, scent) } })),
    ...sizes.map((size) => ({
      label: `Size ${size}`,
      without: { sizes: without(sizes, size) },
    })),
    ...colours.map((colour) => ({
      label: colour,
      without: { colours: without(colours, colour) },
    })),
    ...detailFilters.flatMap(({ key, label }) => {
      const chosen = details[key] ?? [];
      return chosen.map((choice) => ({
        label: `${label}: ${choice}`,
        without: { details: { ...details, [key]: without(chosen, choice) } },
      }));
    }),
  ];

  const priceText = priceRangeText(price);
  if (priceText !== undefined) {
    filters.push({ label: priceText, without: { price: {} } });
  }
  if (inStockOnly) {
    filters.push({ label: "In stock", without: { inStockOnly: false } });
  }
  if (offersOnly) {
    filters.push({ label: "On sale", without: { offersOnly: false } });
  }
  return filters;
}

export function activeFilterCount(choices: ShopChoices): number {
  return activeFilters(choices).length;
}

/** A filter's list with one choice added or taken away. */
export function changedList(list: string[], choice: string, isChosen: boolean): string[] {
  const others = list.filter((other) => other !== choice);
  return isChosen ? [...others, choice] : others;
}

const letterSizes = ["XXS", "XS", "S", "M", "L", "XL", "XXL", "3XL", "4XL", "5XL"];

/** The sizes that can be bought, smallest first: letters, then numbers, then
    any other in the shop's own order. */
export function shopSizes(cards: StoreProductCard[]): string[] {
  function place(size: string): number {
    const letters = letterSizes.indexOf(size.toUpperCase());
    if (letters >= 0) {
      return letters;
    }
    const number = Number.parseFloat(size);
    return Number.isNaN(number) ? Infinity : letterSizes.length + number;
  }
  const sizes = [...new Set(cards.flatMap(({ sizeOptions = [] }) => sizeOptions))];
  return sizes.sort((first, second) => {
    const [firstPlace, secondPlace] = [place(first), place(second)];
    return firstPlace === secondPlace ? 0 : firstPlace - secondPlace;
  });
}

/** The colours the products come in, the most common first. */
export function shopColours(cards: StoreProductCard[]): string[] {
  const counts = new Map<string, number>();
  for (const colour of cards.flatMap(({ colours = [] }) => colours)) {
    counts.set(colour, (counts.get(colour) ?? 0) + 1);
  }
  return [...counts].sort(([, first], [, second]) => second - first).map(([colour]) => colour);
}

export type ListFilter = {
  /** e.g. "Material". */
  label: string;
  /** Every choice, e.g. ["Clay", "Leather"]. */
  all: string[];
  chosen: string[];
  /** What to change to choose another list. */
  changeTo: (list: string[]) => Partial<ShopChoices>;
};

/** The filters with a list of choices, for a design that shows these answers:
    the answers first, then size and colour in a shop that sells clothes. One
    with a single choice would change nothing, so it is left out. */
export function listFilters(
  cards: StoreProductCard[],
  { details, sizes, colours }: ShopChoices,
  keys: DetailFilterKey[],
): ListFilter[] {
  const filters: ListFilter[] = [
    ...detailFilters
      .filter(({ key }) => keys.includes(key))
      .map((filter) => ({
        label: filter.label,
        all: detailChoicesIn(cards, filter),
        chosen: details[filter.key] ?? [],
        changeTo: (list: string[]) => ({ details: { ...details, [filter.key]: list } }),
      })),
    {
      label: "Size",
      all: shopSizes(cards),
      chosen: sizes,
      changeTo: (list) => ({ sizes: list }),
    },
    {
      label: "Colour",
      all: shopColours(cards),
      chosen: colours,
      changeTo: (list) => ({ colours: list }),
    },
  ];
  return filters.filter(({ all }) => all.length > 1);
}

export type TickFilter = {
  label: string;
  isOn: boolean;
  changeTo: (isOn: boolean) => Partial<ShopChoices>;
};

/** The filters that are on or off, without the ones that would change nothing. */
export function tickFilters(
  cards: StoreProductCard[],
  { inStockOnly, offersOnly }: ShopChoices,
): TickFilter[] {
  const filters = [
    {
      label: "In stock",
      isUseful: cards.some((card) => card.outOfStock),
      isOn: inStockOnly,
      changeTo: (isOn: boolean) => ({ inStockOnly: isOn }),
    },
    {
      label: "On sale",
      isUseful: cards.some(isOnOffer),
      isOn: offersOnly,
      changeTo: (isOn: boolean) => ({ offersOnly: isOn }),
    },
  ];
  return filters.filter(({ isUseful, isOn }) => isUseful || isOn);
}

/** With one price for everything, there is nothing to choose. */
export function hasSeveralPrices(cards: StoreProductCard[]): boolean {
  return new Set(cards.map(({ price }) => price)).size > 1;
}

/** Whether one of a product's sizes, or colours, was chosen. */
function hasChosen(chosen: string[], offered: string[] = []): boolean {
  return chosen.length === 0 || offered.some((choice) => chosen.includes(choice));
}

/** The products that fit the filters, in the chosen order. */
export function chosenShopCards(
  cards: StoreProductCard[],
  { scents, sizes, colours, details, price, inStockOnly, offersOnly, sort }: ShopChoices,
): StoreProductCard[] {
  const fitting = cards.filter((card) => {
    const isInScents = scents.length === 0 || scents.includes(scentFamilyOf(card) ?? "");
    const isInPrice = card.price >= (price.min ?? 0) && card.price <= (price.max ?? Infinity);
    const isInStock = !inStockOnly || !card.outOfStock;
    const isInOffers = !offersOnly || isOnOffer(card);
    const comesInThem =
      hasChosen(sizes, card.sizeOptions) &&
      hasChosen(colours, card.colours) &&
      hasChosenDetails(card, details);
    return isInScents && comesInThem && isInPrice && isInStock && isInOffers;
  });
  return sortStoreProductCards(fitting, sort);
}

/** The products on one page. A page past the end shows the last one. */
export function shopPage(cards: StoreProductCard[], page: number, perPage = productsPerPage) {
  const pageCount = Math.max(1, Math.ceil(cards.length / perPage));
  const shownPage = Math.min(page, pageCount);
  const start = (shownPage - 1) * perPage;
  return {
    page: shownPage,
    pageCount,
    cards: cards.slice(start, start + perPage),
    /** "Showing 9 to 13 of 13": counted from 1. */
    first: start + 1,
    last: Math.min(start + perPage, cards.length),
  };
}

/** "Showing 5 products", or "Showing 1 to 12 of 18 products" with more pages. */
export function shownProductsText(
  count: number,
  { pageCount, first, last }: ReturnType<typeof shopPage>,
): string {
  const products = `${count} ${count === 1 ? "product" : "products"}`;
  return pageCount > 1 ? `Showing ${first} to ${last} of ${products}` : `Showing ${products}`;
}

/** The end of the price slider: the highest price, rounded up to 50. */
export function highestShopPrice(cards: StoreProductCard[]): number {
  const highest = Math.max(0, ...cards.map((card) => card.price));
  return Math.max(50, Math.ceil(highest / 50) * 50);
}
