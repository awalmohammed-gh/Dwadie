import type { SitePage } from "@/lib/types";

// The words of Dwadie's own information pages: about, contact, help and the
// legal pages. InformationPage draws them all the same way.
//
// PLACEHOLDER COPY for the project owner to confirm or replace. It says only
// what the site does today. The terms, privacy and cookie pages are plain
// summaries, NOT legal documents: the real ones must be written, and checked
// by someone qualified, before launch.

export const aboutPage: SitePage = {
  title: "About Dwadie",
  summary:
    "Dwadie is a marketplace for Ghanaian businesses. Shoppers discover local shops, and every shop gets a website of its own.",
  sections: [
    {
      heading: "For shoppers",
      paragraphs: [
        "Browse fashion, food, crafts, beauty, electronics and more from shops across Ghana. You don't need an account.",
        "When you are ready to order, WhatsApp opens with your order already written out, so you deal with the shop directly.",
      ],
      link: { label: "Browse the marketplace", href: "/marketplace" },
    },
    {
      heading: "For businesses",
      paragraphs: [
        "Add your products once and they show on your own store website and on the marketplace. Orders come to you on WhatsApp.",
      ],
      link: { label: "Start selling", href: "/start-selling" },
    },
  ],
};

export const contactPage: SitePage = {
  title: "Contact us",
  summary: "The quickest way to get help depends on what you need.",
  sections: [
    {
      heading: "About an order",
      paragraphs: [
        "Orders are agreed between you and the shop. Message the shop on WhatsApp from the contact page on its website.",
      ],
      link: { label: "Find a shop", href: "/#featured-businesses" },
    },
    {
      heading: "About Dwadie",
      paragraphs: [
        "Our own contact details will be shown here soon. Until then, the help page answers the most common questions.",
      ],
      link: { label: "Go to help", href: "/help" },
    },
  ],
};

export const helpPage: SitePage = {
  title: "Help",
  summary: "How ordering and selling on Dwadie work.",
  sections: [
    {
      heading: "How do I order?",
      paragraphs: [
        "Add products to your cart, open the cart and check out. Fill in your details and how you want to receive the order, and WhatsApp opens with everything written out. Send it, and the shop replies to confirm what is available, how to pay and how you will receive it.",
      ],
    },
    {
      heading: "Can I order from several shops?",
      paragraphs: [
        "Yes. Everything you add is in one cart, whichever shop it is from, and you check out once.",
      ],
      link: { label: "Open your cart", href: "/cart" },
    },
    {
      heading: "Do I pay on Dwadie?",
      paragraphs: [
        "No. You agree the payment and delivery with the shop on WhatsApp.",
      ],
    },
    {
      heading: "How do I sell on Dwadie?",
      paragraphs: [
        "Create an account, add your business details and your products, then share your store's link.",
      ],
      link: { label: "Questions about selling", href: "/start-selling#faq" },
    },
  ],
};

export const termsPage: SitePage = {
  title: "Terms of service",
  summary:
    "Our full terms are being written and will be published here before Dwadie opens to everyone.",
  isDraft: true,
  sections: [
    {
      heading: "In short",
      paragraphs: [
        "Dwadie shows shops and their products. The shop, not Dwadie, sells you the product: price, payment, delivery and returns are agreed with the shop.",
        "Each shop's own policies are on its website.",
      ],
    },
  ],
};

export const privacyPage: SitePage = {
  title: "Privacy policy",
  summary:
    "Our full privacy policy is being written and will be published here before Dwadie opens to everyone.",
  isDraft: true,
  sections: [
    {
      heading: "Your cart and saved products",
      paragraphs: [
        "These are kept in your own browser, on your device. They are not sent to Dwadie.",
      ],
    },
    {
      heading: "Your orders",
      paragraphs: [
        "An order opens in WhatsApp and goes to the shop only when you send it. The name, delivery area and notes you type are put in that message and are not saved by Dwadie.",
      ],
    },
  ],
};

export const cookiesPage: SitePage = {
  title: "Cookie policy",
  summary:
    "Our full cookie policy is being written and will be published here before Dwadie opens to everyone.",
  isDraft: true,
  sections: [
    {
      heading: "What is kept in your browser",
      paragraphs: [
        "Dwadie keeps your cart and your saved products in your browser's storage, so they are still there when you come back. Clearing your browser's data for this site removes them.",
      ],
    },
  ],
};
