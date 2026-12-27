import { storefrontProducts } from "@/lib/storefront";
import type { StorefrontStore, StoreProductCard } from "@/lib/types";

// What the Fragrance design reads from a store's products: the bottle, the
// scent and its family, as the vendor answered them in the product form
// (lib/product-details.ts). Any store can choose the design, so everything
// here is left out for products that are not perfume.

/** The product form's questions the design treats specially. */
export const scentNotesLabel = "Scent notes";
export const scentFamilyLabel = "Scent family";

type WithDetails = Pick<StoreProductCard, "details">;

/** One answer from the product form, e.g. "Scent family" gives "Woody". */
function detailOf({ details }: WithDetails, name: string): string | undefined {
  return details?.find((detail) => detail.name === name)?.value.trim() || undefined;
}

// ── A product's lines ────────────────────────────────────────

/** Short enough for a small card. Others show in full. */
const shortConcentrations: Record<string, string> = {
  "Eau de parfum": "EDP",
  "Eau de toilette": "EDT",
  "Eau de cologne": "EDC",
};

/** "EDP · 100 ml". For other products what is known, e.g. "250 ml". */
export function bottleLine(card: StoreProductCard): string {
  const concentration = detailOf(card, "Concentration") ?? "";
  const size = card.sizeOptions?.join(", ") ?? card.unitLabel;
  return [shortConcentrations[concentration] ?? concentration, size].filter(Boolean).join(" · ");
}

const mostNotesOnCard = 2;

/** "Bergamot · Labdanum": the first scent notes. */
export function notesLine(card: StoreProductCard): string {
  const notes = detailOf(card, scentNotesLabel)?.split(",") ?? [];
  return notes
    .slice(0, mostNotesOnCard)
    .map((note) => note.trim())
    .join(" · ");
}

// ── Scent families ───────────────────────────────────────────

export function scentFamilyOf(card: WithDetails): string | undefined {
  return detailOf(card, scentFamilyLabel);
}

export type ScentFamily = { name: string; productCount: number; imageSrc?: string };

/** The scent families a store sells, the one with most products first. The
    photo is of a family's last product, because the first ones are usually on
    the category tiles already. */
export function scentFamilies(cards: StoreProductCard[]): ScentFamily[] {
  const families = new Map<string, ScentFamily>();
  for (const card of cards) {
    const name = scentFamilyOf(card);
    if (name !== undefined) {
      const known = families.get(name);
      families.set(name, {
        name,
        productCount: (known?.productCount ?? 0) + 1,
        imageSrc: card.imageSrc ?? known?.imageSrc,
      });
    }
  }
  return [...families.values()].sort((a, b) => b.productCount - a.productCount);
}

// ── Words ────────────────────────────────────────────────────

/** Whether a store sells mostly perfume. */
function sellsPerfume(store: StorefrontStore): boolean {
  if (/fragrance|perfume/i.test(store.category)) {
    return true;
  }
  const products = storefrontProducts(store);
  const perfumes = products.filter((product) => product.type === "Perfume");
  return perfumes.length > products.length / 2;
}

const perfumeWords = {
  product: "fragrance",
  products: "fragrances",
  all: "All fragrances",
  search: "Search fragrances, brands and notes",
  searchOnPhone: "Search fragrances",
  categories: "Shop by collection",
  offers: "Fragrance offers",
  help: "Need help choosing a scent?",
  guidance: "Fragrance guidance",
};

const otherWords: typeof perfumeWords = {
  product: "product",
  products: "products",
  all: "All products",
  search: "Search products",
  searchOnPhone: "Search products",
  categories: "Shop by category",
  offers: "On offer now",
  help: "Need help choosing?",
  guidance: "Help with choosing",
};

/** The design's own words, which name fragrances only in a store that sells
    them. */
export function fragranceWords(store: StorefrontStore): typeof perfumeWords {
  return sellsPerfume(store) ? perfumeWords : otherWords;
}
