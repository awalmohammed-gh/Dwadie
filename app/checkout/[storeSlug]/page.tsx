import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";
import { CheckoutFrame } from "@/components/checkout/CheckoutFrame";
import { Spinner } from "@/components/ui/Spinner";
import { buyNowItem, optionsByProduct } from "@/lib/checkout";
import { checkoutPageHref } from "@/lib/marketplace";
import {
  cartShop,
  findStorefront,
  findMarketplaceProduct,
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

const backButtonStyles =
  "inline-flex min-h-12 items-center justify-center rounded-md bg-forest px-5 py-2.5 " +
  "text-[15px] font-semibold text-surface transition-colors hover:bg-primary-hover";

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
        <CheckoutFrame>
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
  const product = findMarketplaceProduct(store, productSlug);
  if (product === undefined) {
    notFound();
  }

  const productHref = `/marketplace/${store.slug}/${product.slug}`;
  const item = buyNowItem(product, optionName, quantity);

  return (
    <CheckoutFrame>
      {item !== undefined && (
        <CheckoutForm
          shops={[cartShop(store)]}
          productOptions={optionsByProduct(store.slug, [product])}
          buyNow={item}
          changeOrder={{ label: "Change this item", href: productHref }}
        />
      )}
      {item === undefined && (
        <div className="py-8 sm:py-10">
          <h2 className="font-heading text-lg font-semibold">{product.name} can&apos;t be ordered like this</h2>
          <p className="mt-1.5 mb-5 text-[15px] text-muted-foreground">
            This option may be sold out. Choose another one on the product&apos;s page.
          </p>
          <Link href={productHref} className={backButtonStyles}>Back to {product.name}</Link>
        </div>
      )}
    </CheckoutFrame>
  );
}
