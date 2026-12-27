import type { Metadata } from "next";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";
import { CheckoutFrame } from "@/components/checkout/CheckoutFrame";
import { CheckoutHeading } from "@/components/checkout/CheckoutHeading";
import { optionsByProduct, type OptionsByProduct } from "@/lib/checkout";
import { cartPageHref } from "@/lib/marketplace";
import { cartShops, sampleStorefronts, storefrontProducts } from "@/lib/storefront";

// The marketplace's checkout, /checkout (17.28): everything in the cart,
// whichever shops it is from, ordered in one go. "Buy now" has a page of its
// own, /checkout/hoodhub?product=..., and a store's own website keeps its own
// cart page, /hoodhub/cart.
//
// Server Component: CheckoutForm runs in the browser, where the saved cart is.

export const metadata: Metadata = {
  title: "Checkout",
  description: "Complete your details to send your order on WhatsApp.",
  robots: { index: false },
};

/** What the options are called ("EU Shoe Size") for every shop's products. */
function everyShopsOptions(): OptionsByProduct {
  const options: OptionsByProduct = {};
  for (const store of sampleStorefronts) {
    Object.assign(options, optionsByProduct(store.slug, storefrontProducts(store)));
  }
  return options;
}

export default function CheckoutPage() {
  return (
    <CheckoutFrame back={{ label: "Back to shopping bag", href: cartPageHref }}>
      <CheckoutHeading />
      <CheckoutForm shops={cartShops()} productOptions={everyShopsOptions()} />
    </CheckoutFrame>
  );
}
