"use client";

import { CartPageAssembly } from "@/components/cart/CartPageAssembly";
import { BeautyBag } from "@/components/store-website/beauty/BeautyBag";
import { TechCart } from "@/components/store-website/tech/TechCart";
import { useStoreTemplate } from "@/components/store-website/useStoreTemplate";
import type {
  StorefrontStore,
  StoreProductCard,
  StoreTemplateId,
  StoreWebsite,
  VendorProduct,
} from "@/lib/types";

// A store's cart page in the store's design: Beauty and Fragrance have a
// shopping bag (17.35) and Tech a cart of its own (19.1). The other designs
// share CartPageAssembly. All lead to the store's own checkout (17.41).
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

  if (templateId === "beauty" || templateId === "fragrance") {
    return (
      <BeautyBag
        store={store}
        templateId={templateId}
        businessType={businessType}
        products={products}
        cards={cards}
      />
    );
  }
  if (templateId === "tech") {
    return (
      <TechCart store={store} businessType={businessType} products={products} cards={cards} />
    );
  }
  return (
    <CartPageAssembly
      store={store}
      products={products}
      place={templateId === "boutique" ? "bag" : "cart"}
    />
  );
}
