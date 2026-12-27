import type { MetadataRoute } from "next";
import { forestColour } from "@/lib/app-colours";

// What a phone needs to put Dwadie on its home screen and open it as an app
// (17.53): full screen, without the browser's address bar.
//
// The icons are the header's bag on dark green. A "maskable" one leaves room
// around the bag, as Android cuts it to the phone's own shape.

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Dwadie",
    short_name: "Dwadie",
    description: "Shop from Ghanaian businesses in one place, and order from them directly on WhatsApp.",
    lang: "en",
    start_url: "/",
    display: "standalone",
    background_color: forestColour,
    theme_color: forestColour,
    categories: ["shopping"],
    icons: [
      { src: "/images/app/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/images/app/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/images/app/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
