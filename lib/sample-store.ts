// The example store drawn on the homepage: "Ama's Fashion" (3.35).
// Each fact lives here once, so the hero, the pillars, the customer journey and
// the share card always show the same store, products, prices and order.
//
// SAMPLE DATA: an invented store, used only in the homepage drawings.
//   - The dwadie.co domain is a placeholder until it's confirmed (R9).
//   - The product photos in public/images/landing/ need their source and
//     licence confirmed before launch (R10).

// The web address the example links are built on. Placeholder (R9).
// Exported for the admin area's storefront addresses (Phase 15).
export const sampleDomain = "dwadie.co";

// The store's own part of its links: dwadie.co/amasfashion.
export const sampleStoreSlug = "amasfashion";

/** The example store's details. */
export const sampleStore = {
  name: "Ama's Fashion",
  /** Used in the customer's message ("Hi Ama, …") and the dashboard avatar. */
  ownerFirstName: "Ama",
  description: "African prints & ready-to-wear",
  location: "Accra, Ghana",
  /** The store link as it's shown on the page: dwadie.co/amasfashion. */
  link: `${sampleDomain}/${sampleStoreSlug}`,
  /** The full address the share card's copy button copies. */
  url: `https://${sampleDomain}/${sampleStoreSlug}`,
  /** The drawn dashboard's address, in two parts, because the hero shows the
      first part in bold: app.dwadie.co + /dashboard/amasfashion. */
  dashboardHost: `app.${sampleDomain}`,
  dashboardPath: `/dashboard/${sampleStoreSlug}`,
};

// One product in the example store. Only this file names the type
// (PROJECT_STRUCTURE.md rule 7); the sections use the data without it.
type SampleProduct = {
  /** One short name, used everywhere (SST3). */
  name: string;
  /** In whole cedis (SST2). Shown with formatCedis from lib/format-price.ts. */
  price: number;
  /** Photo address. */
  imageSrc: string;
};

/** The example store's products, by name, so a section can pick the ones it
    shows: sampleProducts.kenteTop.
    `satisfies` checks that every entry is a SampleProduct, while TypeScript
    still knows the exact names (ankaraDress, kenteTop, …). */
export const sampleProducts = {
  ankaraDress: {
    name: "Ankara Dress",
    price: 248,
    imageSrc: "/images/landing/product-ankara-dress.jpg",
  },
  kenteTop: {
    name: "Kente Top",
    price: 158,
    imageSrc: "/images/landing/product-kente-top.jpg",
  },
  kenteTunic: {
    // GH₵310.00: the price it had in 2 of its 3 places before 3.35 (SST4).
    name: "Kente Tunic",
    price: 310,
    imageSrc: "/images/landing/product-kente-tunic.jpg",
  },
  adinkraEarrings: {
    name: "Adinkra Earrings",
    price: 160,
    imageSrc: "/images/landing/product-gold-earrings.jpg",
  },
} satisfies Record<string, SampleProduct>;

// One line of an order: a product and how many.
type SampleOrderLine = {
  product: SampleProduct;
  quantity: number;
};

/** The example order a customer sends on WhatsApp. */
export const sampleOrder = {
  lines: [
    { product: sampleProducts.ankaraDress, quantity: 1 },
    { product: sampleProducts.kenteTop, quantity: 1 },
  ] satisfies SampleOrderLine[],
  message: `Hi ${sampleStore.ownerFirstName}, I'd like to order these!`,
};

// Adds up an order: each line's price times its quantity.
function addUpOrder(lines: SampleOrderLine[]): number {
  let total = 0;
  for (const line of lines) {
    total += line.product.price * line.quantity;
  }
  return total;
}

/** The example order's total, calculated, so it always matches the prices
    (GH₵248.00 + GH₵158.00 = GH₵406.00). */
export const sampleOrderTotal = addUpOrder(sampleOrder.lines);

/** The figures on the drawn dashboards, as they're shown (already written
    with commas and signs, because nothing calculates with them). */
export const sampleStoreStats = {
  storeViews: "1,842",
  storeViewsChange: "+24%",
  whatsappClicks: "56",
  whatsappClicksChange: "+18%",
  orders: "55",
  products: "58",
  pendingOrders: "0",
};
