import { testWhatsAppNumber } from "@/lib/marketplace";
import { slugifyProduct } from "@/lib/products";
import type {
  ProductDetail,
  StorefrontStore,
  StoreWebsite,
  VendorCategory,
  VendorProduct,
} from "@/lib/types";

// SAMPLE DATA: Scent Atelier, the store that shows the Fragrance design. Its
// perfumes, prices and words are invented, and its orders go to the test
// WhatsApp number. The backend will replace all of it.

const photos = "/images/templates/fragrance";

const store: StorefrontStore = {
  slug: "scentatelier",
  name: "Scent Atelier",
  category: "Fragrance & Perfume",
  location: "Accra, Ghana",
  description: "Premium perfumes, body mists and gift sets.",
  coverSrc: `${photos}/hero.webp`,
  verified: false,
  whatsAppNumber: testWhatsAppNumber,
  socialLinks: [],
};

// ── Products ─────────────────────────────────────────────────

const collections = ["For her", "For him", "Unisex", "Perfume oils", "Body mists", "Gift sets"];

type SampleFragrance = {
  name: string;
  collection: string;
  /** In cedis. With `sizes`, the smallest one's. */
  price: number;
  offerPrice?: number;
  /** Eau de parfum when left out. */
  concentration?: string;
  size: string;
  /** For a fragrance sold in several sizes, the smallest first. */
  sizes?: { name: string; price: number; stock?: number }[];
  /** How many are left, when it comes in one size. Leave out when the store
      doesn't count (18.3). */
  stock?: number;
  family: string;
  /** What is smelled first, then in the middle, then last. */
  notes: [string, string, string];
};

const fragrances: SampleFragrance[] = [
  {
    name: "Rose Elixir", collection: "For her",
    price: 220, offerPrice: 195, size: "50 ml", stock: 14,
    family: "Floral", notes: ["Pink pepper", "Rose", "White musk"],
  },
  {
    name: "Nocturne Oud", collection: "For him",
    price: 395, offerPrice: 360, size: "100 ml", stock: 3,
    family: "Woody", notes: ["Cardamom", "Leather", "Oud"],
  },
  {
    name: "Amber No. 08", collection: "Unisex",
    price: 310, offerPrice: 280, size: "100 ml",
    family: "Amber", notes: ["Bergamot", "Labdanum", "Amber"],
  },
  {
    name: "Santal", collection: "Perfume oils",
    price: 150, concentration: "Perfume oil", size: "10 ml",
    family: "Woody", notes: ["Iris", "Cedar", "Sandalwood"],
  },
  {
    name: "Velvet Peony", collection: "Body mists",
    price: 125, concentration: "Body mist", size: "75 ml",
    family: "Floral", notes: ["Pear", "Peony", "Musk"],
  },
  {
    name: "Discovery Duo", collection: "Gift sets",
    price: 240, size: "2 x 10 ml",
    family: "Floral", notes: ["Mandarin", "Rose", "Musk"],
  },
  {
    name: "Bloom Atelier", collection: "For her",
    price: 155, size: "30 ml",
    sizes: [{ name: "30 ml", price: 155, stock: 9 }, { name: "50 ml", price: 185, stock: 2 }],
    family: "Floral", notes: ["Pear", "Magnolia", "Musk"],
  },
  {
    name: "Riviera Blue", collection: "For him",
    price: 295, size: "100 ml",
    family: "Fresh", notes: ["Sea salt", "Sage", "Cedar"],
  },
  {
    name: "Golden Santal", collection: "Unisex",
    price: 320, size: "100 ml",
    family: "Woody", notes: ["Cardamom", "Iris", "Sandalwood"],
  },
  {
    name: "Midnight Orchid", collection: "For her",
    price: 210, size: "50 ml",
    family: "Floral", notes: ["Plum", "Orchid", "Amber"],
  },
  {
    name: "Vetiver Terrace", collection: "For him",
    price: 285, size: "100 ml",
    family: "Woody", notes: ["Lemon", "Vetiver", "Oakmoss"],
  },
  {
    name: "White Musk", collection: "Unisex",
    price: 175, size: "50 ml",
    family: "Fresh", notes: ["Bergamot", "Lily", "White musk"],
  },
  {
    name: "Citrus Muse", collection: "Unisex",
    price: 195, offerPrice: 165, size: "50 ml",
    family: "Citrus", notes: ["Lime", "Neroli", "Cedar"],
  },
  {
    name: "Cedar & Spice", collection: "For him",
    price: 325, offerPrice: 295, size: "100 ml",
    family: "Woody", notes: ["Pepper", "Clove", "Cedar"],
  },
  {
    name: "Velvet Vanilla", collection: "For her",
    price: 165, offerPrice: 140, size: "30 ml",
    family: "Sweet", notes: ["Orange", "Tonka", "Vanilla"],
  },
  {
    name: "Emerald Wood", collection: "For him",
    price: 310, size: "100 ml",
    family: "Woody", notes: ["Basil", "Cypress", "Cedar"],
  },
  {
    name: "Spiced Amber", collection: "Unisex",
    price: 195, size: "50 ml",
    family: "Amber", notes: ["Pepper", "Cinnamon", "Amber"],
  },
  {
    name: "Ocean Breeze", collection: "Unisex",
    price: 265, size: "100 ml",
    family: "Fresh", notes: ["Sea salt", "Mint", "Driftwood"],
  },
];

const whoItIsFor: Record<string, string> = { "For her": "Women", "For him": "Men" };

/** The answers to the product form's questions about a perfume. */
function detailsOf(fragrance: SampleFragrance): ProductDetail[] {
  return [
    { name: "Concentration", value: fragrance.concentration ?? "Eau de parfum" },
    { name: "Bottle size", value: fragrance.size },
    { name: "Who it's for", value: whoItIsFor[fragrance.collection] ?? "Women and men" },
    { name: "Scent family", value: fragrance.family },
    { name: "Scent notes", value: fragrance.notes.join(", ") },
  ];
}

/** The photo's file name: "Amber No. 08" is amber-no-08, and "Cedar & Spice"
    is cedar-spice. */
function photoOf(name: string): string {
  return `${photos}/${slugifyProduct(name)}.webp`;
}

function toProduct(fragrance: SampleFragrance): VendorProduct {
  const { name, notes, sizes = [] } = fragrance;
  const slug = slugifyProduct(name);
  const [first, middle, last] = notes;

  return {
    id: `prod-${store.slug}-${slug}`,
    name,
    slug,
    description: `${first} opens the scent, then ${middle.toLowerCase()}, with ${last.toLowerCase()} at the end.`,
    category: fragrance.collection,
    kind: "Beauty",
    type: "Perfume",
    details: detailsOf(fragrance),
    price: fragrance.price,
    discountPrice: fragrance.offerPrice,
    status: "published",
    availability: "in_stock",
    stock: fragrance.stock,
    soldIn: "everywhere",
    images: [{ id: `img-${store.slug}-${slug}`, url: photoOf(name), isPrimary: true }],
    optionGroups:
      sizes.length === 0
        ? []
        : [{ id: "bottle-size", name: "Bottle size", values: sizes.map((size) => size.name) }],
    variants: sizes.map((size) => ({
      id: `var-${slugifyProduct(size.name)}`,
      name: size.name,
      price: size.price,
      available: true,
      stock: size.stock,
    })),
    updatedAt: "2026-12-26T10:00:00Z",
  };
}

const products = fragrances.map(toProduct);

function toCategory(name: string): VendorCategory {
  const inCategory = products.filter((product) => product.category === name);
  return {
    id: `cat-${store.slug}-${slugifyProduct(name)}`,
    name,
    slug: slugifyProduct(name),
    description: "",
    imageSrc: inCategory[0]?.images[0]?.url,
    status: "active",
    productCount: inCategory.length,
    marketplaceCategory: "Beauty",
  };
}

export const scentAtelier = { store, products, categories: collections.map(toCategory) };

// ── Website ──────────────────────────────────────────────────

/** What Scent Atelier wrote for its website. The policies are the ones every
    store starts with (defaultStoreWebsite). */
export const scentAtelierWebsite: Omit<StoreWebsite, "policies"> = {
  storeSlug: store.slug,
  templateId: "fragrance",
  businessType: "general",
  tagline: "Premium fragrances on Dwadie.",
  announcement: "Browse, pick your fragrances and place your order instantly on WhatsApp.",
  hero: {
    heading: "Find your signature scent.",
    text: "Curated perfumes, body mists and fragrance collections for every mood, style and occasion.",
    image: {
      src: `${photos}/hero.webp`,
      alt: "Three perfume bottles on stone blocks in warm evening light",
    },
    action: { label: "Shop fragrances", to: { page: "shop" } },
  },
  highlights: [
    {
      icon: "whatsapp",
      title: "Order on WhatsApp",
      description: "Fast, simple and personal ordering.",
    },
    {
      icon: "delivery",
      title: "Delivery & pickup",
      description: "Choose what works for you.",
    },
    {
      icon: "support",
      title: "Fragrance guidance",
      description: "Ask us and find your perfect match.",
    },
  ],
  featuredCategorySlugs: collections.map(slugifyProduct),
  featuredProductSlugs: [
    "bloom-atelier",
    "riviera-blue",
    "golden-santal",
    "midnight-orchid",
    "vetiver-terrace",
    "white-musk",
  ],
  newArrivalSlugs: [
    "ocean-breeze",
    "emerald-wood",
    "spiced-amber",
    "velvet-vanilla",
    "citrus-muse",
  ],
  promotion: {
    heading: "Warm & woody",
    text: "Rich, refined fragrances with depth and character.",
    action: { label: "Shop the collection", to: { page: "shop", scent: "Woody" } },
    image: { src: `${photos}/nocturne-oud.webp`, alt: "A black perfume bottle on dark rock" },
  },
  secondPromotion: {
    heading: "Fresh & floral",
    text: "Bright, elegant scents that feel effortlessly feminine.",
    action: { label: "Shop the collection", to: { page: "shop", scent: "Floral" } },
    image: { src: `${photos}/rose-elixir.webp`, alt: "A pink perfume bottle among magnolias" },
  },
  story: {
    heading: "About Scent Atelier",
    image: { src: `${photos}/amber-no-08.webp`, alt: "An amber perfume bottle in warm light" },
    paragraphs: [
      "Scent Atelier is a small fragrance shop in Osu, Accra, with perfumes, oils, body mists and gift sets.",
      "Our shelves are arranged by scent. Follow a note you already love, or ask us to suggest something new.",
    ],
    values: [
      {
        title: "Help with choosing",
        text: "Tell us on WhatsApp what you like to wear and we will suggest a few.",
      },
    ],
  },
  contact: {
    address: "Osu, Accra",
    areaServed: "Accra and nearby areas. Ask on WhatsApp about other places.",
    openingHours: [{ days: "Monday to Saturday", hours: "10am to 6pm" }],
    responseTime: "Message us during opening hours for a recommendation.",
  },
  faqs: [
    {
      question: "Can you help me choose a scent?",
      answer:
        "Yes. Tell us on WhatsApp which perfumes or notes you like, and who it is for, and we will suggest a few.",
    },
    {
      question: "What is the difference between a perfume, an oil and a mist?",
      answer:
        "A perfume is the strongest spray. An oil is rolled onto the skin and stays close to it. A body mist is lighter, for topping up during the day.",
    },
    {
      question: "How do I place an order?",
      answer:
        "Add what you like to your bag and fill in the checkout. Your order opens in WhatsApp, and we reply to confirm it, the delivery and the payment.",
    },
  ],
};
