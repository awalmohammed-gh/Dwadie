import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { StorePageTitle } from "@/components/store-website/StorePageTitle";
import { StoreWishlistView } from "@/components/store-website/StoreWishlistView";
import { sectionSpacing } from "@/components/store-website/storeWebsiteStyles";
import { layoutStyleFor } from "@/lib/store-business-types";
import { storeProductCards } from "@/lib/store-catalog";
import { storeShopHref, websiteFor } from "@/lib/store-website";
import { findStorefront, storefrontHref } from "@/lib/storefront";

// A store's wishlist page, for example /amasfashion/wishlist (16.28, VS6):
// the products the shopper saved with the heart on this store's site.
// The header's heart opens it.
//
// Search engines are asked not to list it: it is different for every
// shopper.
//
// Server Component: it hands the store's products to the wishlist part,
// which picks the saved ones in the browser.

export const metadata: Metadata = {
  title: "Wishlist",
  robots: { index: false },
};

export default async function StoreWishlistPage({ params }: PageProps<"/[storeSlug]/wishlist">) {
  const { storeSlug } = await params;
  const store = findStorefront(storeSlug);

  if (store === undefined) {
    notFound();
  }

  const website = websiteFor(store);

  return (
    <>
      <StorePageTitle
        title="Wishlist"
        breadcrumbItems={[{ label: "Home", href: storefrontHref(store) }]}
        description="Products you saved from this shop."
      />

      <StoreContainer className={sectionSpacing}>
        <StoreWishlistView
          storeSlug={store.slug}
          cards={storeProductCards(store)}
          shopHref={storeShopHref(store)}
          layoutStyle={layoutStyleFor(website.businessType)}
          templateId={website.templateId}
        />
      </StoreContainer>
    </>
  );
}
