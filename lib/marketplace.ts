import type {
  HomeBusiness,
  HomeCategoryId,
} from "@/lib/types";

export const startSellingPageHref = "/start-selling";
export const marketplacePageHref = "/marketplace";
export const marketplaceDealsHref = `${marketplacePageHref}?deals=1`;
export const favoritesPageHref = "/favorites";
export const cartPageHref = "/cart";
/** One checkout for everything in the cart, whichever shops it is from. */
export const checkoutPageHref = "/checkout";
/** The order just sent from the marketplace's checkout (18.4). */
export const orderPageHref = "/order";

/** "Under GH₵100" on the homepage: the limit in cedis, and the catalog with
    that as its highest price. */
export const lowPriceLimit = 100;
export const lowPricesHref = `${marketplacePageHref}?max=${lowPriceLimit}`;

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

/** "Shop by category" on the homepage, each with its photo (17.63). Six fill a
    row. Food & Drinks is under "All Categories" (the owner's choice). */
export const homeCategories: { category: Exclude<HomeCategoryId, "All">; photo: string }[] = [
  { category: "Fashion", photo: "/images/templates/boutique/ankara-wrap-dress.webp" },
  { category: "Electronics", photo: "/images/marketplace/interest-electronics.jpg" },
  { category: "Beauty", photo: "/images/marketplace/beauty.webp" },
  { category: "Home & Living", photo: "/images/marketplace/interest-home.jpg" },
  { category: "Arts & Crafts", photo: "/images/marketplace/interest-crafts.jpg" },
  { category: "Groceries", photo: "/images/templates/fresh/cat-fruits.jpg" },
];

/** The homepage's stores, in order: the first four are in "Featured
    Stores" on laptops. Phones and tablets slide on to the rest. */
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
    id: "abenas-naturals",
    storeSlug: "abenasnaturals",
    name: "Abena's Naturals",
    tagline: "Natural skincare & oils",
    location: "Accra",
    category: "Beauty",
    coverImage: "/images/marketplace/biz-abenas-naturals.jpg",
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
  {
    id: "amas-kitchen",
    storeSlug: "amaskitchen",
    name: "Ama's Kitchen",
    tagline: "Ghanaian food",
    location: "Kumasi",
    category: "Food & Drinks",
    coverImage: "/images/marketplace/biz-amas-kitchen.jpg",
  },
];

/** The stores after the first four. */
export const moreBusinesses: HomeBusiness[] = [
  {
    id: "hood-hub",
    storeSlug: "hoodhub",
    name: "Hood Hub",
    tagline: "Streetwear & sneakers",
    location: "Accra",
    category: "Fashion",
    coverImage: "/images/marketplace/hero-sneaker-seller.jpg",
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
  {
    id: "scent-atelier",
    storeSlug: "scentatelier",
    name: "Scent Atelier",
    tagline: "Perfumes & body mists",
    location: "Accra",
    category: "Beauty",
    coverImage: "/images/templates/fragrance/hero.webp",
  },
];

/** "Shop by town" on the homepage. The names match the
    stores' towns; a town with no stores is left out. */
export const homeTowns = [
  { name: "Accra", photo: "/images/marketplace/hero-makola-market.jpg" },
  { name: "Kumasi", photo: "/images/marketplace/biz-naa-ks-beads.jpg" },
  { name: "Bolgatanga", photo: "/images/marketplace/interest-crafts.jpg" },
  { name: "Eastern Region", photo: "/images/marketplace/biz-gold-coast-chocolate.jpg" },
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

/** Where an order from several shops goes, as one message, until there is a
    backend. The backend will take the whole order and send each shop its
    part, and this number can then go (17.28). */
export const sharedOrderWhatsAppNumber = testWhatsAppNumber;

// The homepage's product shelves are built from the stores' own
// products in lib/marketplace-listings.ts (Phase 16, 16.37).
