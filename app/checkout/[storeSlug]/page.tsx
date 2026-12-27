import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { PackageX } from "lucide-react";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";
import { CheckoutFrame } from "@/components/checkout/CheckoutFrame";
import { CheckoutHeading } from "@/components/checkout/CheckoutHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EmptyState } from "@/components/ui/EmptyState";
import { Spinner } from "@/components/ui/Spinner";
import { buyNowItem, optionsByProduct } from "@/lib/checkout";
import { cartPageHref, checkoutPageHref } from "@/lib/marketplace";
import {
  cartShop,
  findStorefront,
  findStorefrontProduct,
  sampleStorefronts,
} from "@/lib/storefront";
import type { StorefrontStore } from "@/lib/types";

// "Buy now" (17.26, to the owner's design): a checkout with one product only.
// The cart stays as it is.
//
//   /checkout/hoodhub?product=...&option=...&quantity=...
//
// Without a product it goes to the cart's checkout, /checkout (17.28).

type BuyNowPageProps = PageProps<"/checkout/[storeSlug]">;

export const metadata: Metadata = {
  title: "Checkout",
  description: "Complete your details to send your order on WhatsApp.",
  robots: { index: false },
};

export function generateStaticParams() {
  return sampleStorefronts.map((store) => ({ storeSlug: store.slug }));
}

export default function BuyNowPage({ params, searchParams }: BuyNowPageProps) {
  return (
    <Suspense
      fallback={
        <CheckoutFrame back={{ label: "Back to shopping bag", href: cartPageHref }}>
          <CheckoutHeading />
          <div className="flex justify-center py-24">
            <Spinner label="Loading your order" />
          </div>
        </CheckoutFrame>
      }
    >
      <BuyNowContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}

async function BuyNowContent({ params, searchParams }: BuyNowPageProps) {
  const { storeSlug } = await params;
  const store = findStorefront(storeSlug);
  if (store === undefined) {
    notFound();
  }

  const { product: productSlug, option, quantity } = await searchParams;
  if (typeof productSlug !== "string") {
    redirect(checkoutPageHref);
  }

  return (
    <BuyNowCheckout
      store={store}
      productSlug={productSlug}
      optionName={typeof option === "string" ? option : ""}
      quantity={Number(quantity)}
    />
  );
}

type BuyNowCheckoutProps = {
  store: StorefrontStore;
  productSlug: string;
  optionName: string;
  quantity: number;
};

function BuyNowCheckout({ store, productSlug, optionName, quantity }: BuyNowCheckoutProps) {
  const product = findStorefrontProduct(store, productSlug);
  if (product === undefined) {
    notFound();
  }

  const productHref = `/marketplace/${store.slug}/${product.slug}`;
  const item = buyNowItem(product, optionName, quantity);

  return (
    <CheckoutFrame back={{ label: "Back to product", href: productHref }}>
      <CheckoutHeading />
      {item !== undefined && (
        <CheckoutForm
          shops={[cartShop(store)]}
          productOptions={optionsByProduct(store.slug, [product])}
          buyNow={item}
        />
      )}
      {item === undefined && (
        <EmptyState
          icon={<PackageX />}
          title={`${product.name} can't be ordered like this`}
          description="This option may be sold out. Choose another one on the product's page."
          action={<ButtonLink href={productHref}>Back to {product.name}</ButtonLink>}
        />
      )}
    </CheckoutFrame>
  );
}
