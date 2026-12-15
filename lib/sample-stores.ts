import { testWhatsAppNumber } from "@/lib/marketplace";
import type { StorefrontStore, VendorCategory, VendorProduct } from "@/lib/types";

// SAMPLE DATA: the other marketplace businesses as stores (Phase 16,
// 16.35, decision VS10).
//
// Until now these businesses existed only as marketplace cards and hand
// typed product rows. Here each one gets what Ama's Fashion already has:
// a store, its dashboard categories and its products. The marketplace and
// each store's website then read the same products (VS11).
//
// The names, towns, prices and photos are the ones the marketplace showed
// before. The descriptions are invented. Each store's orders go to the
// test WhatsApp number until real shop data exists (FX3). No logos and no
// social links: only real accounts belong there (3.30).

/** One sample store with its dashboard data. */
type SampleStoreData = {
  store: StorefrontStore;
  categories: VendorCategory[];
  products: VendorProduct[];
};

// ── Building blocks ──────────────────────────────────────────

/** What a sample product needs; the rest is filled in the same way for
    every one. */
type SampleProductInput = {
  slug: string;
  name: string;
  /** The store category's name, e.g. "Audio". */
  category: string;
  /** In cedis. */
  price: number;
  /** Optional genuine discounted price in cedis (must be below `price`). */
  discountPrice?: number;
  imageSrc: string;
  description: string;
};

/** A published, in stock product with one photo and no options. */
function sampleProduct(storeSlug: string, input: SampleProductInput): VendorProduct {
  return {
    id: `prod-${storeSlug}-${input.slug}`,
    name: input.name,
    slug: input.slug,
    description: input.description,
    category: input.category,
    price: input.price,
    discountPrice: input.discountPrice,
    status: "published",
    availability: "in_stock",
    images: [{ id: `img-${storeSlug}-${input.slug}`, url: input.imageSrc, isPrimary: true }],
    optionGroups: [],
    variants: [],
    updatedAt: "1 week ago",
  };
}

/** What a sample category needs. */
type SampleCategoryInput = {
  name: string;
  slug: string;
  description: string;
  /** Optional dedicated category cover photograph. */
  imageSrc?: string;
  /** Set when its products belong in another marketplace category than
      the store's own, e.g. a weaver's stools under "Home & Living". */
  marketplaceCategory?: string;
};

/** An active category, its product count worked out from the products. */
function sampleCategory(
  storeSlug: string,
  products: VendorProduct[],
  input: SampleCategoryInput,
): VendorCategory {
  return {
    id: `cat-${storeSlug}-${input.slug}`,
    name: input.name,
    slug: input.slug,
    description: input.description,
    imageSrc: input.imageSrc,
    status: "active",
    productCount: products.filter((product) => product.category === input.name).length,
    marketplaceCategory: input.marketplaceCategory,
  };
}

/** A store's data from its store details, categories and products. */
function sampleStoreData(
  store: StorefrontStore,
  categoryInputs: SampleCategoryInput[],
  productInputs: SampleProductInput[],
): SampleStoreData {
  const products = productInputs.map((input) => sampleProduct(store.slug, input));
  const categories = categoryInputs.map((input) =>
    sampleCategory(store.slug, products, input),
  );
  return { store, categories, products };
}

/** The details every sample store shares. */
const sampleStoreDefaults = {
  verified: false,
  whatsAppNumber: testWhatsAppNumber,
  socialLinks: [],
};

// The marketplace's product photos.
const photos = "/images/marketplace";

// ── The stores ───────────────────────────────────────────────

const amasKitchen = sampleStoreData(
  {
    ...sampleStoreDefaults,
    slug: "amaskitchen",
    name: "Ama's Kitchen",
    coverSrc: `${photos}/biz-amas-kitchen.jpg`,
    category: "Food & Drinks",
    location: "Kumasi, Ghana",
    description:
      "Home cooked Ghanaian food for parties, offices and family days. " +
      "Order jollof, sobolo and more on WhatsApp for pickup or delivery in Kumasi.",
  },
  [
    { name: "Party Packs", slug: "party-packs", description: "Food for groups and celebrations." },
    { name: "Drinks", slug: "drinks", description: "Fresh local drinks, made each morning." },
  ],
  [
    {
      slug: "jollof-party-pack",
      name: "Jollof Party Pack",
      category: "Party Packs",
      price: 180,
      imageSrc: `${photos}/prod-jollof-pack.jpg`,
      description:
        "Smoky party jollof with grilled chicken and fried plantain. Serves " +
        "five to six people. Please order a day ahead.",
    },
    {
      slug: "sobolo-drink",
      name: "Sobolo Drink (1L)",
      category: "Drinks",
      price: 25,
      imageSrc: `${photos}/prod-sobolo.jpg`,
      description:
        "Chilled hibiscus drink with ginger and a little pineapple. One litre bottle.",
    },
  ],
);

const kojosGadgets = sampleStoreData(
  {
    ...sampleStoreDefaults,
    slug: "kojosgadgets",
    name: "Kojo's Gadgets",
    coverSrc: `${photos}/biz-kojos-gadgets.jpg`,
    category: "Electronics",
    location: "Accra, Ghana",
    description:
      "Phones, laptops, audio gear and charging accessories in Accra, " +
      "tested before they leave the shop. Chat with us on WhatsApp to check " +
      "compatibility or arrange delivery.",
  },
  [
    {
      name: "Phones",
      slug: "phones",
      description: "Latest smartphones for work and play",
      imageSrc: "/images/templates/tech/cat-phones.jpg",
    },
    {
      name: "Accessories",
      slug: "accessories",
      description: "Cables, chargers, cases and more",
      imageSrc: "/images/templates/tech/cat-accessories.jpg",
    },
    {
      name: "Computers",
      slug: "computers",
      description: "Laptops for work, study and creativity",
      imageSrc: "/images/templates/tech/cat-computers.jpg",
    },
    {
      name: "Audio",
      slug: "audio",
      description: "Headphones, earbuds and speakers",
      imageSrc: "/images/templates/tech/cat-audio.jpg",
    },
  ],
  [
    {
      slug: "wireless-earbuds",
      name: "Wireless Earbuds",
      category: "Audio",
      price: 350,
      imageSrc: `${photos}/prod-wireless-earbuds.jpg`,
      description:
        "Bluetooth 5.3 wireless connection. Up to 20 hours play with charging case. Touch music and call controls.",
    },
    {
      slug: "bluetooth-speaker",
      name: "Bluetooth Speaker",
      category: "Audio",
      price: 320,
      imageSrc: `${photos}/prod-bluetooth-speaker.jpg`,
      description:
        "Bluetooth 5.0 wireless audio. Clear 10W stereo sound. Up to 12 hours playback.",
    },
    {
      slug: "smartwatch",
      name: "Smartwatch",
      category: "Accessories",
      price: 480,
      discountPrice: 420,
      imageSrc: "/images/templates/tech/prod-smartwatch.jpg",
      description:
        "1.96-inch bright HD display. Heart rate and activity tracking. Up to 7 days battery life.",
    },
    {
      slug: "usbc-fast-charger",
      name: "20W USB-C Fast Charger",
      category: "Accessories",
      price: 95,
      imageSrc: "/images/templates/tech/prod-charger.jpg",
      description:
        "20W fast charging output. USB-C Power Delivery. Compact UK three-pin plug.",
    },
    {
      slug: "smart-phone-pro",
      name: "Dual-SIM Smartphone (128GB)",
      category: "Phones",
      price: 1850,
      imageSrc: "/images/templates/tech/prod-smartphone.jpg",
      description:
        "6.6-inch bright HD display. 128GB storage with Dual SIM. All-day 5000mAh battery.",
    },
    {
      slug: "everyday-work-laptop",
      name: "14-Inch Everyday Laptop",
      category: "Computers",
      price: 4200,
      imageSrc: "/images/templates/tech/prod-laptop.jpg",
      description:
        "14-inch Full HD anti-glare screen. 8GB RAM and 256GB SSD storage. Lightweight aluminium body.",
    },
  ],
);

const abenasNaturals = sampleStoreData(
  {
    ...sampleStoreDefaults,
    slug: "abenasnaturals",
    name: "Abena's Naturals",
    coverSrc: `${photos}/biz-abenas-naturals.jpg`,
    category: "Beauty",
    location: "Accra, Ghana",
    description:
      "Natural skincare made with shea from northern Ghana. Gentle on skin, " +
      "free from strong perfume.",
  },
  [
    { name: "Body Care", slug: "body-care", description: "Shea butters and oils for skin and hair." },
    { name: "Face Care", slug: "face-care", description: "Creams for everyday face care." },
  ],
  [
    {
      slug: "shea-butter",
      name: "Shea Butter",
      category: "Body Care",
      price: 65,
      imageSrc: `${photos}/prod-shea-butter.jpg`,
      description: "Pure unrefined shea butter for dry skin and hair. 250g jar.",
    },
    {
      slug: "brightening-face-cream",
      name: "Brightening Face Cream",
      category: "Face Care",
      price: 120,
      imageSrc: `${photos}/prod-face-cream.jpg`,
      description: "A light daily cream with shea and vitamin C. 50ml.",
    },
    {
      slug: "shea-oil",
      name: "Shea Oil (250ml)",
      category: "Body Care",
      price: 60,
      imageSrc: `${photos}/prod-shea-oil.jpg`,
      description: "Light shea oil for skin, hair and massage.",
    },
  ],
);

const bolgaWeavers = sampleStoreData(
  {
    ...sampleStoreDefaults,
    slug: "bolgaweavers",
    name: "Bolga Weavers",
    coverSrc: `${photos}/biz-bolga-weavers.jpg`,
    category: "Arts & Crafts",
    location: "Bolgatanga, Ghana",
    description:
      "Baskets, fans and homeware woven by hand in Bolgatanga by a group " +
      "of local weavers.",
  },
  [
    {
      name: "Baskets & Fans",
      slug: "baskets-fans",
      description: "Hand woven straw baskets and fans.",
    },
    {
      name: "Home Goods",
      slug: "home-goods",
      description: "Stools, pots and cushions for the home.",
      marketplaceCategory: "Home & Living",
    },
    {
      name: "Bags",
      slug: "bags",
      description: "Handbags with woven and Kente details.",
      marketplaceCategory: "Fashion",
    },
  ],
  [
    {
      slug: "woven-basket",
      name: "Woven Basket",
      category: "Baskets & Fans",
      price: 185,
      imageSrc: `${photos}/prod-woven-basket.jpg`,
      description: "A strong market basket with leather handles, woven from elephant grass.",
    },
    {
      slug: "wooden-utensil-set",
      name: "Wooden Utensil Set",
      category: "Home Goods",
      price: 95,
      imageSrc: `${photos}/prod-wooden-utensils.jpg`,
      description: "Five carved wooden spoons and ladles for everyday cooking.",
    },
    {
      slug: "woven-fan",
      name: "Woven Fan",
      category: "Baskets & Fans",
      price: 45,
      imageSrc: `${photos}/prod-woven-fan.jpg`,
      description: "A colourful hand fan with a leather edge.",
    },
    {
      slug: "kente-handbag",
      name: "Kente Handbag",
      category: "Bags",
      price: 275,
      imageSrc: `${photos}/prod-kente-handbag.jpg`,
      description: "A structured handbag with a woven Kente front and leather straps.",
    },
    {
      slug: "woven-stool",
      name: "Woven Stool",
      category: "Home Goods",
      price: 240,
      imageSrc: `${photos}/prod-woven-stool.jpg`,
      description: "A low wooden stool with a woven seat, for inside or out.",
    },
    {
      slug: "earthenware-pot",
      name: "Earthenware Pot",
      category: "Home Goods",
      price: 110,
      imageSrc: `${photos}/prod-earthenware-pot.jpg`,
      description: "A hand shaped clay pot for plants or cool water.",
    },
    {
      slug: "kente-cushion",
      name: "Kente Cushion",
      category: "Home Goods",
      price: 85,
      imageSrc: `${photos}/prod-kente-cushion.jpg`,
      description: "A square cushion cover in woven Kente cloth, with a zip.",
    },
  ],
);

const hoodHub = sampleStoreData(
  {
    ...sampleStoreDefaults,
    slug: "hoodhub",
    name: "Hood Hub",
    category: "Fashion",
    location: "Accra, Ghana",
    description:
      "Streetwear with a Ghanaian touch: smocks, shirts and sandals for " +
      "everyday wear in the city.",
  },
  [
    { name: "Shirts", slug: "shirts", description: "Smocks and shirts." },
    { name: "Footwear", slug: "footwear", description: "Sandals made in Ghana." },
  ],
  [
    {
      slug: "smock-shirt",
      name: "Smock Shirt",
      category: "Shirts",
      price: 220,
      imageSrc: `${photos}/prod-smock-shirt.jpg`,
      description: "A hand woven northern smock, cut short to wear as a shirt.",
    },
    {
      slug: "leather-sandals",
      name: "Leather Sandals",
      category: "Footwear",
      price: 195,
      imageSrc: `${photos}/prod-leather-sandals.jpg`,
      description: "Brown leather sandals with a cushioned sole, made in Kumasi.",
    },
  ],
);

const kofisSnacks = sampleStoreData(
  {
    ...sampleStoreDefaults,
    slug: "kofissnacks",
    name: "Kofi's Snacks",
    coverSrc: `${photos}/biz-kofis-snacks.jpg`,
    category: "Groceries",
    location: "Accra, Ghana",
    description: "Ghanaian snacks and kitchen staples, packed fresh in Accra.",
  },
  [
    { name: "Staples", slug: "staples", description: "Everyday kitchen staples." },
    { name: "Snacks", slug: "snacks", description: "Crunchy local snacks." },
  ],
  [
    {
      slug: "gari-5kg",
      name: "Gari (5kg)",
      category: "Staples",
      price: 75,
      imageSrc: `${photos}/prod-gari.jpg`,
      description: "Fine white gari, dry and clean, in a 5kg bag.",
    },
    {
      slug: "plantain-chips",
      name: "Plantain Chips (250g)",
      category: "Snacks",
      price: 35,
      imageSrc: `${photos}/prod-plantain-chips.jpg`,
      description: "Thin, crunchy plantain chips, lightly salted.",
    },
  ],
);

const naaKsBeads = sampleStoreData(
  {
    ...sampleStoreDefaults,
    slug: "naaksbeads",
    name: "Naa K's Beads",
    coverSrc: `${photos}/biz-naa-ks-beads.jpg`,
    category: "Arts & Crafts",
    location: "Kumasi, Ghana",
    description: "Handmade bead jewellery using recycled glass beads from Ghana.",
  },
  [{ name: "Necklaces", slug: "necklaces", description: "Bead necklaces, strung by hand." }],
  [
    {
      slug: "beaded-necklace",
      name: "Beaded Necklace",
      category: "Necklaces",
      price: 130,
      imageSrc: `${photos}/prod-beaded-necklace.jpg`,
      description: "A long necklace of recycled glass beads in warm colours.",
    },
  ],
);

const goldCoastChocolate = sampleStoreData(
  {
    ...sampleStoreDefaults,
    slug: "goldcoastchocolate",
    name: "Gold Coast Chocolate",
    coverSrc: `${photos}/biz-gold-coast-chocolate.jpg`,
    category: "Groceries",
    location: "Eastern Region, Ghana",
    description: "Ghanaian cocoa and chocolate from farms in the Eastern Region.",
  },
  [{ name: "Cocoa", slug: "cocoa", description: "Cocoa powder and drinks." }],
  [
    {
      slug: "cocoa-powder",
      name: "Cocoa Powder (500g)",
      category: "Cocoa",
      price: 90,
      imageSrc: `${photos}/prod-cocoa-powder.jpg`,
      description: "Rich natural cocoa powder for drinks and baking.",
    },
  ],
);

/** Every sample store besides Ama's Fashion, in the marketplace's order. */
export const otherSampleStores: SampleStoreData[] = [
  amasKitchen,
  kojosGadgets,
  bolgaWeavers,
  abenasNaturals,
  goldCoastChocolate,
  naaKsBeads,
  kofisSnacks,
  hoodHub,
];
