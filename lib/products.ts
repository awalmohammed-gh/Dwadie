import { seasonProducts } from "@/lib/boutique-season";
import { sampleProducts } from "@/lib/sample-store";
import type {
  VendorProduct,
  VendorProductAvailability,
  VendorProductOptionGroup,
  VendorProductStatus,
} from "@/lib/types";

export const productStatusLabels: Record<VendorProductStatus, string> = {
  published: "Published",
  draft: "Draft",
  archived: "Archived",
};

export const productAvailabilityLabels: Record<
  VendorProductAvailability,
  string
> = {
  in_stock: "In stock",
  out_of_stock: "Out of stock",
};

/** What a store's product addresses start with, e.g.
    "dwadie.co/amasfashion/products/". */
export function productAddressStart(storeLink: string): string {
  return `${storeLink}/products/`;
}

/** Turns a product name or typed slug into lowercase letters, numbers, and single hyphens. */
export function slugifyProduct(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
}

/** The product's page as shown under its address field (8.16). */
export function productAddress(storeLink: string, slug: string): string {
  return `${productAddressStart(storeLink)}${slugifyProduct(slug) || "your-product"}`;
}

/** Every combination of the options' values, e.g. "S / Red". */
export function optionCombinations(optionGroups: VendorProductOptionGroup[]): string[] {
  const groupsWithValues = optionGroups.filter(({ values }) => values.length > 0);
  if (groupsWithValues.length === 0) {
    return [];
  }

  let combinations: string[][] = [[]];
  for (const { values } of groupsWithValues) {
    combinations = combinations.flatMap((parts) => values.map((value) => [...parts, value]));
  }
  return combinations.map((parts) => parts.join(" / "));
}

/** Sample vendor products for Ama's Fashion. */
export const sampleVendorProducts: VendorProduct[] = [
  {
    id: "prod-ankara-dress",
    name: sampleProducts.ankaraDress.name,
    slug: "ankara-dress",
    description:
      "Tailored flared wrap dress crafted from 100% cotton Ghanaian wax-print Ankara fabric with adjustable waist tie and side pockets.",
    category: "Dresses",
    kind: "Fashion",
    type: "Dresses",
    details: [
      { name: "Material", value: "100% cotton Ankara wax print" },
      { name: "Colour", value: "Gold and brown" },
      { name: "Fit", value: "Regular" },
      { name: "Who it's for", value: "Women" },
      { name: "Care", value: "Hand wash in cold water" },
    ],
    sku: "AF-DRS-001",
    price: sampleProducts.ankaraDress.price,
    status: "published",
    availability: "in_stock",
    soldIn: "everywhere",
    images: [
      {
        id: "img-ankara-1",
        url: sampleProducts.ankaraDress.imageSrc,
        fileName: "product-ankara-dress.jpg",
        isPrimary: true,
      },
    ],
    optionGroups: [
      { id: "opt-size", name: "Size", values: ["S", "M", "L", "XL"] },
    ],
    variants: [
      { id: "var-s", name: "S", price: 248, available: true, stock: 6 },
      { id: "var-m", name: "M", price: 248, available: true, stock: 9 },
      { id: "var-l", name: "L", price: 248, available: true, stock: 4 },
      { id: "var-xl", name: "XL", price: 260, available: false, stock: 0 },
    ],
    updatedAt: "2026-12-25T10:20:00Z",
  },
  {
    id: "prod-kente-top",
    name: sampleProducts.kenteTop.name,
    slug: "kente-top",
    description:
      "Structured short-sleeve woven Kente blouse in gold and ebony geometric motifs. Pairs effortlessly with high-waisted skirts or trousers.",
    category: "Tops & Blouses",
    kind: "Fashion",
    type: "Tops & Shirts",
    details: [
      { name: "Material", value: "Woven Kente cloth" },
      { name: "Colour", value: "Gold and black" },
      { name: "Fit", value: "Regular" },
      { name: "Who it's for", value: "Women" },
      { name: "Care", value: "Dry clean only" },
    ],
    sku: "AF-TOP-001",
    price: sampleProducts.kenteTop.price,
    status: "published",
    availability: "in_stock",
    soldIn: "shop",
    images: [
      {
        id: "img-kente-top-1",
        url: sampleProducts.kenteTop.imageSrc,
        fileName: "product-kente-top.jpg",
        isPrimary: true,
      },
    ],
    optionGroups: [{ id: "opt-size-kt", name: "Size", values: ["S", "M", "L"] }],
    variants: [
      { id: "var-kt-s", name: "S", price: 158, available: true, stock: 5 },
      { id: "var-kt-m", name: "M", price: 158, available: true, stock: 8 },
      { id: "var-kt-l", name: "L", price: 158, available: true, stock: 3 },
    ],
    updatedAt: "2026-12-24T16:05:00Z",
  },
  {
    id: "prod-adinkra-earrings",
    name: sampleProducts.adinkraEarrings.name,
    slug: "adinkra-earrings",
    description:
      "Hand-hammered brass statement earrings finished in warm 18k gold plating. Lightweight for all-day comfort.",
    category: "Jewellery",
    kind: "Fashion",
    type: "Jewellery",
    details: [
      { name: "Material", value: "Brass with 18k gold plating" },
      { name: "Colour", value: "Gold" },
      { name: "Size", value: "One size" },
      { name: "Who it's for", value: "Women" },
      { name: "Care", value: "Keep dry and store in the pouch" },
    ],
    sku: "AF-JWL-001",
    price: sampleProducts.adinkraEarrings.price,
    discountPrice: 140,
    status: "published",
    availability: "in_stock",
    stock: 4,
    soldIn: "everywhere",
    images: [
      {
        id: "img-earrings-1",
        url: sampleProducts.adinkraEarrings.imageSrc,
        fileName: "product-gold-earrings.jpg",
        isPrimary: true,
      },
    ],
    optionGroups: [],
    variants: [],
    updatedAt: "2026-12-24T09:30:00Z",
  },
  {
    id: "prod-kente-tunic",
    name: sampleProducts.kenteTunic.name,
    slug: "kente-tunic",
    description:
      "Breathable forest-green linen tunic accented with a handwoven gold and burgundy Kente strip along the collar and placket.",
    category: "Men's Wear",
    kind: "Fashion",
    type: "Tops & Shirts",
    details: [
      { name: "Material", value: "Linen with a Kente strip" },
      { name: "Colour", value: "Green" },
      { name: "Fit", value: "Loose" },
      { name: "Who it's for", value: "Men" },
      { name: "Care", value: "Hand wash in cold water" },
    ],
    sku: "AF-MEN-001",
    price: sampleProducts.kenteTunic.price,
    status: "published",
    availability: "in_stock",
    soldIn: "everywhere",
    images: [
      {
        id: "img-tunic-1",
        url: sampleProducts.kenteTunic.imageSrc,
        fileName: "product-kente-tunic.jpg",
        isPrimary: true,
      },
    ],
    optionGroups: [
      { id: "opt-size-tu", name: "Size", values: ["M", "L", "XL"] },
    ],
    variants: [
      { id: "var-tu-m", name: "M", price: 310, available: true, stock: 3 },
      { id: "var-tu-l", name: "L", price: 310, available: true, stock: 5 },
      { id: "var-tu-xl", name: "XL", price: 325, available: true, stock: 2 },
    ],
    updatedAt: "2026-12-23T11:45:00Z",
  },
  {
    id: "prod-kente-handbag",
    name: "Kente Structured Tote",
    slug: "kente-structured-tote",
    description:
      "Handcrafted structured handbag in authentic Bonwire Kente cloth with full-grain black leather handles and inner zip pocket.",
    category: "Bags & Accessories",
    kind: "Fashion",
    type: "Bags",
    details: [
      { name: "Material", value: "Bonwire Kente cloth and leather" },
      { name: "Who it's for", value: "Women" },
    ],
    sku: "AF-BAG-001",
    price: 275,
    status: "draft",
    availability: "in_stock",
    stock: 8,
    soldIn: "everywhere",
    images: [
      {
        id: "img-bag-1",
        url: "/images/marketplace/prod-kente-handbag.jpg",
        fileName: "prod-kente-handbag.jpg",
        isPrimary: true,
      },
    ],
    optionGroups: [],
    variants: [],
    updatedAt: "2026-12-22T14:10:00Z",
  },
  {
    id: "prod-leather-sandals",
    name: "Cross-Strap Leather Sandals",
    slug: "cross-strap-leather-sandals",
    description:
      "Artisan-stitched tan leather flat sandals made in Kumasi with cushioned soles for everyday wear.",
    category: "Footwear",
    kind: "Fashion",
    type: "Shoes",
    details: [
      { name: "Material", value: "Tan leather" },
      { name: "Colour", value: "Tan" },
      { name: "Who it's for", value: "Women and men" },
    ],
    sku: "AF-SHO-001",
    price: 195,
    status: "published",
    availability: "out_of_stock",
    stock: 0,
    soldIn: "everywhere",
    images: [
      {
        id: "img-sandals-1",
        url: "/images/marketplace/prod-leather-sandals.jpg",
        fileName: "prod-leather-sandals.jpg",
        isPrimary: true,
      },
    ],
    optionGroups: [],
    variants: [],
    updatedAt: "2026-12-20T08:15:00Z",
  },
  {
    id: "prod-royal-kente-stole",
    name: "Royal Ceremonial Kente Stole",
    slug: "royal-ceremonial-kente-stole",
    description:
      "Double-weave ceremonial Kente sash woven in traditional gold, emerald, and black Ashanti patterns.",
    category: "Kente Collection",
    price: 420,
    status: "archived",
    availability: "out_of_stock",
    stock: 0,
    soldIn: "everywhere",
    images: [],
    optionGroups: [],
    variants: [],
    updatedAt: "2026-12-13T12:00:00Z",
  },
  ...seasonProducts,
];
