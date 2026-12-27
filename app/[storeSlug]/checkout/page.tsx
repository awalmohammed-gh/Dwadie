import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { BeautyCheckout } from "@/components/store-website/beauty/BeautyCheckout";
import { Spinner } from "@/components/ui/Spinner";
import { buyNowItem, optionsByProduct } from "@/lib/checkout";
import {
  cartShop,
  findStorefront,
  findStorefrontProduct,
  sampleStorefronts,
  storefrontCartHref,
  storefrontProductHref,
  storefrontProducts,
} from "@/lib/storefront";

// A store's own checkout, inside its website (17.35), to the owner's design:
//
//   /abenasnaturals/checkout                      everything in the store's bag
//   /abenasnaturals/checkout?product=...          "Buy now": only this product
//                           &option=...&quantity=...
//
// Only the Beauty design links to it. The other designs send the order from
// their cart page, and the marketplace has /checkout.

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
  const { product: productSlug, option, quantity } = await searchParams;

  if (typeof productSlug !== "string") {
    return (
      <BeautyCheckout
        shop={cartShop(store)}
        productOptions={productOptions}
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
    <BeautyCheckout
      shop={cartShop(store)}
      productOptions={productOptions}
      buyNow={item}
      back={{ label: "Back to product", href: productHref }}
    />
  );
}
