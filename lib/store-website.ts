import { startSellingPageHref } from "@/lib/marketplace";
import { sampleProducts, sampleStoreSlug } from "@/lib/sample-store";
import {
  businessTypeForCategory,
  businessTypeLabels,
  layoutStyleFor,
} from "@/lib/store-business-types";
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
// website would read. Vendors will write their own in the dashboard in a
// later phase (decision VS7). Nothing here is fetched yet.

// ── Ama's Fashion ────────────────────────────────────────────

/** SAMPLE DATA: the website of Ama's Fashion, the store the dashboard
    manages. Photos reuse the store's existing pictures. The email is an
    example.com address and the address is only a neighbourhood, so no
    real person's details appear. The WhatsApp number is not here: it
    stays in the store's data and is never printed on a page. */
export const amasFashionWebsite: StoreWebsite = {
  storeSlug: sampleStoreSlug,
  businessType: "fashion",
  // Wine and gold, to suit African prints. White text on the wine is
  // 8.0 to 1 (7.0 to 1 on its pale tint) and dark text on the gold 9.8
  // to 1 (VS15).
  brandColours: { primary: "#9F1239", accent: "#F4C152" },
  tagline: "African prints, cut and sewn in Accra",
  announcement: "Free delivery in Accra on orders over GH₵300",

  hero: {
    eyebrow: "New season",
    heading: "Bold prints for every day and every celebration",
    text:
      "Ankara dresses, woven Kente and handmade accessories, made in " +
      "our Accra workshop and delivered to your door.",
    image: {
      src: sampleProducts.ankaraDress.imageSrc,
      alt: "A woman wearing a yellow and brown Ankara wrap dress with flutter sleeves",
    },
    action: { label: "Shop the collection", to: { page: "shop" } },
  },

  promotion: {
    heading: "Woven Kente, ready for the festive season",
    text:
      "Our Kente Top pairs bright woven cloth with a simple, fitted cut. " +
      "Wear it to church, a wedding or a night out.",
    action: {
      label: "See the Kente Top",
      to: { page: "product", productSlug: "kente-top" },
    },
    image: {
      src: sampleProducts.kenteTop.imageSrc,
      alt: "A short sleeved top in gold and black woven Kente cloth",
    },
  },

  highlights: [
    {
      icon: "delivery",
      title: "Delivery across Accra",
      text: "Most orders arrive within two working days.",
    },
    {
      icon: "handmade",
      title: "Made in our workshop",
      text: "Every piece is cut and sewn by our own tailors.",
    },
    {
      icon: "whatsapp",
      title: "Order on WhatsApp",
      text: "Send your order and we reply to arrange the rest.",
    },
    {
      icon: "quality",
      title: "Quality fabrics",
      text: "Real wax prints and hand woven Kente only.",
    },
  ],

  // Each category must be active and have products, and each product must
  // be published (see the StoreWebsite type). A check run for 16.1
  // confirmed this for the sample data.
  featuredCategorySlugs: [
    "dresses",
    "tops-blouses",
    "mens-wear",
    "jewellery-accessories",
  ],
  featuredProductSlugs: [
    "ankara-dress",
    "kente-top",
    "kente-tunic",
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
      src: "/images/marketplace/biz-amas-fashion.jpg",
      alt: "The front of the Ama's Fashion shop, with print dresses on mannequins in the window",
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
        "Add the pieces you like to your cart and choose Order on " +
        "WhatsApp. Your order opens as a message to us, and we reply to " +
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

// ── Looking up a website ─────────────────────────────────────

/** Every store that has its own website. Only Ama's Fashion so far. */
export const sampleStoreWebsites: StoreWebsite[] = [amasFashionWebsite];

/** The website of the store with this address part, or undefined when the
    store has none. */
export function findStoreWebsite(storeSlug: string): StoreWebsite | undefined {
  return sampleStoreWebsites.find((website) => website.storeSlug === storeSlug);
}

/** The website a store shows: its own written content when it has some,
    otherwise one built from its store data (16.36). Every store therefore
    has a complete website from the day it opens. */
export function websiteFor(store: StorefrontStore): StoreWebsite {
  return findStoreWebsite(store.slug) ?? defaultStoreWebsite(store);
}

// ── A website built from store data (16.36) ──────────────────
// For a store that has not written its own website content yet. Only
// facts the store already gave are used (its name, description, town,
// photos, categories and products); everything else is worded so it is
// true for any store that orders on WhatsApp, and nothing is promised on
// the store's behalf (no prices, times or opening hours).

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
  const style = layoutStyleFor(businessType);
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

  // As many featured products as fill one row on desktop.
  const featuredProductSlugs = products
    .slice(0, style.desktopColumns)
    .map((product) => product.slug);

  // At most four categories, the dashboard's first.
  const featuredCategorySlugs = storefrontCategoryDetails(store)
    .slice(0, 4)
    .map((category) => category.slug);

  return {
    storeSlug: store.slug,
    businessType,
    tagline: `${businessTypeLabels[businessType]} in ${town}`,
    hero: {
      eyebrow: town,
      heading: `Welcome to ${store.name}`,
      text: store.description,
      image: heroImage,
      action: { label: "Shop now", to: { page: "shop" } },
    },
    highlights: [
      {
        icon: "whatsapp",
        title: "Order on WhatsApp",
        text: "Send your order and the store replies to arrange the rest.",
      },
      {
        icon: "delivery",
        title: "Delivery or pickup",
        text: `Agreed with you on WhatsApp, from ${town}.`,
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
          "Add what you like to your cart and choose Order on WhatsApp. " +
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
      return storeShopHref(store);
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
    Home only on the homepage itself; any other link also on the pages
    under it, e.g. Shop stays marked on /amasfashion/shop?sort=... */
export function isCurrentLink(
  store: StorefrontStore,
  pathname: string,
  href: string,
): boolean {
  if (href === storefrontHref(store)) {
    return pathname === href;
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** The address part that all category pages share, so "Collections" can
    be marked on any of them. */
export function storeCollectionsHref(store: StorefrontStore): string {
  return `${storefrontHref(store)}/collections`;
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
