"use client";

import { CartPageAssembly } from "@/components/cart/CartPageAssembly";
import { BeautyBag } from "@/components/store-website/beauty/BeautyBag";
import { useStoreTemplate } from "@/components/store-website/useStoreTemplate";
import type {
  StorefrontStore,
  StoreProductCard,
  StoreTemplateId,
  StoreWebsite,
  VendorProduct,
} from "@/lib/types";

// A store's cart page in the store's design: Beauty has a shopping bag of its
// own that leads to the store's checkout (17.35), the other designs share
// CartPageAssembly.
//
// Client Component: the vendor may have saved another design in this browser.

type StoreCartViewProps = {
  store: StorefrontStore;
  products: VendorProduct[];
  /** The same products as cards. */
  cards: StoreProductCard[];
  /** The design the page was built with (websiteFor). */
  builtTemplateId: StoreTemplateId;
  businessType: StoreWebsite["businessType"];
};

export function StoreCartView({
  store,
  products,
  cards,
  builtTemplateId,
  businessType,
}: StoreCartViewProps) {
  const templateId = useStoreTemplate(store.slug, builtTemplateId);

  if (templateId === "beauty") {
    return (
      <BeautyBag store={store} businessType={businessType} products={products} cards={cards} />
    );
  }
  return <CartPageAssembly store={store} products={products} />;
}
