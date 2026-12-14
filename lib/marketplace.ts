import type {
  HomeBusiness,
  HomeCategoryId,
  HomeInterest,
} from "@/lib/types";

export const startSellingPageHref = "/start-selling";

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
    avatarBg: "#113f36",
    avatarText: "#e6d28a",
    iconKind: "monogram-a",
  },
  {
    id: "amas-kitchen",
    storeSlug: "amaskitchen",
    name: "Ama's Kitchen",
    tagline: "Ghanaian food",
    location: "Kumasi",
    category: "Food & Drinks",
    coverImage: "/images/marketplace/biz-amas-kitchen.jpg",
    avatarBg: "#f5a623",
    avatarText: "#ffffff",
    iconKind: "bowl",
  },
  {
    id: "kojos-gadgets",
    storeSlug: "kojosgadgets",
    name: "Kojo's Gadgets",
    tagline: "Electronics accessories",
    location: "Accra",
    category: "Electronics",
    coverImage: "/images/marketplace/biz-kojos-gadgets.jpg",
    avatarBg: "#121916",
    avatarText: "#d6f36b",
    iconKind: "monogram-k",
  },
  {
    id: "bolga-weavers",
    storeSlug: "bolgaweavers",
    name: "Bolga Weavers",
    tagline: "Artisan baskets",
    location: "Bolgatanga",
    category: "Arts & Crafts",
    coverImage: "/images/marketplace/biz-bolga-weavers.jpg",
    avatarBg: "#6a4e35",
    avatarText: "#f2d5a7",
    iconKind: "weave",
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
    avatarBg: "#184c3d",
    avatarText: "#b7e4c7",
    iconKind: "leaf",
    overlayAvatar: true,
  },
  {
    id: "gold-coast-chocolate",
    storeSlug: "goldcoastchocolate",
    name: "Gold Coast Chocolate",
    tagline: "Ghanaian chocolate & cocoa",
    location: "Eastern Region",
    category: "Groceries",
    coverImage: "/images/marketplace/biz-gold-coast-chocolate.jpg",
    avatarBg: "#573724",
    avatarText: "#f6e7d7",
    iconKind: "cocoa",
    overlayAvatar: true,
  },
  {
    id: "naa-ks-beads",
    storeSlug: "naaksbeads",
    name: "Naa K's Beads",
    tagline: "Handmade bead jewellery",
    location: "Kumasi",
    category: "Arts & Crafts",
    coverImage: "/images/marketplace/biz-naa-ks-beads.jpg",
    avatarBg: "#523523",
    avatarText: "#f3d5a5",
    iconKind: "beads",
    overlayAvatar: true,
  },
  {
    id: "kofis-snacks",
    storeSlug: "kofissnacks",
    name: "Kofi's Snacks",
    tagline: "Ghanaian snacks & treats",
    location: "Accra",
    category: "Groceries",
    coverImage: "/images/marketplace/biz-kofis-snacks.jpg",
    avatarBg: "#4a3c1c",
    avatarText: "#f9d649",
    iconKind: "plantain",
    overlayAvatar: true,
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

// The homepage's product lists ("Shop products", "Recently added
// products" and "More products to explore") are built from the stores'
// own products in lib/marketplace-listings.ts (Phase 16, 16.37).

export const shopByInterests: HomeInterest[] = [
  {
    id: "interest-fashion",
    titleLine1: "Ghanaian",
    titleLine2: "Fashion",
    category: "Fashion",
    imageSrc: "/images/marketplace/interest-fashion.jpg",
  },
  {
    id: "interest-beauty",
    titleLine1: "Beauty &",
    titleLine2: "Skincare",
    category: "Beauty",
    imageSrc: "/images/marketplace/prod-shea-butter.jpg",
  },
  {
    id: "interest-food",
    titleLine1: "Food &",
    titleLine2: "Drinks",
    category: "Food & Drinks",
    imageSrc: "/images/marketplace/prod-jollof-pack.jpg",
  },
  {
    id: "interest-crafts",
    titleLine1: "Arts &",
    titleLine2: "Crafts",
    category: "Arts & Crafts",
    imageSrc: "/images/marketplace/interest-crafts.jpg",
  },
  {
    id: "interest-electronics",
    titleLine1: "Electronics",
    titleLine2: "& Gadgets",
    category: "Electronics",
    imageSrc: "/images/marketplace/interest-electronics.jpg",
  },
  {
    id: "interest-home",
    titleLine1: "Home",
    titleLine2: "& Living",
    category: "Home & Living",
    imageSrc: "/images/marketplace/interest-home.jpg",
  },
];
