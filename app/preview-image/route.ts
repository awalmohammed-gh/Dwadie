import { drawPreview } from "@/lib/draw-preview";
import { defaultPrimaryColour } from "@/lib/store-colours";

// The picture shown when one of Dwadie's own pages is shared (17.20).

export async function GET() {
  return drawPreview({
    photoSrc: "/images/marketplace/hero-banner.jpg",
    colour: defaultPrimaryColour,
    title: "Shop Ghanaian businesses",
    text: "Fashion, food, crafts, beauty and more, all in one place.",
    action: "Order on WhatsApp",
  });
}
