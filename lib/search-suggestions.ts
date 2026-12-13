import type {
  BusinessSuggestion,
  ProductSuggestion,
  SuggestionSource,
} from "@/lib/types";
import { sampleBusinesses } from "@/lib/businesses";
import { sampleProducts } from "@/lib/sample-store";

// What the marketplace search suggests as you type (4.3), and how matches
// are found.

// At most this many of each kind are shown (SG3).
const maxProducts = 4;
const maxBusinesses = 3;

/** SAMPLE DATA (SG6): invented products, for previews only. The first three
    come from the marketplace wireframe; the next four are the homepage's
    example store's products, reused by name; the last three are extra.
    Categories use the existing category names (lib/categories.ts). */
const sampleProductSuggestions: ProductSuggestion[] = [
  { kind: "product", name: "Everyday Sneakers", category: "Fashion" },
  { kind: "product", name: "Leather Handbag", category: "Fashion" },
  { kind: "product", name: "Wireless Headphones", category: "Electronics" },
  { kind: "product", name: sampleProducts.ankaraDress.name, category: "Fashion" },
  { kind: "product", name: sampleProducts.kenteTop.name, category: "Fashion" },
  { kind: "product", name: sampleProducts.kenteTunic.name, category: "Fashion" },
  { kind: "product", name: sampleProducts.adinkraEarrings.name, category: "Fashion" },
  { kind: "product", name: "Shea Butter Cream", category: "Beauty" },
  { kind: "product", name: "Jollof Spice Mix", category: "Food & Drinks" },
  { kind: "product", name: "Woven Basket", category: "Arts & Crafts" },
];

// "Kumasi, Ghana" → "Kumasi": the part before the first comma.
// A location with no comma is already just the town.
function townFromLocation(location: string): string {
  const commaIndex = location.indexOf(",");
  if (commaIndex === -1) {
    return location;
  }
  return location.slice(0, commaIndex);
}

/** SAMPLE DATA (SG6): the homepage's four invented businesses
    (lib/businesses.ts), reused rather than copied. */
const sampleBusinessSuggestions: BusinessSuggestion[] = sampleBusinesses.map(
  (business) => ({
    kind: "business",
    name: business.name,
    category: business.category,
    town: townFromLocation(business.location),
    href: business.href,
  }),
);

/** Everything the preview search can suggest. */
export const sampleSuggestionSource: SuggestionSource = {
  products: sampleProductSuggestions,
  businesses: sampleBusinessSuggestions,
};

/** The suggestions for what was typed (SG3): names that contain the text,
    whatever the capital letters, at most 4 products and 3 businesses, in
    the source's order. Only spaces, or nothing, matches nothing. */
export function findSuggestions(
  query: string,
  source: SuggestionSource,
): SuggestionSource {
  const typed = query.trim().toLowerCase();
  if (typed === "") {
    return { products: [], businesses: [] };
  }

  function nameMatches(suggestion: { name: string }): boolean {
    return suggestion.name.toLowerCase().includes(typed);
  }

  return {
    products: source.products.filter(nameMatches).slice(0, maxProducts),
    businesses: source.businesses.filter(nameMatches).slice(0, maxBusinesses),
  };
}
