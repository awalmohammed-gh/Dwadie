import { discountPercentage } from "@/components/marketplace/DiscountBadge";
import { scentFamilyOf } from "@/lib/fragrance";
import { sortStoreProductCards } from "@/lib/store-listing";
import type { PriceRange, ProductSort, StoreProductCard } from "@/lib/types";

// The shop page of a Beauty (17.35), Fragrance or Boutique (17.57) store: what a
// shopper has chosen there, kept in the page's address so that Back, a refresh
// and a shared link all show the same products:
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
  price: PriceRange;
  inStockOnly: boolean;
  offersOnly: boolean;
  sort: ProductSort;
  /** Counts from 1. */
  page: number;
};

export const everyProduct: ShopChoices = {
  scents: [],
  sizes: [],
  colours: [],
  price: {},
  inStockOnly: false,
  offersOnly: false,
  sort: "recommended",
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

/** The choices an address asks for. Anything that makes no sense is left out. */
export function readShopChoices(address: URLSearchParams): ShopChoices {
  const page = Number(address.get("page"));
  return {
    scents: readList(address.get("scent")),
    sizes: readList(address.get("size")),
    colours: readList(address.get("colour")),
    price: { min: readAmount(address.get("min")), max: readAmount(address.get("max")) },
    inStockOnly: address.get("stock") === "1",
    offersOnly: address.get("offers") === "1",
    sort: sorts.find((sort) => sort === address.get("sort")) ?? "recommended",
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

/** How many filters are on. The order and the page are not filters. */
export function activeFilterCount({
  scents,
  sizes,
  colours,
  price,
  inStockOnly,
  offersOnly,
}: ShopChoices): number {
  const hasPrice = price.min !== undefined || price.max !== undefined;
  const listed = scents.length + sizes.length + colours.length;
  return listed + [hasPrice, inStockOnly, offersOnly].filter(Boolean).length;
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

/** Whether one of a product's sizes, or colours, was chosen. */
function hasChosen(chosen: string[], offered: string[] = []): boolean {
  return chosen.length === 0 || offered.some((choice) => chosen.includes(choice));
}

/** The products that fit the filters, in the chosen order. */
export function chosenShopCards(
  cards: StoreProductCard[],
  { scents, sizes, colours, price, inStockOnly, offersOnly, sort }: ShopChoices,
): StoreProductCard[] {
  const fitting = cards.filter((card) => {
    const isInScents = scents.length === 0 || scents.includes(scentFamilyOf(card) ?? "");
    const isInPrice = card.price >= (price.min ?? 0) && card.price <= (price.max ?? Infinity);
    const isInStock = !inStockOnly || !card.outOfStock;
    const isInOffers = !offersOnly || isOnOffer(card);
    const comesInThem =
      hasChosen(sizes, card.sizeOptions) && hasChosen(colours, card.colours);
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

/** The end of the price slider: the highest price, rounded up to 50. */
export function highestShopPrice(cards: StoreProductCard[]): number {
  const highest = Math.max(0, ...cards.map((card) => card.price));
  return Math.max(50, Math.ceil(highest / 50) * 50);
}
