import type { Metadata } from "next";
import { MarketplaceClient } from "./_components/MarketplaceClient";

export const metadata: Metadata = {
  title: "Dwadie — Discover Ghanaian Shops & Products",
  description:
    "Shop fashion, food, crafts, beauty, electronics, and groceries from trusted local Ghanaian businesses on Dwadie and order directly on WhatsApp.",
};

export default function HomePage() {
  return <MarketplaceClient />;
}
