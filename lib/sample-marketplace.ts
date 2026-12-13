import { sampleProducts, sampleStore } from "@/lib/sample-store";
import type { MarketplaceProduct } from "@/lib/types";

// Sample products for the marketplace (4.16, PG6): used by the product grid
// preview and, later, the marketplace page (4.27).
//
// SAMPLE DATA: invented products, for previews only.
//   - Prices, original prices and stock counts are mock numbers (R5).
//   - The 4 Ama's Fashion photos are the homepage photos, whose source and
//     licence still need confirming (R10). The other 6 products have no photo
//     and show the "No photo" stand-in until licensed photos are chosen.
//   - The other businesses are the ones in lib/businesses.ts, in the towns
//     given there, plus "Bolga Weavers" from the 4.15 preview, in Bolgatanga
//     (not one of the location choices, so it shows only under "All of Ghana").
//   - Categories are the category pill names (MA2).
//   - No product pages exist yet, so there are no addresses (href); 4.27
//     decides them.

export const sampleMarketplaceProducts: MarketplaceProduct[] = [
  // Ama's Fashion: the homepage's example store, with its photos and prices.
  {
    id: "amas-fashion-ankara-dress",
    name: sampleProducts.ankaraDress.name,
    businessName: sampleStore.name,
    category: "Fashion",
    town: "Accra",
    imageSrc: sampleProducts.ankaraDress.imageSrc,
    price: sampleProducts.ankaraDress.price,
    originalPrice: 310, // 20% off
    stockCount: 24,
  },
  {
    id: "amas-fashion-kente-top",
    name: sampleProducts.kenteTop.name,
    businessName: sampleStore.name,
    category: "Fashion",
    town: "Accra",
    imageSrc: sampleProducts.kenteTop.imageSrc,
    price: sampleProducts.kenteTop.price,
    stockCount: 3, // low stock
  },
  {
    id: "amas-fashion-kente-tunic",
    name: sampleProducts.kenteTunic.name,
    businessName: sampleStore.name,
    category: "Fashion",
    town: "Accra",
    imageSrc: sampleProducts.kenteTunic.imageSrc,
    price: sampleProducts.kenteTunic.price,
    stockCount: 0, // out of stock
  },
  {
    id: "amas-fashion-adinkra-earrings",
    name: sampleProducts.adinkraEarrings.name,
    businessName: sampleStore.name,
    category: "Fashion",
    town: "Accra",
    imageSrc: sampleProducts.adinkraEarrings.imageSrc,
    price: sampleProducts.adinkraEarrings.price,
    stockCount: 12,
  },

  // Other businesses: no photos yet (R10).
  {
    id: "amas-kitchen-jollof-rice-party-pack",
    name: "Jollof Rice Party Pack",
    businessName: "Ama's Kitchen",
    category: "Food & Drinks",
    town: "Kumasi",
    price: 180,
    // Stock not tracked: no availability label.
  },
  {
    id: "adjoas-studio-shea-butter-body-cream",
    name: "Shea Butter Body Cream",
    businessName: "Adjoa's Natural Hair & Beauty Studio",
    category: "Beauty",
    town: "Takoradi",
    price: 65,
    stockCount: 5, // low stock
  },
  {
    id: "kojos-gadgets-wireless-earbuds",
    name: "Wireless Earbuds",
    businessName: "Kojo's Gadgets",
    category: "Electronics",
    town: "Tamale",
    price: 350,
    stockCount: 9,
  },
  {
    id: "hood-hub-smock-shirt",
    name: "Smock Shirt",
    businessName: "Hood Hub",
    category: "Fashion",
    town: "Accra",
    price: 220,
    stockCount: 2, // low stock
  },
  {
    id: "bolga-weavers-market-basket",
    name: "Handwoven Bolga Market Basket with Leather Handles",
    businessName: "Bolga Weavers",
    category: "Arts & Crafts",
    town: "Bolgatanga",
    price: 185,
    // Stock not tracked: no availability label.
  },
  {
    id: "bolga-weavers-woven-fan",
    name: "Woven Fan",
    businessName: "Bolga Weavers",
    category: "Arts & Crafts",
    town: "Bolgatanga",
    price: 45,
    stockCount: 30,
  },
];
