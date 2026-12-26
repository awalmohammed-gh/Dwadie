import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PackageX } from "lucide-react";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";
import { CheckoutFrame } from "@/components/checkout/CheckoutFrame";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EmptyState } from "@/components/ui/EmptyState";
import { Spinner } from "@/components/ui/Spinner";
import { buyNowItem } from "@/lib/checkout";
import {
  findStorefront,
  findStorefrontProduct,
  sampleStorefronts,
  storefrontProducts,
} from "@/lib/storefront";
import type { StorefrontStore } from "@/lib/types";

// The marketplace's checkout for one shop (17.26, to the owner's design):
//
//   /checkout/hoodhub                          everything in the bag from it
//   /checkout/hoodhub?product=...&option=...   "Buy now": that product only
//
// One shop at a time, because each shop gets its own WhatsApp order. A
// store's own website keeps its own cart page, /hoodhub/cart.

type CheckoutPageProps = PageProps<"/checkout/[storeSlug]">;

export const metadata: Metadata = {
  title: "Checkout",
  description: "Complete your details to send your order to the seller on WhatsApp.",
  robots: { index: false },
};

export function generateStaticParams() {
  return sampleStorefronts.map((store) => ({ storeSlug: store.slug }));
}

const backToBag = { label: "Back to shopping bag", href: "/cart" };

export default function CheckoutPage({ params, searchParams }: CheckoutPageProps) {
  return (
    <Suspense
      fallback={
        <CheckoutFrame back={backToBag}>
          <CheckoutHeading />
          <div className="flex justify-center py-24">
            <Spinner label="Loading your order" />
          </div>
        </CheckoutFrame>
      }
    >
      <CheckoutContent params={params} searchParams={searchParams} />
    </Suspense>
  );
}

function CheckoutHeading() {
  return (
    <>
      <h1 className="font-heading text-[2rem] leading-tight font-extrabold tracking-tight lg:text-[2.75rem]">
        Checkout
      </h1>
      <p className="mt-1 text-[15px] text-muted-foreground lg:text-lg">
        Complete your details to send your order to the seller on WhatsApp.
      </p>
    </>
  );
}

async function CheckoutContent({ params, searchParams }: CheckoutPageProps) {
  const { storeSlug } = await params;
  const store = findStorefront(storeSlug);
  if (store === undefined) {
    notFound();
  }

  const { product: productSlug, option, quantity } = await searchParams;
  if (typeof productSlug === "string") {
    return (
      <BuyNowCheckout
        store={store}
        productSlug={productSlug}
        optionName={typeof option === "string" ? option : ""}
        quantity={Number(quantity)}
      />
    );
  }

  return (
    <CheckoutFrame back={backToBag}>
      <CheckoutHeading />
      <CheckoutForm store={store} products={storefrontProducts(store)} />
    </CheckoutFrame>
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
      {item !== undefined && <CheckoutForm store={store} products={[product]} buyNow={item} />}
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
