import { startSellingPageHref } from "@/lib/marketplace";
import { scentAtelierWebsite } from "@/lib/scent-atelier";
import { sampleStoreSlug } from "@/lib/sample-store";
import {
  businessTypeForCategory,
  businessTypeLabels,
} from "@/lib/store-business-types";
import { recommendedTemplateForCategory } from "@/lib/store-templates";
import {
  productPhotos,
  storefrontCategoryDetails,
  storefrontHref,
  storefrontProductHref,
  storefrontProducts,
} from "@/lib/storefront";
import type {
  StorefrontStore,
  StoreMenuLink,
  StorePolicyKey,
  StoreWebsite,
  StoreWebsiteDestination,
  StoreWebsiteImage,
} from "@/lib/types";

// The content of each vendor's own website (Phase 16, 16.1).
//
// A store website shows two kinds of information:
// 1. What the vendor already manages in the dashboard: the store's name,
//    products and categories. That still comes from lib/storefront.ts, so
//    the website and the dashboard can never disagree.
// 2. What only a website needs: a tagline, the homepage sections, the
//    store's story, contact details, questions and answers, and policies.
//    That is kept here.
//
// SAMPLE DATA: every word below is invented to show how a real store's
// website would read. Vendors write their own in the dashboard (17.10),
// kept in their browser until there is a backend. Nothing here is fetched.

// ── Ama's Fashion ────────────────────────────────────────────

/** SAMPLE DATA: the website of Ama's Fashion, the store the dashboard
    manages. Photos reuse the store's existing pictures. The email is an
    example.com address and the address is only a neighbourhood, so no
    real person's details appear. The WhatsApp number is not here: it
    stays in the store's data and is never printed on a page. */
export const amasFashionWebsite: StoreWebsite = {
  storeSlug: sampleStoreSlug,
  templateId: "boutique",
  businessType: "fashion",
  tagline: "Contemporary Ghanaian fashion for everyday style",
  announcement: "Contemporary Ghanaian fashion | Clothing • Footwear • Accessories",

  hero: {
    eyebrow: "New season",
    heading: "Find your everyday style.",
    text:
      "Contemporary pieces, everyday essentials and beautiful " +
      "Ghanaian-inspired looks for women and men.",
    image: {
      src: "/images/templates/boutique/everyday-campaign.webp",
      alt: "Two Ghanaian fashion models wearing contemporary Ankara print and minimalist streetwear",
    },
    overlayOpacity: 0.76,
    action: { label: "Shop collection", to: { page: "shop" } },
  },

  promotion: {
    eyebrow: "Casual edit",
    heading: "Everyday essentials",
    text: "Relaxed, versatile pieces for work, campus and weekends.",
    action: {
      label: "Shop essentials",
      to: { page: "collection", categorySlug: "streetwear" },
    },
    image: {
      src: "/images/marketplace/fashion-edit.webp",
      alt: "Woman in sunglasses, a cream tee and blue jeans, sitting on a chair",
    },
  },

  secondPromotion: {
    eyebrow: "Local dressing",
    heading: "The traditional edit",
    text: "Modern takes on Ankara and Kente for special occasions and everyday wear.",
    action: {
      label: "Shop local styles",
      to: { page: "collection", categorySlug: "dresses" },
    },
    image: {
      src: "/images/templates/boutique/hero-banner.jpg",
      alt: "Woman in a burgundy wax print dress beside a man in a black tee",
    },
  },

  highlights: [
    { icon: "whatsapp", title: "Order via WhatsApp" },
    { icon: "delivery", title: "Delivery & pickup" },
    { icon: "sizing", title: "Ask about sizing" },
  ],

  // Each category must be active and have products, and each product must
  // be published (see the StoreWebsite type). A check run for 16.1
  // confirmed this for the sample data.
  featuredCategorySlugs: [
    "women",
    "mens-wear",
    "dresses",
    "streetwear",
    "footwear",
    "bags-accessories",
  ],
  newArrivalSlugs: [
    "baggy-denim-jeans",
    "oversized-tee",
    "satin-cowl-dress",
    "ankara-wrap-dress",
    "retro-sneakers",
    "leather-tote",
  ],
  featuredProductSlugs: [
    "ankara-dress",
    "kente-top",
    "kente-tunic",
    "wide-leg-trousers",
    "adinkra-earrings",
  ],

  story: {
    heading: "Our story",
    paragraphs: [
      "Ama's Fashion started as a single sewing machine in a spare room " +
        "in Osu. Friends kept asking where Ama's dresses came from, and " +
        "the first orders followed soon after.",
      "Today a small team of tailors cuts and sews every piece in our " +
        "Accra workshop. We choose each fabric by hand, from bold wax " +
        "prints to Kente woven in the Volta and Ashanti regions.",
      "We sell through WhatsApp because we like to talk to every " +
        "customer. Ask us about sizes, fabrics or a custom fit, and we " +
        "will help you find the right piece.",
    ],
    image: {
      src: "/images/templates/boutique/story-atelier.jpg",
      alt: "Ama smiling at her sewing table in her Accra fashion workshop with print garments behind her",
    },
    foundedYear: 2019,
    values: [
      {
        title: "Made locally",
        text: "Our tailors and weavers are all based in Ghana.",
      },
      {
        title: "Made to last",
        text: "Strong seams and good fabric, so each piece is worn for years.",
      },
      {
        title: "Made for you",
        text: "Tell us your size and we can adjust most pieces to fit.",
      },
    ],
  },

  contact: {
    email: "amasfashion@example.com",
    address: "Osu, Accra",
    areaServed: "All of Greater Accra, and other regions on request",
    openingHours: [
      { days: "Monday to Friday", hours: "9am to 6pm" },
      { days: "Saturday", hours: "10am to 4pm" },
      { days: "Sunday", hours: "Closed" },
    ],
    responseTime: "We usually reply on WhatsApp within an hour during opening hours.",
  },

  faqs: [
    {
      question: "How do I place an order?",
      answer:
        "Add the pieces you like to your cart, go to the checkout, and send " +
        "the order on WhatsApp. It opens as a message to us, and we reply to " +
        "confirm the price, delivery and payment.",
    },
    {
      question: "How long does delivery take?",
      answer:
        "Most orders in Accra arrive within two working days. Orders to " +
        "other regions take three to five working days.",
    },
    {
      question: "How do I pay?",
      answer:
        "We agree payment with you on WhatsApp. You can pay by Mobile " +
        "Money before we send your order, or in cash when it arrives in " +
        "Accra.",
    },
    {
      question: "Can I return or exchange an item?",
      answer:
        "Yes. Send us a message within seven days of delivery and we " +
        "will arrange an exchange or a refund for unworn items.",
    },
    {
      question: "Do you make clothes to measure?",
      answer:
        "We can adjust most pieces to your size. Send us your " +
        "measurements on WhatsApp before you order.",
    },
  ],

  policies: [
    {
      key: "delivery",
      title: "Delivery",
      summary: "Where we deliver, how long it takes and what it costs.",
      sections: [
        {
          heading: "Where we deliver",
          paragraphs: [
            "We deliver across Greater Accra. We can also send orders to " +
              "other regions of Ghana by bus or courier on request.",
          ],
        },
        {
          heading: "How long it takes",
          paragraphs: [
            "Most orders in Accra arrive within two working days. Orders " +
              "to other regions take three to five working days.",
          ],
        },
        {
          heading: "What it costs",
          paragraphs: [
            "Delivery in Accra is free on orders over GH₵300. For smaller " +
              "orders and other regions, we tell you the delivery fee on " +
              "WhatsApp before you pay.",
          ],
        },
      ],
      updatedOn: "2026-12-01",
    },
    {
      key: "returns",
      title: "Returns and exchanges",
      summary: "How to return or exchange an item within seven days.",
      sections: [
        {
          heading: "What you can return",
          paragraphs: [
            "You can return or exchange unworn items with their labels " +
              "within seven days of delivery. Pieces we adjusted to your " +
              "measurements cannot be returned.",
          ],
        },
        {
          heading: "How to return an item",
          paragraphs: [
            "Send us a message on WhatsApp with your order details. We " +
              "will arrange a pickup in Accra or tell you where to send " +
              "the item.",
            "Once we receive it, we send your exchange or refund your " +
              "Mobile Money payment within three working days.",
          ],
        },
      ],
      updatedOn: "2026-12-01",
    },
    {
      key: "payment",
      title: "Payment",
      summary: "How and when you pay for your order.",
      sections: [
        {
          heading: "Ways to pay",
          paragraphs: [
            "We agree payment with you on WhatsApp once we confirm your " +
              "order. You can pay by Mobile Money, or in cash when your " +
              "order arrives in Accra.",
          ],
        },
        {
          heading: "When you pay",
          paragraphs: [
            "Orders outside Accra and pieces adjusted to your " +
              "measurements are paid before we send them. We never ask " +
              "for card details or passwords.",
          ],
        },
      ],
      updatedOn: "2026-12-01",
    },
    {
      key: "privacy",
      title: "Privacy",
      summary: "What we keep about you and why.",
      sections: [
        {
          heading: "What we keep",
          paragraphs: [
            "We keep your name, phone number and delivery area so we can " +
              "send your order and answer your questions.",
          ],
        },
        {
          heading: "What we do not do",
          paragraphs: [
            "We never sell your details or share them with anyone except " +
              "the rider who delivers your order. Ask us at any time and we " +
              "will delete your details.",
          ],
        },
      ],
      updatedOn: "2026-12-01",
    },
  ],
};

// ── Bolga Weavers (16.55) ────────────────────────────────────

/** SAMPLE DATA: the website of Bolga Weavers, a crafts store, written to
    match the design the vendor websites follow (16.42 to 16.54). Photos
    reuse existing pictures. The email is an example.com address and the
    address is only a town and region. */
export const bolgaWeaversWebsite: StoreWebsite = {
  storeSlug: "bolgaweavers",
  templateId: "artisan",
  businessType: "arts-crafts",
  // Deep green and terracotta, the colours of the straw and clay. White
  // text on the green is 9.6 to 1 (8.4 to 1 on its pale tint). The
  // terracotta is a text colour (prices): 5.8 to 1 on white and 4.9 to 1
  // on the deeper cream band (VS15).
  brandColours: { primary: "#1E4D3D", accent: "#A64B25" },
  tagline: "Handcrafted baskets, bags and homeware from Bolgatanga, Ghana",
  announcement: "Handcrafted in Bolgatanga, Ghana",

  hero: {
    heading: "Beautifully woven. Made to live with.",
    text:
      "Discover authentic handcrafted baskets, bags and home essentials " +
      "from Bolgatanga.",
    image: {
      src: "/images/marketplace/interest-crafts.jpg",
      alt: "Two round woven straw baskets with leather handles",
    },
    action: { label: "Shop collection", to: { page: "shop" } },
    secondaryAction: { label: "Our story", to: { page: "about" } },
  },

  promotion: {
    heading: "Bring a little craft into your everyday.",
    action: { label: "Explore the shop", to: { page: "shop" } },
    image: {
      src: "/images/marketplace/interest-home.jpg",
      alt: "A green plant in a woven basket on a wooden bench",
    },
  },

  highlights: [
    { icon: "handmade", title: "Handmade by local artisans" },
    { icon: "quality", title: "Natural materials" },
    { icon: "whatsapp", title: "Order directly on WhatsApp" },
    { icon: "delivery", title: "Delivery or pickup" },
  ],

  // Each category is active and has products, and each product is
  // published (see the StoreWebsite type). Five products fill the
  // homepage's one row on the widest screens (16.56).
  featuredCategorySlugs: ["baskets-fans", "home-goods", "bags-cloth"],
  featuredProductSlugs: [
    "woven-basket",
    "kente-handbag",
    "woven-stool",
    "earthenware-pot",
    "wooden-utensil-set",
  ],
  newArrivalSlugs: ["nesting-basket-pair", "kente-cloth", "woven-planter", "woven-fan"],

  story: {
    heading: "Made with skill. Rooted in tradition.",
    paragraphs: [
      "Bolga Weavers is a group of weavers in Bolgatanga, in the Upper " +
        "East Region of Ghana. Each basket, fan and bag is woven by hand " +
        "from elephant grass, a skill passed down through families for " +
        "generations.",
      "The grass is split, twisted and dyed by hand before weaving " +
        "begins. A large market basket takes several days to make, and no " +
        "two are exactly alike.",
      "We sell on WhatsApp so you can talk to us directly. Ask about " +
        "colours, sizes or a larger order for your shop or home, and we " +
        "will help you choose.",
    ],
    image: {
      src: "/images/marketplace/biz-bolga-weavers.jpg",
      alt: "Woven baskets and fans stacked on a market stall in Bolgatanga",
    },
    values: [
      {
        title: "Woven by hand",
        text: "Every piece is made by a weaver in Bolgatanga, start to finish.",
      },
      {
        title: "Natural materials",
        text: "Elephant grass, leather and plant dyes, chosen to last.",
      },
      {
        title: "Fair to our weavers",
        text: "Each weaver is paid for every piece they make.",
      },
    ],
  },

  contact: {
    email: "bolgaweavers@example.com",
    address: "Bolgatanga, Upper East Region",
    areaServed: "All of Ghana, by bus or courier",
    openingHours: [
      { days: "Monday to Saturday", hours: "8am to 5pm" },
      { days: "Sunday", hours: "Closed" },
    ],
    responseTime: "We usually reply on WhatsApp within a few hours.",
  },

  faqs: [
    {
      question: "How do I place an order?",
      answer:
        "Add the pieces you like to your cart, go to the checkout, and send " +
        "the order on WhatsApp. It opens as a message to us, and we reply to " +
        "confirm the price, delivery and payment.",
    },
    {
      question: "Do you deliver outside Bolgatanga?",
      answer:
        "Yes. We send orders across Ghana by bus or courier. Most orders " +
        "reach Accra and Kumasi within three working days.",
    },
    {
      question: "How do I pay?",
      answer:
        "We agree payment with you on WhatsApp. You can pay by Mobile " +
        "Money before we send your order, or in cash if you collect it " +
        "in Bolgatanga.",
    },
    {
      question: "Can I order in larger numbers for my shop?",
      answer:
        "Yes. Send us a message with what you need and we will tell you " +
        "the price and how long the weaving will take.",
    },
    {
      question: "How do I care for a woven basket?",
      answer:
        "Keep it dry and out of strong sun. If the straw gets dusty, wipe " +
        "it with a damp cloth and let it dry in the shade.",
    },
  ],

  policies: [
    {
      key: "delivery",
      title: "Delivery",
      summary: "Where we deliver, how long it takes and what it costs.",
      sections: [
        {
          heading: "Where we deliver",
          paragraphs: [
            "We deliver anywhere in Ghana by bus or courier. You can also " +
              "collect your order from us in Bolgatanga.",
          ],
        },
        {
          heading: "How long it takes",
          paragraphs: [
            "Pieces in stock leave within two working days. Most orders " +
              "reach Accra and Kumasi within three working days after that.",
          ],
        },
        {
          heading: "What it costs",
          paragraphs: [
            "We tell you the delivery fee on WhatsApp before you pay. It " +
              "depends on the size of your order and where it is going.",
          ],
        },
      ],
      updatedOn: "2026-12-01",
    },
    {
      key: "returns",
      title: "Returns and exchanges",
      summary: "How to return or exchange a piece within seven days.",
      sections: [
        {
          heading: "What you can return",
          paragraphs: [
            "You can return or exchange an unused piece within seven days " +
              "of delivery. Pieces woven to your order cannot be returned.",
          ],
        },
        {
          heading: "How to return a piece",
          paragraphs: [
            "Send us a message on WhatsApp with your order details and a " +
              "photo of the piece. We will tell you where to send it.",
            "Once we receive it, we send your exchange or refund your " +
              "Mobile Money payment within three working days.",
          ],
        },
      ],
      updatedOn: "2026-12-01",
    },
    {
      key: "payment",
      title: "Payment",
      summary: "How and when you pay for your order.",
      sections: [
        {
          heading: "Ways to pay",
          paragraphs: [
            "We agree payment with you on WhatsApp once we confirm your " +
              "order. You can pay by Mobile Money, or in cash when you " +
              "collect in Bolgatanga.",
          ],
        },
        {
          heading: "When you pay",
          paragraphs: [
            "Orders we send by bus or courier are paid before they leave. " +
              "We never ask for card details or passwords.",
          ],
        },
      ],
      updatedOn: "2026-12-01",
    },
    {
      key: "privacy",
      title: "Privacy",
      summary: "What we keep about you and why.",
      sections: [
        {
          heading: "What we keep",
          paragraphs: [
            "We keep your name, phone number and delivery town so we can " +
              "send your order and answer your questions.",
          ],
        },
        {
          heading: "What we do not do",
          paragraphs: [
            "We never sell your details or share them with anyone except " +
              "the driver or courier who carries your order. Ask us at any " +
              "time and we will delete your details.",
          ],
        },
      ],
      updatedOn: "2026-12-01",
    },
  ],
};

// ── Kojo's Gadgets (Template 1: Tech) ───────────────────────

/** SAMPLE DATA: the website of Kojo's Gadgets, showcasing the Tech
    template for electronics, phones, computers and accessories. Reuses
    only existing photographs from public/images/marketplace/. Does not
    claim unconfigured warranties or guarantees. */
export const kojosGadgetsWebsite: StoreWebsite = {
  storeSlug: "kojosgadgets",
  templateId: "tech",
  businessType: "electronics",
  tagline: "Phones, laptops, audio and everyday tech accessories in Accra",
  announcement:
    "Order on WhatsApp before 2pm for same-day pickup in Accra and faster delivery.",

  hero: {
    heading: "Tech for every day.",
    text: "Phones, laptops, audio and accessories for work, study and play.",
    image: {
      src: "/images/templates/tech/hero-banner.jpg",
      alt: "Wireless headphones, smartphone and laptop with blue displays on a wooden desk",
    },
    overlayOpacity: 0.78,
    action: { label: "Shop now", to: { page: "shop" } },
  },

  heroTiles: [
    {
      heading: "Audio essentials",
      text: "Earbuds, headphones and more.",
      action: { label: "Shop audio", to: { page: "collection", categorySlug: "audio" } },
      image: {
        src: "/images/templates/tech/banner-audio.jpg",
        alt: "White wireless earbuds in their open case",
      },
    },
    {
      heading: "Stay connected",
      text: "Latest smartphones in stock.",
      action: { label: "Shop phones", to: { page: "collection", categorySlug: "phones" } },
      image: {
        src: "/images/templates/tech/banner-phones.jpg",
        alt: "The back of a dark blue smartphone with three cameras",
      },
    },
  ],

  promotion: {
    heading: "Power your productivity.",
    text: "Laptops and accessories for work, study and more.",
    action: {
      label: "Shop laptops",
      to: { page: "collection", categorySlug: "computers" },
    },
    image: {
      src: "/images/templates/tech/promo-productivity.jpg",
      alt: "Modern laptop with glowing blue screen, coffee mug and notebook on a wooden desk",
    },
  },

  secondPromotion: {
    heading: "Sound that moves you.",
    text: "Headphones and earbuds for every moment.",
    action: { label: "Shop audio", to: { page: "collection", categorySlug: "audio" } },
    image: {
      src: "/images/templates/tech/promo-sound.jpg",
      alt: "Black over-ear headphones beside a black Bluetooth speaker",
    },
  },

  highlights: [
    {
      icon: "whatsapp",
      title: "Order on WhatsApp",
      description: "Quick replies and easy ordering.",
    },
    {
      icon: "delivery",
      title: "Delivery and pickup",
      description: "By rider in Accra, or collect from us.",
    },
    {
      icon: "support",
      title: "Direct store support",
      description: "Real help from our team.",
    },
  ],

  featuredCategorySlugs: [
    "phones",
    "computers",
    "audio",
    "smartwatches",
    "speakers",
    "accessories",
  ],
  featuredProductSlugs: [
    "smart-phone-pro",
    "everyday-work-laptop",
    "wireless-earbuds",
    "smartwatch",
    "bluetooth-speaker",
  ],
  newArrivalSlugs: [
    "smart-phone-256gb",
    "large-screen-laptop",
    "over-ear-headphones",
    "charger-and-cable-set",
    "usbc-fast-charger",
  ],

  story: {
    heading: "About Kojo's Gadgets",
    paragraphs: [
      "Kojo's Gadgets is an electronics shop in Accra offering phones, " +
        "laptops, audio gear and charging accessories for work, study and " +
        "everyday life.",
      "Every item is checked in our shop before dispatch, and our team is " +
        "available on WhatsApp to help you verify compatibility with your " +
        "device before you order.",
    ],
    image: {
      src: "/images/marketplace/biz-kojos-gadgets.jpg",
      alt: "Kojo's Gadgets storefront display with phones and audio accessories",
    },
    foundedYear: 2021,
    values: [
      {
        title: "Practical advice",
        text: "Ask us which charger, cable or accessory fits your phone or laptop.",
      },
      {
        title: "Checked before dispatch",
        text: "We power on and inspect accessories before sending out your order.",
      },
      {
        title: "Direct WhatsApp support",
        text: "Reach a real person in our Accra shop whenever you need assistance.",
      },
    ],
  },

  contact: {
    email: "kojosgadgets@example.com",
    address: "Circle & Osu, Accra",
    areaServed: "Greater Accra, and nationwide courier delivery on request",
    openingHours: [
      { days: "Monday to Saturday", hours: "9am to 6pm" },
      { days: "Sunday", hours: "Closed" },
    ],
    responseTime: "We usually reply on WhatsApp within 30 minutes during shop hours.",
  },

  faqs: [
    {
      question: "How do I order from Kojo's Gadgets?",
      answer:
        "Add the items you want to your cart, go to the checkout, and send the order on WhatsApp. " +
        "We confirm availability, delivery details and Mobile Money or cash payment directly with you.",
    },
    {
      question: "Can I ask if an accessory fits my phone or laptop?",
      answer:
        "Yes. Send us your device model on WhatsApp before ordering and we will confirm compatibility.",
    },
    {
      question: "Do you deliver outside Accra?",
      answer:
        "Yes. We deliver across Greater Accra by rider and send parcels to other regions via courier.",
    },
  ],

  policies: [
    {
      key: "delivery",
      title: "Delivery",
      summary: "Rider delivery in Accra and courier dispatch to other regions.",
      sections: [
        {
          heading: "Delivery options",
          paragraphs: [
            "Orders in Greater Accra are delivered by dispatch rider or collected at our shop. " +
              "Orders outside Accra are sent by intercity courier after confirmation on WhatsApp.",
          ],
        },
      ],
      updatedOn: "2026-12-01",
    },
    {
      key: "returns",
      title: "Returns and exchanges",
      summary: "How to report an issue or request an exchange.",
      sections: [
        {
          heading: "Checking your order",
          paragraphs: [
            "Please test your item upon arrival and message us on WhatsApp within 48 hours " +
              "if anything is not working as expected so we can arrange an inspection or exchange.",
          ],
        },
      ],
      updatedOn: "2026-12-01",
    },
    {
      key: "payment",
      title: "Payment",
      summary: "Mobile Money and cash payment options.",
      sections: [
        {
          heading: "How you pay",
          paragraphs: [
            "Payment is arranged directly on WhatsApp via Mobile Money or cash on delivery within Accra.",
          ],
        },
      ],
      updatedOn: "2026-12-01",
    },
    {
      key: "privacy",
      title: "Privacy",
      summary: "How we handle your order contact details.",
      sections: [
        {
          heading: "Customer details",
          paragraphs: [
            "We use your name, phone number and delivery location solely to fulfil your order and provide support.",
          ],
        },
      ],
      updatedOn: "2026-12-01",
    },
  ],
};

// ── Kofi's Snacks (Template 3: Fresh) ────────────────────────

/** SAMPLE DATA: the website of Kofi's Snacks, showcasing the Fresh grocery
    and provisions template with prominent search, configurable shopping
    benefits, compact aisle categories, package-size pricing and optional
    promotional shelves. */
export const kofisSnacksWebsite: StoreWebsite = {
  storeSlug: "kofissnacks",
  templateId: "fresh",
  businessType: "groceries",
  tagline: "Fresh produce, staples and snacks for your home",
  announcement: "Same-day delivery across Accra and easy shop pickup available",

  hero: {
    heading: "Fresh essentials for every day",
    text:
      "Farm-fresh tomatoes, seasonal fruits, clean gari, cocoa and crunchy " +
      "Ghanaian snacks packed daily for your kitchen.",
    image: {
      src: "/images/templates/fresh/hero-banner.jpg",
      alt: "Woven baskets of fresh tomatoes, leafy greens, carrots, grains, fruits and eggs",
    },
    overlayOpacity: 0.86,
    action: { label: "Shop Groceries", to: { page: "shop" } },
  },

  highlights: [
    {
      icon: "delivery",
      title: "Delivery Available",
      description: "Get your groceries to your doorstep",
    },
    {
      icon: "pickup",
      title: "Store Pickup",
      description: "Order ahead and collect in Accra",
    },
    {
      icon: "whatsapp",
      title: "Order via WhatsApp",
      description: "Chat with us to place your order",
    },
  ],

  featuredCategorySlugs: [
    "fruits",
    "vegetables",
    "staples",
    "pantry",
    "snacks",
    "drinks",
  ],
  featuredProductSlugs: [
    "fresh-tomatoes-1kg",
    "gari-5kg",
    "tropical-fruit-box",
    "plantain-chips",
    "natural-cocoa-tin",
  ],

  promotionalCollections: [
    {
      id: "pantry-essentials",
      title: "Pantry & Snack Essentials",
      productSlugs: [
        "gari-5kg",
        "natural-cocoa-tin",
        "plantain-chips",
        "chilled-sobolo-1l",
      ],
    },
  ],

  promotion: {
    heading: "Farm-Fresh Produce",
    text: "Crisp vegetables and ripe seasonal fruits sorted fresh each morning.",
    action: {
      label: "Shop Fresh Produce",
      to: { page: "collection", categorySlug: "vegetables" },
    },
    image: {
      src: "/images/templates/fresh/promo-produce.jpg",
      alt: "Fresh green lettuce, ripe red tomatoes, green bell peppers and carrots",
    },
  },

  story: {
    heading: "About Kofi's Snacks & Groceries",
    paragraphs: [
      "Kofi's Snacks started with freshly packed plantain chips and clean " +
        "gari in Accra, and grew into an everyday neighbourhood grocery for " +
        "fresh produce, pantry staples and local drinks.",
      "Order your weekly basket on WhatsApp and we will pack everything " +
        "neatly for rider delivery or quick pickup.",
    ],
    image: {
      src: "/images/templates/fresh/intro-basket.jpg",
      alt: "A green grocery basket filled with fresh vegetables, bread, grains and cooking oil",
    },
    values: [
      {
        title: "Freshly sorted daily",
        text: "Fruits, vegetables and staples checked every morning",
      },
      {
        title: "Clear package weights",
        text: "Honest kilogram, gram and litre portions for your home",
      },
      {
        title: "Pickup or doorstep delivery",
        text: "Convenient rider dispatch across Greater Accra",
      },
    ],
  },

  contact: {
    email: "kofissnacks@example.com",
    address: "East Legon & Madina, Accra",
    areaServed: "Greater Accra",
    openingHours: [
      { days: "Monday to Saturday", hours: "7:30am to 7pm" },
      { days: "Sunday", hours: "Closed" },
    ],
    responseTime: "We usually confirm grocery orders on WhatsApp within 20 minutes.",
  },

  faqs: [
    {
      question: "How do I order groceries?",
      answer:
        "Add items to your cart, go to the checkout, and send the order on WhatsApp. " +
        "We confirm availability, delivery fee and payment right away.",
    },
    {
      question: "Can I pick up my grocery order in person?",
      answer:
        "Yes. Let us know on WhatsApp and we will pack your basket ready for pickup.",
    },
  ],

  policies: [
    {
      key: "delivery",
      title: "Delivery & Pickup",
      summary: "Same-day rider delivery in Accra and store pickup.",
      sections: [
        {
          heading: "Delivery schedule",
          paragraphs: [
            "Grocery orders confirmed before 3pm are dispatched the same day within Greater Accra, or prepared for store pickup.",
          ],
        },
      ],
      updatedOn: "2026-12-01",
    },
    {
      key: "returns",
      title: "Returns and replacements",
      summary: "Checking fresh produce on arrival.",
      sections: [
        {
          heading: "Freshness check",
          paragraphs: [
            "Please check your basket on delivery and message us on WhatsApp the same day if any item was damaged in transit.",
          ],
        },
      ],
      updatedOn: "2026-12-01",
    },
    {
      key: "payment",
      title: "Payment",
      summary: "Mobile Money and cash options.",
      sections: [
        {
          heading: "Ways to pay",
          paragraphs: [
            "Pay easily via Mobile Money upon order confirmation or in cash when collecting in Accra.",
          ],
        },
      ],
      updatedOn: "2026-12-01",
    },
    {
      key: "privacy",
      title: "Privacy",
      summary: "How we use your delivery details.",
      sections: [
        {
          heading: "Customer details",
          paragraphs: [
            "We keep your contact and delivery address only to deliver your groceries and answer questions.",
          ],
        },
      ],
      updatedOn: "2026-12-01",
    },
  ],
};

// ── Abena's Naturals (Template 4: Beauty) ────────────────────

/** SAMPLE DATA: the website of Abena's Naturals, showcasing the Beauty
    template for skincare, haircare and botanicals. Free of unsupported
    medical claims or fabricated benefits. */
export const abenasNaturalsWebsite: StoreWebsite = {
  storeSlug: "abenasnaturals",
  templateId: "beauty",
  businessType: "beauty",
  tagline: "Gentle shea skincare and haircare essentials made in Ghana",
  announcement: "Handcrafted in small batches with unrefined northern Ghana shea",

  hero: {
    heading: "Care for the skin you're in",
    text:
      "Thoughtful shea butters, botanical oils and daily cleansers for " +
      "soft, healthy-looking skin and hair.",
    image: {
      src: "/images/templates/beauty/hero-banner.jpg",
      alt: "Radiant woman beside frosted glass skincare bottles, cream jar, spa towel and hibiscus flower",
    },
    overlayOpacity: 0.80,
    action: { label: "Explore Collection", to: { page: "shop" } },
  },

  highlights: [
    {
      icon: "delivery",
      title: "Delivery Across Ghana",
      description: "Rider dispatch & courier",
    },
    {
      icon: "quality",
      title: "Northern Ghana Shea",
      description: "Small-batch botanical care",
    },
    {
      icon: "whatsapp",
      title: "Order via WhatsApp",
      description: "Simple & direct checkout",
    },
    {
      icon: "support",
      title: "Product Guidance",
      description: "Ask before you order",
    },
  ],

  featuredCategorySlugs: [
    "face-care",
    "hair-care",
    "body-care",
    "natural-oils",
  ],
  featuredProductSlugs: [
    "whipped-body-butter",
    "baobab-face-oil",
    "liquid-black-soap",
    "shea-hair-conditioner",
  ],
  newArrivalSlugs: [
    "shea-body-lotion",
    "overnight-face-cream",
    "everyday-routine-set",
    "oil-and-cream-duo",
  ],
  // "Shop by concern" on the homepage (17.35).
  promotionalCollections: [
    {
      id: "dry-skin",
      title: "Dry skin",
      productSlugs: ["whipped-body-butter", "shea-butter", "shea-body-lotion", "shea-oil"],
    },
    {
      id: "daily-hydration",
      title: "Daily hydration",
      productSlugs: ["baobab-face-oil", "brightening-face-cream", "overnight-face-cream"],
    },
    {
      id: "hair-moisture",
      title: "Hair moisture",
      productSlugs: ["shea-hair-conditioner", "curl-nourish-butter", "shea-oil"],
    },
    {
      id: "gentle-cleansing",
      title: "Gentle cleansing",
      productSlugs: ["liquid-black-soap", "gentle-botanical-cleanser", "everyday-routine-set"],
    },
  ],

  promotion: {
    heading: "Your Beauty Routine, Simplified",
    text:
      "Our cleanser, body oil and face cream in one set, for a gentle " +
      "routine you can keep up every day.",
    action: {
      label: "Shop the Routine",
      to: { page: "product", productSlug: "everyday-routine-set" },
    },
    image: {
      src: "/images/templates/beauty/promo-routine.jpg",
      alt: "Minimalist glass cleanser, golden body oil, cream jar and folded spa towel on stone",
    },
  },

  story: {
    heading: "Our Story",
    paragraphs: [
      "Abena's Naturals is a Ghanaian beauty brand inspired by simple, " +
        "everyday self-care using unrefined shea butter sourced from women's " +
        "cooperatives in northern Ghana.",
      "Every jar and bottle is blended in small batches in Accra without " +
        "heavy synthetic perfume, so your daily routine feels calm and nourishing.",
    ],
    image: {
      src: "/images/templates/beauty/story-shea.jpg",
      alt: "Shea body lotion and raw shea butter beside a woven basket, shea nuts and printed cloth",
    },
    foundedYear: 2020,
    values: [
      {
        title: "Unrefined northern shea",
        text: "Sourced directly from Ghanaian shea cooperatives.",
      },
      {
        title: "Small-batch blending",
        text: "Prepared fresh in Accra with clear ingredient lists.",
      },
      {
        title: "Personal guidance",
        text: "Message us on WhatsApp to find the right texture for your routine.",
      },
    ],
  },

  contact: {
    email: "abenasnaturals@example.com",
    address: "Labone, Accra",
    areaServed: "Greater Accra and nationwide courier delivery across Ghana",
    openingHours: [
      { days: "Monday to Saturday", hours: "9am to 6pm" },
      { days: "Sunday", hours: "Closed" },
    ],
    responseTime: "We reply to skincare and order questions on WhatsApp within an hour.",
  },

  faqs: [
    {
      question: "Can I ask which product suits my routine before ordering?",
      answer:
        "Yes. Send us a message on WhatsApp and tell us whether you are looking for face, body or hair moisture, and we will guide you.",
    },
    {
      question: "How should I store unrefined shea products?",
      answer:
        "Keep jars and oils in a cool, shaded spot away from direct sunlight.",
    },
  ],

  policies: [
    {
      key: "delivery",
      title: "Delivery",
      summary: "Accra rider delivery and nationwide parcel dispatch.",
      sections: [
        {
          heading: "Where we send orders",
          paragraphs: [
            "We deliver across Greater Accra within one to two working days and send parcels across Ghana by courier.",
          ],
        },
      ],
      updatedOn: "2026-12-01",
    },
    {
      key: "returns",
      title: "Returns and exchanges",
      summary: "Unopened items and transit issues.",
      sections: [
        {
          heading: "Hygiene and returns",
          paragraphs: [
            "For hygiene reasons opened skincare jars cannot be returned, but unopened items or any jar damaged in transit can be exchanged within seven days.",
          ],
        },
      ],
      updatedOn: "2026-12-01",
    },
    {
      key: "payment",
      title: "Payment",
      summary: "Mobile Money and cash on delivery in Accra.",
      sections: [
        {
          heading: "How to pay",
          paragraphs: [
            "We confirm payment with you on WhatsApp via Mobile Money or cash on delivery in Accra.",
          ],
        },
      ],
      updatedOn: "2026-12-01",
    },
    {
      key: "privacy",
      title: "Privacy",
      summary: "Keeping your consultation and delivery details private.",
      sections: [
        {
          heading: "Your privacy",
          paragraphs: [
            "We use your contact details solely to answer product questions and deliver your orders.",
          ],
        },
      ],
      updatedOn: "2026-12-01",
    },
  ],
};

// ── Looking up a website ─────────────────────────────────────

/** Every store that has its own website content. The others use the
    website built from their store data (16.36). */
export const sampleStoreWebsites: StoreWebsite[] = [
  amasFashionWebsite,
  bolgaWeaversWebsite,
  kojosGadgetsWebsite,
  kofisSnacksWebsite,
  abenasNaturalsWebsite,
];

/** The website of the store with this address part, or undefined when the
    store has none. */
export function findStoreWebsite(storeSlug: string): StoreWebsite | undefined {
  return sampleStoreWebsites.find((website) => website.storeSlug === storeSlug);
}

/** The website a store shows: its own written content when it has some,
    otherwise one built from its store data (16.36). Every store therefore
    has a complete website from the day it opens. */
export function websiteFor(store: StorefrontStore): StoreWebsite {
  // Its policies are the ones every store starts with.
  if (store.slug === scentAtelierWebsite.storeSlug) {
    return { ...defaultStoreWebsite(store), ...scentAtelierWebsite };
  }
  return findStoreWebsite(store.slug) ?? defaultStoreWebsite(store);
}

// ── A website built from store data (16.36) ──────────────────
// For a store that has not written its own website content yet. Only
// facts the store already gave are used (its name, description, town,
// photos, categories and products); everything else is worded so it is
// true for any store that orders on WhatsApp, and nothing is promised on
// the store's behalf (no prices, times or opening hours).

/** How many featured products fill the homepage's one row on the widest
    screens (five columns from 1280px, 16.56). */
const featuredProductsRow = 5;

/** The date the default policies were last worded. */
const defaultPoliciesDate = "2026-12-01";

/** The town part of a location: "Kumasi" from "Kumasi, Ghana". Also used
    by the marketplace's lists (lib/marketplace-listings.ts). */
export function townOf(location: string): string {
  return location.split(",")[0]?.trim() ?? location;
}

/** The website content for a store with none of its own. */
export function defaultStoreWebsite(store: StorefrontStore): StoreWebsite {
  const businessType = businessTypeForCategory(store.category);
  const town = townOf(store.location);
  const products = storefrontProducts(store);

  // The cover photo, or else the first product's photo, for the hero.
  let heroImage: StoreWebsiteImage | undefined;
  const firstProduct = products[0];
  if (store.coverSrc !== undefined) {
    heroImage = { src: store.coverSrc, alt: `The ${store.name} shop` };
  } else if (firstProduct !== undefined && productPhotos(firstProduct)[0] !== undefined) {
    heroImage = { src: productPhotos(firstProduct)[0] ?? "", alt: firstProduct.name };
  }

  // As many featured products as fill one row on the widest screens
  // (StoreProductGrid's oneRow, 16.56).
  const featuredProductSlugs = products
    .slice(0, featuredProductsRow)
    .map((product) => product.slug);

  // At most four categories, the dashboard's first.
  const featuredCategorySlugs = storefrontCategoryDetails(store)
    .slice(0, 4)
    .map((category) => category.slug);

  return {
    storeSlug: store.slug,
    templateId: recommendedTemplateForCategory(store.category),
    businessType,
    tagline: `${businessTypeLabels[businessType]} in ${town}`,
    announcement: `${businessTypeLabels[businessType]} from ${store.location}`,
    hero: {
      heading: `Welcome to ${store.name}`,
      text: store.description,
      image: heroImage,
      action: { label: "Shop now", to: { page: "shop" } },
      secondaryAction: { label: "Our story", to: { page: "about" } },
    },
    highlights: [
      {
        icon: "whatsapp",
        title: "Order on WhatsApp",
      },
      {
        icon: "delivery",
        title: `Delivery or pickup from ${town}`,
      },
    ],
    featuredCategorySlugs,
    featuredProductSlugs,
    story: {
      heading: `About ${store.name}`,
      paragraphs: [store.description],
      image: heroImage,
      values: [],
    },
    contact: {
      address: store.location,
      areaServed: `${town} and nearby areas. Ask on WhatsApp about other places.`,
      openingHours: [],
      responseTime: "The store replies on WhatsApp as soon as it can.",
    },
    faqs: [
      {
        question: "How do I place an order?",
        answer:
          "Add what you like to your cart, then send your order on WhatsApp. " +
          "Your order opens as a message to the store, which replies to " +
          "confirm the price, delivery and payment.",
      },
      {
        question: "How does delivery work?",
        answer:
          "The store agrees delivery or pickup with you on WhatsApp, and " +
          "tells you any delivery cost before you pay.",
      },
      {
        question: "How do I pay?",
        answer:
          "Payment is agreed with the store on WhatsApp, for example by " +
          "Mobile Money or in cash on delivery.",
      },
    ],
    policies: [
      {
        key: "delivery",
        title: "Delivery",
        summary: "How delivery and pickup are arranged.",
        sections: [
          {
            heading: "How it works",
            paragraphs: [
              "After you order on WhatsApp, the store agrees delivery or " +
                "pickup with you. It tells you the cost and the expected " +
                "time before you pay.",
            ],
          },
        ],
        updatedOn: defaultPoliciesDate,
      },
      {
        key: "returns",
        title: "Returns and exchanges",
        summary: "How to ask about a return or an exchange.",
        sections: [
          {
            heading: "Asking for a return",
            paragraphs: [
              "Message the store on WhatsApp as soon as possible with your " +
                "order details. The store explains what can be returned or " +
                "exchanged and how.",
            ],
          },
        ],
        updatedOn: defaultPoliciesDate,
      },
      {
        key: "payment",
        title: "Payment",
        summary: "How payment is agreed.",
        sections: [
          {
            heading: "Ways to pay",
            paragraphs: [
              "Payment is agreed with the store on WhatsApp once it " +
                "confirms your order, for example by Mobile Money or in cash " +
                "on delivery. Never share card details or passwords in a chat.",
            ],
          },
        ],
        updatedOn: defaultPoliciesDate,
      },
      {
        key: "privacy",
        title: "Privacy",
        summary: "What the store keeps about you.",
        sections: [
          {
            heading: "Your details",
            paragraphs: [
              "The store keeps the name, phone number and delivery area you " +
                "send on WhatsApp only to deliver your order and answer your " +
                "questions.",
            ],
          },
        ],
        updatedOn: defaultPoliciesDate,
      },
    ],
  };
}

// ── Addresses (16.2) ─────────────────────────────────────────
// Every page of a store's website sits under the store's own address
// (decision VS1). Pages and buttons always ask these helpers for an
// address and never type one by hand, so changing an address means
// changing one line here. The homepage, product and cart addresses already
// exist in lib/storefront.ts and are reused, not repeated.

/** Every product, e.g. "/amasfashion/shop". */
export function storeShopHref(store: StorefrontStore): string {
  return `${storefrontHref(store)}/shop`;
}

/** One category's products, e.g. "/amasfashion/collections/dresses". The
    same form the dashboard's category links already use. */
export function storeCollectionHref(
  store: StorefrontStore,
  categorySlug: string,
): string {
  return `${storefrontHref(store)}/collections/${categorySlug}`;
}

/** The discounted products, e.g. "/kojosgadgets/deals" (17.34). */
export function storeDealsHref(store: StorefrontStore): string {
  return `${storefrontHref(store)}/deals`;
}

/** The store's own checkout (17.35). Every design links to it. */
export function storeCheckoutHref(store: { slug: string }): string {
  return `/${store.slug}/checkout`;
}

/** The order just sent from the store's checkout (18.4). */
export function storeOrderHref(store: { slug: string }): string {
  return `/${store.slug}/order`;
}

/** The shop with one scent family chosen, e.g. "/scentatelier/shop?scent=Woody"
    (lib/store-shop.ts). */
export function storeScentHref(store: StorefrontStore, scent: string): string {
  return `${storeShopHref(store)}?${new URLSearchParams({ scent })}`;
}

/** The products for one concern, e.g. "/abenasnaturals/concerns/dry-skin"
    (17.35): one of the website's promotionalCollections. */
export function storeConcernHref(store: StorefrontStore, concernId: string): string {
  return `${storefrontHref(store)}/concerns/${concernId}`;
}

/** The search page, e.g. "/amasfashion/search?q=kente+top". With no words
    (or only spaces) it is the plain search page, without "?q=".
    URLSearchParams encodes the words, so a "&" or "?" in them cannot break
    the address. */
export function storeSearchHref(store: StorefrontStore, query = ""): string {
  const searchPageHref = `${storefrontHref(store)}/search`;
  const words = query.trim();
  if (words === "") {
    return searchPageHref;
  }
  const searchParams = new URLSearchParams({ q: words });
  return `${searchPageHref}?${searchParams.toString()}`;
}

/** The shopper's saved products, e.g. "/amasfashion/wishlist". */
export function storeWishlistHref(store: StorefrontStore): string {
  return `${storefrontHref(store)}/wishlist`;
}

/** The store's story, e.g. "/amasfashion/about". */
export function storeAboutHref(store: StorefrontStore): string {
  return `${storefrontHref(store)}/about`;
}

/** How to reach the store, e.g. "/amasfashion/contact". */
export function storeContactHref(store: StorefrontStore): string {
  return `${storefrontHref(store)}/contact`;
}

/** Questions and answers, e.g. "/amasfashion/faq". */
export function storeFaqHref(store: StorefrontStore): string {
  return `${storefrontHref(store)}/faq`;
}

/** One policy, e.g. "/amasfashion/policies/returns". The policy's key is
    also its address part. */
export function storePolicyHref(
  store: StorefrontStore,
  policyKey: StorePolicyKey,
): string {
  return `${storefrontHref(store)}/policies/${policyKey}`;
}

/** The address of a page named in the website's content, such as a
    button's `{ page: "product", productSlug: "kente-top" }` (decision VSC2).
    Each kind of page has its own case. */
export function destinationHref(
  store: StorefrontStore,
  destination: StoreWebsiteDestination,
): string {
  switch (destination.page) {
    case "shop":
      return destination.scent === undefined
        ? storeShopHref(store)
        : storeScentHref(store, destination.scent);
    case "about":
      return storeAboutHref(store);
    case "contact":
      return storeContactHref(store);
    case "faq":
      return storeFaqHref(store);
    case "collection":
      return storeCollectionHref(store, destination.categorySlug);
    case "product":
      return storefrontProductHref(store, destination.productSlug);
  }
}

// ── Menu links (16.8, 16.10) ─────────────────────────────────

/** The main links of a store's website, in order. The categories are
    listed separately, under "Collections". */
export function storeMenuLinks(store: StorefrontStore): StoreMenuLink[] {
  return [
    { label: "Home", href: storefrontHref(store) },
    { label: "Shop", href: storeShopHref(store) },
    { label: "About", href: storeAboutHref(store) },
    { label: "Contact", href: storeContactHref(store) },
  ];
}

/** Whether a menu link is the page being shown, so it can be marked.
    Home and Shop only on their own page; any other link also on the pages
    under it. (A kind of product, under Shop, is marked with the
    categories.) */
export function isCurrentLink(
  store: StorefrontStore,
  pathname: string,
  href: string,
): boolean {
  if (href === storefrontHref(store) || href === storeShopHref(store)) {
    return pathname === href;
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** The page with every category (17.38), e.g. "/amasfashion/collections".
    Each category's page is under it, so "Collections" can be marked on any of
    them. */
export function storeCollectionsHref(store: StorefrontStore): string {
  return `${storefrontHref(store)}/collections`;
}

/** Whether a page shows a category, a kind of product or all of them (17.38),
    so the menu's "Collections" can be marked. */
export function isCategoryPage(store: StorefrontStore, pathname: string): boolean {
  return (
    isCurrentLink(store, pathname, storeCollectionsHref(store)) ||
    pathname.startsWith(`${storeShopHref(store)}/`)
  );
}

// ── The Dwadie credit ────────────────────────────────────────

/** The subtle Dwadie attribution in a store website's footer (decision
    VS9): a small line that links to the page about selling on Dwadie. The
    footer's small marketplace link comes with the footer itself (16.12). */
export const dwadieWebsiteCredit = {
  label: "Powered by Dwadie",
  href: startSellingPageHref,
};

/** The small link back to the Dwadie marketplace in a store website's
    footer (VS9), beside the credit. The marketplace is Dwadie's homepage. */
export const dwadieMarketplaceLink = {
  label: "Browse the Dwadie marketplace",
  href: "/",
};
