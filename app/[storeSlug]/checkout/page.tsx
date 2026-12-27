import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import type { StoreCheckoutProps } from "@/components/checkout/useCheckout";
import { ArtisanCheckout } from "@/components/store-website/artisan/ArtisanCheckout";
import { BeautyCheckout } from "@/components/store-website/beauty/BeautyCheckout";
import { BoutiqueCheckout } from "@/components/store-website/boutique/BoutiqueCheckout";
import { FragranceCheckout } from "@/components/store-website/fragrance/FragranceCheckout";
import { FreshCheckout } from "@/components/store-website/fresh/FreshCheckout";
import { StoreDesignSwitch } from "@/components/store-website/StoreDesignSwitch";
import { TechCheckout } from "@/components/store-website/tech/TechCheckout";
import { Spinner } from "@/components/ui/Spinner";
import { buyNowItem, optionsByProduct } from "@/lib/checkout";
import { productSlugsOfKind } from "@/lib/store-catalog";
import { websiteFor } from "@/lib/store-website";
import {
  cartShop,
  findStorefront,
  findStorefrontProduct,
  sampleStorefronts,
  storefrontCartHref,
  storefrontProductHref,
  storefrontProducts,
} from "@/lib/storefront";
import type { StorefrontStore } from "@/lib/types";

// A store's own checkout, inside its website (17.35), in the store's design:
//
//   /abenasnaturals/checkout                      everything in the store's bag
//   /abenasnaturals/checkout?product=...          "Buy now": only this product
//                           &option=...&quantity=...
//
// Every design has a checkout of its own. The marketplace has /checkout.

type StoreCheckoutPageProps = PageProps<"/[storeSlug]/checkout">;

export const metadata: Metadata = {
  title: "Checkout",
  description: "Complete your details to send your order on WhatsApp.",
  robots: { index: false },
};

export function generateStaticParams() {
  return sampleStorefronts.map((store) => ({ storeSlug: store.slug }));
}

export default function StoreCheckoutPage(props: StoreCheckoutPageProps) {
  return (
    <Suspense
      fallback={
        <div className="flex justify-center py-32">
          <Spinner label="Loading your order" />
        </div>
      }
    >
      <StoreCheckout {...props} />
    </Suspense>
  );
}

async function StoreCheckout({ params, searchParams }: StoreCheckoutPageProps) {
  const { storeSlug } = await params;
  const store = findStorefront(storeSlug);
  if (store === undefined) {
    notFound();
  }

  const productOptions = optionsByProduct(store.slug, storefrontProducts(store));
  const electronics = productSlugsOfKind(store, "Electronics");
  const { product: productSlug, option, quantity } = await searchParams;

  if (typeof productSlug !== "string") {
    return (
      <CheckoutInDesign
        store={store}
        shop={cartShop(store)}
        productOptions={productOptions}
        electronics={electronics}
        back={{ label: "Back to shopping bag", href: storefrontCartHref(store) }}
      />
    );
  }

  const product = findStorefrontProduct(store, productSlug);
  if (product === undefined) {
    notFound();
  }

  // An option that is sold out, or missing: it is chosen on the product's page.
  const productHref = storefrontProductHref(store, product.slug);
  const optionName = typeof option === "string" ? option : "";
  const item = buyNowItem(product, optionName, Number(quantity));
  if (item === undefined) {
    redirect(productHref);
  }

  return (
    <CheckoutInDesign
      store={store}
      shop={cartShop(store)}
      productOptions={productOptions}
      electronics={electronics}
      buyNow={item}
      back={{ label: "Back to product", href: productHref }}
    />
  );
}

/** The checkout in the design the vendor chose. */
function CheckoutInDesign({ store, ...checkout }: StoreCheckoutProps & { store: StorefrontStore }) {
  return (
    <StoreDesignSwitch
      storeSlug={store.slug}
      builtTemplateId={websiteFor(store).templateId}
      beauty={<BeautyCheckout {...checkout} />}
      boutique={<BoutiqueCheckout {...checkout} />}
      fragrance={<FragranceCheckout {...checkout} />}
      fresh={<FreshCheckout {...checkout} />}
      tech={<TechCheckout {...checkout} />}
    >
      <ArtisanCheckout {...checkout} />
    </StoreDesignSwitch>
  );
}
