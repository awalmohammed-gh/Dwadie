import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArtisanOrder } from "@/components/store-website/artisan/ArtisanOrder";
import { BeautyOrder } from "@/components/store-website/beauty/BeautyOrder";
import { BoutiqueOrder } from "@/components/store-website/boutique/BoutiqueOrder";
import { FragranceOrder } from "@/components/store-website/fragrance/FragranceOrder";
import { FreshOrder } from "@/components/store-website/fresh/FreshOrder";
import { StoreDesignSwitch } from "@/components/store-website/StoreDesignSwitch";
import { TechOrder } from "@/components/store-website/tech/TechOrder";
import { websiteFor } from "@/lib/store-website";
import { cartShop, findStorefront, sampleStorefronts } from "@/lib/storefront";

// The order a shopper has just sent from a store's checkout, for example
// /scentatelier/order (17.39), in the store's own design (18.4). An order sent
// from the marketplace has /order.
//
// Server Component: it finds the store. The order itself is only in the
// shopper's browser (lib/order-request-store.ts).

export const metadata: Metadata = {
  title: "Your order",
  robots: { index: false },
};

export function generateStaticParams() {
  return sampleStorefronts.map((store) => ({ storeSlug: store.slug }));
}

export default async function StoreOrderPage({ params }: PageProps<"/[storeSlug]/order">) {
  const { storeSlug } = await params;
  const store = findStorefront(storeSlug);

  if (store === undefined) {
    notFound();
  }

  const shop = cartShop(store);

  return (
    <StoreDesignSwitch
      storeSlug={store.slug}
      builtTemplateId={websiteFor(store).templateId}
      beauty={<BeautyOrder shop={shop} />}
      boutique={<BoutiqueOrder shop={shop} />}
      fragrance={<FragranceOrder shop={shop} />}
      fresh={<FreshOrder shop={shop} />}
      tech={<TechOrder shop={shop} />}
    >
      <ArtisanOrder shop={shop} />
    </StoreDesignSwitch>
  );
}
