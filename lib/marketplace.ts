import type {
  HomeBusiness,
  HomeCategoryId,
} from "@/lib/types";

export const startSellingPageHref = "/start-selling";
export const marketplacePageHref = "/marketplace";
export const marketplaceDealsHref = `${marketplacePageHref}?deals=1`;

export function marketplaceCategoryHref(category: HomeCategoryId) {
  return category === "All"
    ? marketplacePageHref
    : `${marketplacePageHref}?${new URLSearchParams({ category })}`;
}

export const marketplaceCategories: HomeCategoryId[] = [
  "All",
  "Fashion",
  "Beauty",
  "Food & Drinks",
  "Groceries",
  "Electronics",
  "Home & Living",
  "Arts & Crafts",
];

export const ghanaLocations = [
  "All of Ghana",
  "Accra",
  "Kumasi",
  "Bolgatanga",
  "Eastern Region",
] as const;

export const featuredBusinesses: HomeBusiness[] = [
  {
    id: "amas-fashion",
    storeSlug: "amasfashion",
    name: "Ama's Fashion",
    tagline: "Fashion boutique",
    location: "Accra",
    category: "Fashion",
    coverImage: "/images/marketplace/biz-amas-fashion.jpg",
  },
  {
    id: "amas-kitchen",
    storeSlug: "amaskitchen",
    name: "Ama's Kitchen",
    tagline: "Ghanaian food",
    location: "Kumasi",
    category: "Food & Drinks",
    coverImage: "/images/marketplace/biz-amas-kitchen.jpg",
  },
  {
    id: "kojos-gadgets",
    storeSlug: "kojosgadgets",
    name: "Kojo's Gadgets",
    tagline: "Electronics accessories",
    location: "Accra",
    category: "Electronics",
    coverImage: "/images/marketplace/biz-kojos-gadgets.jpg",
  },
  {
    id: "bolga-weavers",
    storeSlug: "bolgaweavers",
    name: "Bolga Weavers",
    tagline: "Artisan baskets",
    location: "Bolgatanga",
    category: "Arts & Crafts",
    coverImage: "/images/marketplace/biz-bolga-weavers.jpg",
  },
];

export const moreBusinesses: HomeBusiness[] = [
  {
    id: "abenas-naturals",
    storeSlug: "abenasnaturals",
    name: "Abena's Naturals",
    tagline: "Natural skincare & oils",
    location: "Accra",
    category: "Beauty",
    coverImage: "/images/marketplace/biz-abenas-naturals.jpg",
  },
  {
    id: "gold-coast-chocolate",
    storeSlug: "goldcoastchocolate",
    name: "Gold Coast Chocolate",
    tagline: "Ghanaian chocolate & cocoa",
    location: "Eastern Region",
    category: "Groceries",
    coverImage: "/images/marketplace/biz-gold-coast-chocolate.jpg",
  },
  {
    id: "naa-ks-beads",
    storeSlug: "naaksbeads",
    name: "Naa K's Beads",
    tagline: "Handmade bead jewellery",
    location: "Kumasi",
    category: "Arts & Crafts",
    coverImage: "/images/marketplace/biz-naa-ks-beads.jpg",
  },
  {
    id: "kofis-snacks",
    storeSlug: "kofissnacks",
    name: "Kofi's Snacks",
    tagline: "Ghanaian snacks & treats",
    location: "Accra",
    category: "Groceries",
    coverImage: "/images/marketplace/biz-kofis-snacks.jpg",
  },
];

// ── Ordering on WhatsApp ─────────────────────────────────────

/** TEST NUMBER: the project owner's test number. While the marketplace
    shows sample shops, every shop's orders go to this one WhatsApp
    number, so test orders reach the owner and never a stranger. Keep it
    in international form with the country code, e.g. "+233 24 123 4567"
    (spaces and the + are fine; a local "024..." number won't work).
    Left empty, the bag shows "hasn't added a WhatsApp number yet" in
    place of the order buttons, and nothing can be sent. */
export const testWhatsAppNumber = "+233 20 125 9784";

/** Each shop's WhatsApp number, by the store's slug (the bag's
    vendorSlug, e.g. "amasfashion", Phase 16). All of them use the test
    number for now: swap in each shop's real number when real shop data
    arrives. */
const shopWhatsAppNumbers: Record<string, string> = {
  amasfashion: testWhatsAppNumber,
  amaskitchen: testWhatsAppNumber,
  kojosgadgets: testWhatsAppNumber,
  abenasnaturals: testWhatsAppNumber,
  bolgaweavers: testWhatsAppNumber,
  hoodhub: testWhatsAppNumber,
  kofissnacks: testWhatsAppNumber,
  naaksbeads: testWhatsAppNumber,
  goldcoastchocolate: testWhatsAppNumber,
};

/** A shop's WhatsApp number, or "" when it has none. */
export function whatsAppNumberForShop(vendorSlug: string): string {
  const number = shopWhatsAppNumbers[vendorSlug];
  if (number === undefined) {
    return "";
  }
  return number;
}

// The homepage's product shelves are built from the stores' own
// products in lib/marketplace-listings.ts (Phase 16, 16.37).
