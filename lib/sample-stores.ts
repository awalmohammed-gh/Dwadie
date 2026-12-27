import { testWhatsAppNumber } from "@/lib/marketplace";
import { optionCombinations, slugifyProduct } from "@/lib/products";
import { scentAtelier } from "@/lib/scent-atelier";
import type {
  ProductDetail,
  StorefrontStore,
  VendorCategory,
  VendorProduct,
  VendorProductOptionGroup,
} from "@/lib/types";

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
  /** Optional further photos, shown after the main one. */
  moreImageSrcs?: string[];
  description: string;
  /** Optional choices, e.g. colour and size. Every combination is in stock
      at the price to pay. */
  optionGroups?: VendorProductOptionGroup[];
  /** How many are left, for a product without choices. Leave out when the
      store doesn't count (18.3). */
  stock?: number;
  /** What the vendor answered in the product form, e.g. "Material" (18.3). */
  details?: ProductDetail[];
};

/** A published, in stock product. */
function sampleProduct(storeSlug: string, input: SampleProductInput): VendorProduct {
  const mainImage = { id: `img-${storeSlug}-${input.slug}`, url: input.imageSrc, isPrimary: true };
  const moreImages = (input.moreImageSrcs ?? []).map((url, index) => ({
    id: `${mainImage.id}-${index + 2}`,
    url,
  }));
  const optionGroups = input.optionGroups ?? [];
  const priceToPay = input.discountPrice ?? input.price;

  return {
    id: `prod-${storeSlug}-${input.slug}`,
    name: input.name,
    slug: input.slug,
    description: input.description,
    category: input.category,
    details: input.details,
    stock: input.stock,
    price: input.price,
    discountPrice: input.discountPrice,
    status: "published",
    availability: "in_stock",
    soldIn: "everywhere",
    images: [mainImage, ...moreImages],
    optionGroups,
    variants: optionCombinations(optionGroups).map((name) => ({
      id: `var-${slugifyProduct(name)}`,
      name,
      price: priceToPay,
      available: true,
    })),
    updatedAt: "2026-12-18T09:00:00Z",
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
// The photos made for the Beauty design (17.35).
const beautyPhotos = "/images/templates/beauty";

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
      name: "Computers",
      slug: "computers",
      description: "Laptops for work, study and creativity",
      imageSrc: "/images/templates/tech/cat-computers.jpg",
    },
    {
      name: "Audio",
      slug: "audio",
      description: "Headphones and earbuds",
      imageSrc: "/images/templates/tech/cat-audio.jpg",
    },
    {
      name: "Smartwatches",
      slug: "smartwatches",
      description: "Keep track of your day and your health",
      imageSrc: "/images/templates/tech/cat-smartwatches.jpg",
    },
    {
      name: "Speakers",
      slug: "speakers",
      description: "Music for the room or on the go",
      imageSrc: "/images/templates/tech/cat-speakers.jpg",
    },
    {
      name: "Accessories",
      slug: "accessories",
      description: "Chargers, cables and more",
      imageSrc: "/images/templates/tech/cat-accessories.jpg",
    },
  ],
  [
    {
      slug: "wireless-earbuds",
      name: "Wireless Earbuds",
      category: "Audio",
      price: 540,
      discountPrice: 350,
      imageSrc: "/images/templates/tech/prod-earbuds.jpg",
      description:
        "Bluetooth 5.3 wireless connection. Up to 20 hours play with charging case. Touch music and call controls.",
      stock: 12,
      details: [
        { name: "Condition", value: "New" },
        { name: "Warranty", value: "6 months" },
        { name: "Battery", value: "Up to 20 hours with the case" },
        { name: "Works with", value: "Any phone or laptop with Bluetooth" },
        {
          name: "In the box",
          value: "Earbuds, charging case, USB-C cable and three sizes of ear tips",
        },
      ],
    },
    {
      slug: "bluetooth-speaker",
      name: "Bluetooth Speaker",
      category: "Speakers",
      price: 460,
      discountPrice: 320,
      imageSrc: "/images/templates/tech/prod-speaker.jpg",
      description:
        "Bluetooth 5.0 wireless audio. Clear 10W stereo sound. Up to 12 hours playback.",
      stock: 8,
      details: [
        { name: "Condition", value: "New" },
        { name: "Warranty", value: "6 months" },
        { name: "Battery", value: "Up to 12 hours" },
        { name: "Works with", value: "Any phone or laptop with Bluetooth" },
        { name: "In the box", value: "Speaker, USB-C cable and a quick start guide" },
      ],
    },
    {
      slug: "smartwatch",
      name: "Smartwatch",
      category: "Smartwatches",
      price: 520,
      discountPrice: 420,
      imageSrc: "/images/templates/tech/prod-smartwatch.jpg",
      description:
        "1.96-inch bright HD display. Heart rate and activity tracking. Up to 7 days battery life.",
      stock: 3,
      details: [
        { name: "Condition", value: "New" },
        { name: "Warranty", value: "6 months" },
        { name: "Screen size", value: "1.96 inches" },
        { name: "Battery", value: "Up to 7 days" },
        { name: "In the box", value: "Watch, strap and charging cable" },
      ],
    },
    {
      slug: "usbc-fast-charger",
      name: "20W USB-C Fast Charger",
      category: "Accessories",
      price: 112,
      discountPrice: 95,
      imageSrc: "/images/templates/tech/prod-charger.jpg",
      description:
        "20W fast charging output. USB-C Power Delivery. Compact UK three-pin plug.",
      stock: 24,
      details: [
        { name: "Condition", value: "New" },
        { name: "Warranty", value: "3 months" },
        { name: "Works with", value: "Phones and tablets that charge by USB-C" },
      ],
    },
    {
      slug: "smart-phone-pro",
      name: "Smartphone (128GB)",
      category: "Phones",
      price: 2150,
      discountPrice: 1850,
      imageSrc: "/images/templates/tech/prod-smartphone.jpg",
      description:
        "6.6-inch bright HD display. 128GB storage with Dual SIM. All-day 5000mAh battery.",
      stock: 7,
      details: [
        { name: "Condition", value: "New" },
        { name: "Warranty", value: "12 months" },
        { name: "Storage", value: "128 GB" },
        { name: "Screen size", value: "6.6 inches" },
        { name: "Battery", value: "5,000 mAh" },
        { name: "In the box", value: "Phone, USB-C cable and SIM tool" },
      ],
    },
    {
      slug: "over-ear-headphones",
      name: "Over-Ear Headphones",
      category: "Audio",
      price: 780,
      discountPrice: 640,
      imageSrc: "/images/templates/tech/prod-headphones.jpg",
      description:
        "Soft over-ear cushions. Bluetooth 5.3 wireless connection. Up to 40 hours playback.",
      stock: 5,
      details: [
        { name: "Condition", value: "New" },
        { name: "Warranty", value: "6 months" },
        { name: "Battery", value: "Up to 40 hours" },
        { name: "Works with", value: "Any phone or laptop with Bluetooth" },
        { name: "In the box", value: "Headphones, USB-C cable and a carry pouch" },
      ],
    },
    {
      slug: "everyday-work-laptop",
      name: "Laptop (14-inch)",
      category: "Computers",
      price: 4200,
      imageSrc: "/images/templates/tech/prod-laptop.jpg",
      description:
        "14-inch Full HD anti-glare screen. 8GB RAM and 256GB SSD storage. Lightweight aluminium body.",
      stock: 2,
      details: [
        { name: "Condition", value: "Refurbished" },
        { name: "Warranty", value: "6 months" },
        { name: "Storage", value: "256 GB SSD" },
        { name: "Memory (RAM)", value: "8 GB" },
        { name: "Screen size", value: "14 inches" },
        { name: "In the box", value: "Laptop and charger" },
      ],
    },
    {
      slug: "smart-phone-256gb",
      name: "Smartphone (256GB)",
      category: "Phones",
      price: 2350,
      imageSrc: "/images/templates/tech/prod-phone-pro.jpg",
      description:
        "Triple rear camera. 256GB storage with Dual SIM. Fast USB-C charging.",
      stock: 6,
      details: [
        { name: "Condition", value: "New" },
        { name: "Warranty", value: "12 months" },
        { name: "Storage", value: "256 GB" },
        { name: "In the box", value: "Phone, USB-C cable and SIM tool" },
      ],
    },
    {
      slug: "large-screen-laptop",
      name: "Laptop (15.6-inch)",
      category: "Computers",
      price: 5600,
      imageSrc: "/images/templates/tech/prod-laptop-large.jpg",
      description:
        "15.6-inch Full HD display. 16GB RAM and 512GB SSD storage. Full-size backlit keyboard.",
      stock: 4,
      details: [
        { name: "Condition", value: "New" },
        { name: "Warranty", value: "12 months" },
        { name: "Storage", value: "512 GB SSD" },
        { name: "Memory (RAM)", value: "16 GB" },
        { name: "Screen size", value: "15.6 inches" },
        { name: "In the box", value: "Laptop and charger" },
      ],
    },
    {
      slug: "charger-and-cable-set",
      name: "Charger and Cable Set",
      category: "Accessories",
      price: 180,
      imageSrc: "/images/templates/tech/prod-charger-cable.jpg",
      description:
        "20W USB-C charger. Braided 2-metre USB-C cable. Works with most phones and tablets.",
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
      "Natural skincare and haircare made with unrefined shea from northern " +
      "Ghana. Gentle daily essentials free from harsh synthetic fragrance.",
  },
  [
    {
      name: "Face Care",
      slug: "face-care",
      description: "Gentle daily face creams and cleansers.",
      imageSrc: `${beautyPhotos}/col-skincare.jpg`,
    },
    {
      name: "Body Care",
      slug: "body-care",
      description: "Rich shea butters and body moisturisers.",
      imageSrc: `${photos}/prod-shea-butter.jpg`,
    },
    {
      name: "Natural Oils",
      slug: "natural-oils",
      description: "Nourishing botanical and shea oils.",
      imageSrc: `${photos}/prod-shea-oil.jpg`,
    },
    {
      name: "Hair Care",
      slug: "hair-care",
      description: "Moisture-sealing oils and butters for natural curls.",
      imageSrc: `${photos}/biz-abenas-naturals.jpg`,
    },
    {
      name: "Beauty Sets",
      slug: "beauty-sets",
      description: "Products that go together, packed as one.",
      imageSrc: `${beautyPhotos}/prod-routine-set.jpg`,
    },
  ],
  [
    {
      slug: "shea-butter",
      name: "Shea Butter",
      category: "Body Care",
      price: 80,
      discountPrice: 65,
      imageSrc: `${photos}/prod-shea-butter.jpg`,
      moreImageSrcs: [`${beautyPhotos}/story-shea.jpg`],
      description: "Pure unrefined shea butter for dry skin and hair. 250g jar.",
      stock: 18,
      details: [
        { name: "Amount", value: "250 g" },
        { name: "Skin type", value: "Dry" },
        { name: "Ingredients", value: "Unrefined shea butter" },
        {
          name: "How to use",
          value: "Warm a little between your hands, then smooth it over clean skin or the ends of your hair.",
        },
      ],
    },
    {
      slug: "brightening-face-cream",
      name: "Brightening Face Cream",
      category: "Face Care",
      price: 135,
      discountPrice: 120,
      imageSrc: `${photos}/prod-face-cream.jpg`,
      description: "A light daily moisturising cream with shea. 50ml jar.",
      stock: 9,
      details: [
        { name: "Amount", value: "50 ml" },
        { name: "Skin type", value: "All skin types" },
        { name: "Ingredients", value: "Water, shea butter, coconut oil, glycerine" },
        {
          name: "How to use",
          value: "Smooth a small amount over a clean face, morning and night.",
        },
      ],
    },
    {
      slug: "shea-oil",
      name: "Shea Oil (250ml)",
      category: "Natural Oils",
      price: 67,
      discountPrice: 60,
      imageSrc: `${photos}/prod-shea-oil.jpg`,
      description: "Light pressed shea oil for skin, hair and massage. 250ml.",
      stock: 14,
      details: [
        { name: "Amount", value: "250 ml" },
        { name: "Skin type", value: "All skin types" },
        { name: "Ingredients", value: "Pressed shea oil" },
        {
          name: "How to use",
          value: "Work a few drops into damp skin or hair, or use it for massage.",
        },
      ],
    },
    {
      slug: "gentle-botanical-cleanser",
      name: "Gentle Botanical Cleanser (200ml)",
      category: "Face Care",
      price: 113,
      discountPrice: 95,
      imageSrc: `${beautyPhotos}/prod-cleanser.jpg`,
      moreImageSrcs: [`${beautyPhotos}/col-skincare.jpg`, `${beautyPhotos}/prod-routine-set.jpg`],
      description: "Mild daily foaming wash formulated for soft, refreshed skin. 200ml.",
      stock: 11,
      details: [
        { name: "Amount", value: "200 ml" },
        { name: "Skin type", value: "All skin types" },
        { name: "Ingredients", value: "Water, coconut based cleanser, aloe, glycerine" },
        { name: "How to use", value: "Lather with water, massage over a wet face, then rinse." },
      ],
    },
    {
      slug: "curl-nourish-butter",
      name: "Curl Nourish Hair Butter (200g)",
      category: "Hair Care",
      price: 100,
      discountPrice: 85,
      imageSrc: `${photos}/biz-abenas-naturals.jpg`,
      description: "Whipped shea and baobab oil blend for soft coils and braids. 200g.",
      stock: 4,
      details: [
        { name: "Amount", value: "200 g" },
        { name: "Hair type", value: "Coils, curls and braids" },
        { name: "Ingredients", value: "Shea butter, baobab oil" },
        { name: "How to use", value: "Work through damp hair from the ends up, then style." },
      ],
    },
    {
      slug: "whipped-body-butter",
      name: "Whipped Body Butter (200g)",
      category: "Body Care",
      price: 95,
      imageSrc: `${beautyPhotos}/prod-body-butter.jpg`,
      description: "Shea butter whipped light, so it spreads easily after a bath. 200g jar.",
      stock: 10,
      details: [
        { name: "Amount", value: "200 g" },
        { name: "Skin type", value: "Dry" },
        { name: "Ingredients", value: "Shea butter, coconut oil" },
        {
          name: "How to use",
          value: "Smooth over the body after a bath, while the skin is still damp.",
        },
      ],
    },
    {
      slug: "baobab-face-oil",
      name: "Baobab Face Oil (30ml)",
      category: "Natural Oils",
      price: 85,
      imageSrc: `${beautyPhotos}/prod-face-oil.jpg`,
      description: "A light face oil with a dropper, for a few drops at a time. 30ml.",
    },
    {
      slug: "liquid-black-soap",
      name: "Liquid Black Soap (300ml)",
      category: "Body Care",
      price: 70,
      imageSrc: `${beautyPhotos}/prod-black-soap.jpg`,
      description: "Ghanaian black soap in a pump bottle, for the shower or the sink. 300ml.",
    },
    {
      slug: "shea-hair-conditioner",
      name: "Shea Hair Conditioner (250ml)",
      category: "Hair Care",
      price: 90,
      imageSrc: `${beautyPhotos}/prod-conditioner.jpg`,
      description: "A creamy conditioner with shea, for combing through curls and coils. 250ml.",
    },
    {
      slug: "shea-body-lotion",
      name: "Shea Body Lotion (250ml)",
      category: "Body Care",
      price: 80,
      imageSrc: `${beautyPhotos}/prod-body-lotion.jpg`,
      moreImageSrcs: [`${beautyPhotos}/story-shea.jpg`],
      description: "An everyday lotion with shea, lighter than our butters. 250ml pump bottle.",
    },
    {
      slug: "overnight-face-cream",
      name: "Overnight Face Cream (50ml)",
      category: "Face Care",
      price: 130,
      imageSrc: `${beautyPhotos}/prod-night-cream.jpg`,
      description: "A richer shea cream to put on before bed. 50ml jar.",
    },
    {
      slug: "everyday-routine-set",
      name: "Everyday Routine Set",
      category: "Beauty Sets",
      price: 260,
      imageSrc: `${beautyPhotos}/prod-routine-set.jpg`,
      moreImageSrcs: [`${beautyPhotos}/prod-cleanser.jpg`, `${beautyPhotos}/prod-night-cream.jpg`],
      description: "Our cleanser, body oil and face cream together, with a cotton towel.",
    },
    {
      slug: "oil-and-cream-duo",
      name: "Body Oil and Cream Duo",
      category: "Beauty Sets",
      price: 175,
      imageSrc: `${beautyPhotos}/prod-oil-cream-duo.jpg`,
      description: "Body oil and face cream, packed together with a cotton towel.",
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
      name: "Bags & Cloth",
      slug: "bags-cloth",
      description: "Kente handbags, and cloth by the yard.",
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
      stock: 3,
      details: [
        { name: "Material", value: "Elephant grass and leather" },
        { name: "Measurements", value: "40 x 30 cm" },
        { name: "Handmade", value: "Yes" },
        { name: "Care", value: "Wipe with a damp cloth and dry in the shade" },
      ],
    },
    {
      slug: "wooden-utensil-set",
      name: "Wooden Utensil Set",
      category: "Home Goods",
      price: 95,
      imageSrc: `${photos}/prod-wooden-utensils.jpg`,
      description: "Five carved wooden spoons and ladles for everyday cooking.",
      stock: 9,
      details: [
        { name: "Material", value: "Carved wood" },
        { name: "Handmade", value: "Yes" },
        { name: "Care", value: "Wash by hand and dry straight away" },
      ],
    },
    {
      slug: "woven-fan",
      name: "Woven Fan",
      category: "Baskets & Fans",
      price: 45,
      imageSrc: `${photos}/prod-woven-fan.jpg`,
      description: "A colourful hand fan with a leather edge.",
      stock: 15,
      details: [
        { name: "Material", value: "Straw with a leather edge" },
        { name: "Handmade", value: "Yes" },
        { name: "Care", value: "Keep dry" },
      ],
    },
    {
      slug: "kente-handbag",
      name: "Kente Handbag",
      category: "Bags & Cloth",
      price: 275,
      imageSrc: `${photos}/prod-kente-handbag.jpg`,
      description: "A structured handbag with a woven Kente front and leather straps.",
      stock: 2,
      details: [
        { name: "Material", value: "Woven Kente and leather" },
        { name: "Measurements", value: "30 x 22 x 10 cm" },
        { name: "Handmade", value: "Yes" },
        { name: "Care", value: "Wipe the leather with a dry cloth" },
      ],
    },
    {
      slug: "woven-stool",
      name: "Woven Stool",
      category: "Home Goods",
      price: 240,
      imageSrc: `${photos}/prod-woven-stool.jpg`,
      description: "A low wooden stool with a woven seat, for inside or out.",
      stock: 4,
      details: [
        { name: "Material", value: "Wood with a woven seat" },
        { name: "Measurements", value: "35 x 35 x 30 cm" },
        { name: "Handmade", value: "Yes" },
        { name: "Care", value: "Bring inside when it rains" },
      ],
    },
    {
      slug: "earthenware-pot",
      name: "Earthenware Pot",
      category: "Home Goods",
      price: 110,
      imageSrc: `${photos}/prod-earthenware-pot.jpg`,
      description: "A hand shaped clay pot for plants or cool water.",
      stock: 6,
      details: [
        { name: "Material", value: "Fired clay" },
        { name: "Measurements", value: "28 cm high" },
        { name: "Handmade", value: "Yes" },
        { name: "Care", value: "Rinse with water, without soap" },
      ],
    },
    {
      slug: "kente-cushion",
      name: "Kente Cushion",
      category: "Home Goods",
      price: 110,
      discountPrice: 85,
      imageSrc: `${photos}/prod-kente-cushion.jpg`,
      description: "A square cushion cover in woven Kente cloth, with a zip.",
      stock: 8,
      details: [
        { name: "Material", value: "Woven Kente cloth" },
        { name: "Measurements", value: "45 x 45 cm" },
        { name: "Handmade", value: "Yes" },
        { name: "Care", value: "Hand wash in cold water" },
      ],
    },
    {
      slug: "nesting-basket-pair",
      name: "Nesting Basket Pair",
      category: "Baskets & Fans",
      price: 320,
      imageSrc: `${photos}/interest-crafts.jpg`,
      description: "Two round baskets with leather handles, the smaller one fits inside.",
    },
    {
      slug: "woven-planter",
      name: "Woven Planter",
      category: "Baskets & Fans",
      price: 130,
      imageSrc: `${photos}/interest-home.jpg`,
      description: "A straw planter for a house plant up to 25 cm wide. Plant not included.",
    },
    {
      slug: "kente-cloth",
      name: "Kente Cloth",
      category: "Bags & Cloth",
      price: 450,
      imageSrc: `${photos}/interest-fashion.jpg`,
      description: "Six yards of hand woven Kente, folded and ready to sew.",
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
      "Contemporary streetwear with a Ghanaian touch: smocks, shirts, " +
      "sneakers, bags and leather sandals for everyday wear in the city.",
  },
  [
    {
      name: "Shirts",
      slug: "shirts",
      description: "Smocks and tailored streetwear shirts.",
    },
    {
      name: "Sneakers",
      slug: "sneakers",
      description: "Clean leather and canvas everyday sneakers.",
      imageSrc: "/images/templates/boutique/col-sneakers.jpg",
    },
    {
      name: "Bags",
      slug: "bags",
      description: "Structured leather and woven bags.",
      imageSrc: "/images/templates/boutique/col-bags.jpg",
    },
    {
      name: "Footwear",
      slug: "footwear",
      description: "Handcrafted sandals made in Ghana.",
    },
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
      slug: "classic-low-sneakers",
      name: "Classic Leather Sneakers",
      category: "Sneakers",
      price: 400,
      discountPrice: 320,
      imageSrc: "/images/templates/boutique/col-sneakers.jpg",
      // Close-ups cut from the main photo.
      moreImageSrcs: [
        `${photos}/sneakers-side.webp`,
        `${photos}/sneakers-heel.webp`,
        `${photos}/sneakers-laces.webp`,
      ],
      description:
        "Clean white leather low-top sneakers with burgundy heel detail.\n\n" +
        "A versatile pair of low-top sneakers crafted from smooth, durable leather. " +
        "The clean white finish with burgundy heel detail adds a refined, modern touch, " +
        "perfect for everyday wear, from casual outings to smart-casual looks.",
      optionGroups: [
        { id: "opt-colour", name: "Colour", values: ["White/Burgundy", "Black/White", "White"] },
        { id: "opt-size", name: "EU Shoe Size", values: ["39", "40", "41", "42", "43", "44", "45"] },
      ],
    },
    {
      slug: "structured-city-bag",
      name: "Structured Leather Bag",
      category: "Bags",
      price: 290,
      imageSrc: "/images/templates/boutique/col-bags.jpg",
      description: "Deep burgundy top-handle bag with gold hardware.",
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
    description:
      "Fresh produce, kitchen staples, grains and crunchy Ghanaian snacks " +
      "packed daily in Accra for home delivery or store pickup.",
  },
  [
    {
      name: "Fruits",
      slug: "fruits",
      description: "Fresh tropical and everyday fruits.",
      imageSrc: "/images/templates/fresh/cat-fruits.jpg",
    },
    {
      name: "Vegetables",
      slug: "vegetables",
      description: "Crisp tomatoes, greens, peppers and carrots.",
      imageSrc: "/images/templates/fresh/cat-vegetables.jpg",
    },
    {
      name: "Staples",
      slug: "staples",
      description: "Everyday grains, gari and kitchen staples.",
      imageSrc: `${photos}/prod-gari.jpg`,
    },
    {
      name: "Snacks",
      slug: "snacks",
      description: "Crunchy plantain chips and local snacks.",
      imageSrc: `${photos}/prod-plantain-chips.jpg`,
    },
    {
      name: "Pantry",
      slug: "pantry",
      description: "Cocoa, cooking essentials and dry provisions.",
      imageSrc: `${photos}/prod-cocoa-powder.jpg`,
    },
    {
      name: "Drinks",
      slug: "drinks",
      description: "Chilled natural juices and local drinks.",
      imageSrc: `${photos}/prod-sobolo.jpg`,
    },
  ],
  [
    {
      slug: "fresh-tomatoes-1kg",
      name: "Fresh Vine Tomatoes (1kg)",
      category: "Vegetables",
      price: 24,
      imageSrc: "/images/templates/fresh/cat-vegetables.jpg",
      description: "Firm ripe farm tomatoes for stews and salads. 1kg basket.",
      stock: 20,
      details: [
        { name: "Weight or amount", value: "1 kg" },
        { name: "How to store it", value: "In a cool place, out of the sun" },
      ],
    },
    {
      slug: "gari-5kg",
      name: "Gari (5kg)",
      category: "Staples",
      price: 75,
      imageSrc: `${photos}/prod-gari.jpg`,
      description: "Fine white gari, dry and clean, in a 5kg bag.",
      stock: 12,
      details: [
        { name: "Weight or amount", value: "5 kg" },
        { name: "How to store it", value: "In a dry place, tightly closed" },
        { name: "Ingredients", value: "Cassava" },
      ],
    },
    {
      slug: "tropical-fruit-box",
      name: "Fresh Fruit Pack (2kg)",
      category: "Fruits",
      price: 45,
      imageSrc: "/images/templates/fresh/cat-fruits.jpg",
      description: "Seasonal sweet bananas, oranges and pineapple. 2kg pack.",
      stock: 5,
      details: [
        { name: "Weight or amount", value: "2 kg" },
        { name: "How to store it", value: "In a cool place, or the fridge once ripe" },
      ],
    },
    {
      slug: "plantain-chips",
      name: "Plantain Chips (250g)",
      category: "Snacks",
      price: 35,
      imageSrc: `${photos}/prod-plantain-chips.jpg`,
      description: "Thin, crunchy plantain chips, lightly salted. 250g pack.",
      stock: 30,
      details: [
        { name: "Weight or amount", value: "250 g" },
        { name: "How to store it", value: "In a dry place, closed after opening" },
        { name: "Ingredients", value: "Plantain, vegetable oil, salt" },
      ],
    },
    {
      slug: "natural-cocoa-tin",
      name: "Natural Cocoa Powder (500g)",
      category: "Pantry",
      price: 85,
      imageSrc: `${photos}/prod-cocoa-powder.jpg`,
      description: "Pure Ghanaian cocoa powder for breakfast drinks and baking. 500g.",
      stock: 16,
      details: [
        { name: "Weight or amount", value: "500 g" },
        { name: "How to store it", value: "In a cool, dry place" },
        { name: "Ingredients", value: "Cocoa powder" },
      ],
    },
    {
      slug: "chilled-sobolo-1l",
      name: "Chilled Ginger Sobolo (1L)",
      category: "Drinks",
      price: 25,
      imageSrc: `${photos}/prod-sobolo.jpg`,
      description: "Refreshing hibiscus drink brewed with ginger. 1L bottle.",
      stock: 8,
      details: [
        { name: "Weight or amount", value: "1 litre" },
        { name: "How to store it", value: "In the fridge" },
        { name: "Ingredients", value: "Water, hibiscus flowers, ginger, sugar" },
      ],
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
  scentAtelier,
];
