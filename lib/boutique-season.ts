import type { ProductDetail, VendorProduct } from "@/lib/types";

// SAMPLE DATA: the new season at Ama's Fashion, the store with the Boutique
// design. Vendors add their own products in the dashboard.

const clothingSizes = ["S", "M", "L", "XL"];
const shoeSizes = ["40", "41", "42", "43", "44"];


type SeasonPiece = {
  /** Its page's address, and the name of its photo. */
  slug: string;
  name: string;
  category: string;
  type: string;
  description: string;
  colour: string;
  price: number;
  discountPrice?: number;
  /** Left out for a bag, which has none to choose. */
  sizes?: string[];
};

const newArrivals: SeasonPiece[] = [
  {
    slug: "baggy-denim-jeans",
    name: "Baggy Denim Jeans",
    category: "Streetwear",
    type: "Trousers & Skirts",
    description: "Relaxed blue denim with a generous straight leg and a soft wash.",
    colour: "Denim",
    price: 280,
    sizes: ["30", "32", "34", "36", "38"],
  },
  {
    slug: "oversized-tee",
    name: "Oversized Essential Tee",
    category: "Streetwear",
    type: "Tops & Shirts",
    description: "A heavyweight black cotton tee cut with a dropped shoulder.",
    colour: "Black",
    price: 160,
    sizes: clothingSizes,
  },
  {
    slug: "satin-cowl-dress",
    name: "Satin Cowl Dress",
    category: "Women",
    type: "Dresses",
    description: "Burgundy satin draped into a soft cowl neckline.",
    colour: "Burgundy",
    price: 420,
    sizes: clothingSizes,
  },
  {
    slug: "ankara-wrap-dress",
    name: "Ankara Wrap Dress",
    category: "Dresses",
    type: "Dresses",
    description: "A gold and burgundy wax print dress with a wrap waist and shaped sleeves.",
    colour: "Gold and burgundy",
    price: 360,
    sizes: clothingSizes,
  },
  {
    slug: "retro-sneakers",
    name: "Retro Sneakers",
    category: "Footwear",
    type: "Shoes",
    description: "Low cream sneakers finished with oxblood side stripes.",
    colour: "Cream and burgundy",
    price: 380,
    sizes: shoeSizes,
  },
  {
    slug: "leather-tote",
    name: "Leather Tote Bag",
    category: "Bags & Accessories",
    type: "Bags",
    description: "A structured cognac tote with long handles and a roomy interior.",
    colour: "Tan",
    price: 450,
  },
  {
    slug: "wide-leg-trousers",
    name: "Wide-Leg Trousers",
    category: "Women",
    type: "Trousers & Skirts",
    description: "Ivory pleated trousers with a high rise and a full-length leg.",
    colour: "Cream",
    price: 290,
    sizes: clothingSizes,
  },
];

const onOffer: SeasonPiece[] = [
  {
    slug: "textured-shirt",
    name: "Textured Shirt",
    category: "Men's Wear",
    type: "Tops & Shirts",
    description: "An open-collar sand shirt with a relaxed fit.",
    colour: "Cream",
    price: 300,
    discountPrice: 240,
    sizes: clothingSizes,
  },
  {
    slug: "satin-ruched-dress",
    name: "Satin Ruched Dress",
    category: "Women",
    type: "Dresses",
    description: "Deep green satin gathered through the waist.",
    colour: "Green",
    price: 420,
    discountPrice: 315,
    sizes: clothingSizes,
  },
  {
    slug: "ankara-shirt",
    name: "Ankara Shirt",
    category: "Men's Wear",
    type: "Tops & Shirts",
    description: "A short-sleeved camp shirt in yellow and purple wax print.",
    colour: "Yellow and purple",
    price: 300,
    discountPrice: 255,
    sizes: clothingSizes,
  },
  {
    slug: "casual-trainers",
    name: "Casual Trainers",
    category: "Footwear",
    type: "Shoes",
    description: "Cream low-top trainers with tonal panels and flat laces.",
    colour: "Cream",
    price: 400,
    discountPrice: 320,
    sizes: shoeSizes,
  },
  {
    slug: "mini-shoulder-bag",
    name: "Mini Shoulder Bag",
    category: "Bags & Accessories",
    type: "Bags",
    description: "A compact burgundy shoulder bag with an adjustable strap.",
    colour: "Burgundy",
    price: 300,
    discountPrice: 210,
  },
];

function toProduct({ slug, colour, sizes = [], ...piece }: SeasonPiece): VendorProduct {
  const details: ProductDetail[] = [{ name: "Colour", value: colour }];
  if (sizes.length === 0) {
    details.push({ name: "Size", value: "One size" });
  }

  return {
    ...piece,
    details,
    id: `prod-${slug}`,
    slug,
    kind: "Fashion",
    status: "published",
    availability: "in_stock",
    soldIn: "shop",
    images: [
      {
        id: `img-${slug}`,
        url: `/images/templates/boutique/${slug}.webp`,
        fileName: `${slug}.webp`,
        isPrimary: true,
      },
    ],
    optionGroups: sizes.length === 0 ? [] : [{ id: `opt-size-${slug}`, name: "Size", values: sizes }],
    variants: sizes.map((size) => ({
      id: `var-${slug}-${size}`,
      name: size,
      price: piece.discountPrice ?? piece.price,
      available: true,
    })),
    updatedAt: "2026-12-20T09:00:00Z",
  };
}

export const seasonProducts: VendorProduct[] = [...newArrivals, ...onOffer].map(toProduct);
