"use client";

// The marketplace's full cart page, /cart (rebuilt in 17.27): everything the
// shopper has added, shop by shop, beside a summary.
//
//   one shop        its checkout button is in the summary
//   several shops   a checkout button under each shop's items, because each
//                   shop gets its own order; the summary adds them up
//
// Phones and tablets have one column, the summary last. From 1024px the
// summary is on the right and stays in view.
//
// Client Component: the saved carts are in the shopper's browser.

import { useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { MarketplaceCategoryBar } from "@/app/_components/MarketplaceCategoryBar";
import { MarketplaceFooter } from "@/app/_components/MarketplaceFooter";
import { MarketplaceHeader } from "@/app/_components/MarketplaceHeader";
import { useAllCarts, useCartRestored, type AllCarts } from "@/components/cart/useCart";
import { PageContainer } from "@/components/layout/PageContainer";
import {
  CartCheckoutLink,
  CartItemRow,
  CartShopHeading,
  EmptyMarketplaceCart,
  cartOutlineButton,
  itemCountText,
} from "@/components/marketplace/MarketplaceCartParts";
import { Spinner } from "@/components/ui/Spinner";
import { formatCedis } from "@/lib/format-price";
import { allOfGhana } from "@/lib/locations";
import { marketplaceCategoryHref, marketplacePageHref } from "@/lib/marketplace";
import type { CartShop } from "@/lib/types";

type CartViewProps = {
  /** Every store (cartShops). */
  shops: CartShop[];
};

// ── Styles ───────────────────────────────────────────────────

const layoutStyles =
  "mt-6 grid grid-cols-1 gap-5 lg:mt-8 lg:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)] lg:items-start lg:gap-8";

// White boxes on the page's warm off-white.
const cardStyles = "rounded-2xl border border-border bg-surface px-4 sm:px-6";
const shopFooterStyles =
  "flex flex-col gap-3 border-t border-border py-4 sm:flex-row sm:items-center sm:justify-between";

// 160px from the top: clear of the sticky header.
const summaryStyles = `${cardStyles} py-5 sm:py-6 lg:sticky lg:top-40`;

const rowStyles = "flex items-baseline justify-between gap-4";

const clearStyles =
  "inline-flex min-h-11 items-center rounded-sm text-sm font-semibold text-muted-foreground " +
  "underline underline-offset-4 hover:text-error";

export function CartView({ shops }: CartViewProps) {
  const router = useRouter();
  const cart = useAllCarts(shops);
  const cartIsRead = useCartRestored();
  const [location, setLocation] = useState<string>(allOfGhana);
  const headingRef = useRef<HTMLHeadingElement>(null);

  // What screen readers are told after a removal.
  const [announcement, setAnnouncement] = useState("");

  const { shopCarts } = cart;
  const hasSeveralShops = shopCarts.length > 1;

  // The button is gone with its item, so the keyboard moves to the heading
  // instead of being lost.
  function announce(message: string) {
    setAnnouncement(message);
    headingRef.current?.focus({ preventScroll: true });
  }

  function clearCart() {
    cart.clearAll();
    announce("Your cart is now empty.");
  }

  // This page already is the cart, so "Cart" in the header goes to its top.
  function goToTop() {
    window.scrollTo({ top: 0 });
    headingRef.current?.focus({ preventScroll: true });
  }

  let content: ReactNode;
  if (!cartIsRead) {
    content = (
      <div className="flex justify-center py-20">
        <Spinner label="Loading your cart" />
      </div>
    );
  } else if (shopCarts.length === 0) {
    content = (
      <div className={`mt-6 ${cardStyles}`}>
        <EmptyMarketplaceCart />
      </div>
    );
  } else {
    content = (
      <div className={layoutStyles}>
        <div className="min-w-0 space-y-5">
          {shopCarts.map((shopCart) => (
            <section key={shopCart.shop.slug} aria-label={`Items from ${shopCart.shop.name}`} className={`pt-5 ${cardStyles}`}>
              <CartShopHeading shopCart={shopCart} />
              <ul role="list" className="mt-1 divide-y divide-border">
                {shopCart.items.map((item) => (
                  <CartItemRow
                    key={item.id}
                    shop={shopCart.shop}
                    item={item}
                    large
                    onRemoved={(name) => announce(`Removed ${name} from your cart.`)}
                  />
                ))}
              </ul>
              {hasSeveralShops && (
                <div className={shopFooterStyles}>
                  <p className={`${rowStyles} text-sm text-muted-foreground`}>
                    Subtotal
                    <strong className="font-heading text-lg text-foreground">{formatCedis(shopCart.subtotal)}</strong>
                  </p>
                  <CartCheckoutLink shop={shopCart.shop} />
                </div>
              )}
            </section>
          ))}
          <button type="button" onClick={clearCart} className={clearStyles}>Clear cart</button>
        </div>

        <CartSummary cart={cart} />
      </div>
    );
  }

  return (
    <div className="flex min-h-full flex-col bg-[#fbfbf8]">
      <MarketplaceHeader
        selectedLocation={location}
        onLocationChange={setLocation}
        bagCount={cart.itemCount}
        onOpenBag={goToTop}
      >
        <MarketplaceCategoryBar
          selectedCategory="All"
          onSelectCategory={(category) => router.push(marketplaceCategoryHref(category))}
        />
      </MarketplaceHeader>

      <main className="flex-1">
        <PageContainer className="pt-7 pb-14 lg:pt-10 lg:pb-20">
          <h1
            ref={headingRef}
            tabIndex={-1}
            className="font-heading text-[1.75rem] leading-tight font-extrabold tracking-tight focus:outline-none lg:text-[2.25rem]"
          >
            Your cart
          </h1>
          {shopCarts.length > 0 && (
            <p className="mt-1 text-[15px] text-muted-foreground">
              {itemCountText(cart.itemCount)} from{" "}
              {hasSeveralShops ? `${shopCarts.length} shops` : shopCarts[0]?.shop.name}
            </p>
          )}

          {content}

          {/* Always on the page, so screen readers read each new message. */}
          <p role="status" className="sr-only">{announcement}</p>
        </PageContainer>
      </main>

      <MarketplaceFooter />
    </div>
  );
}

function CartSummary({ cart }: { cart: AllCarts }) {
  const { shopCarts, total } = cart;
  const onlyShop = shopCarts.length === 1 ? shopCarts[0]?.shop : undefined;

  return (
    <section aria-labelledby="cart-summary-title" className={summaryStyles}>
      <h2 id="cart-summary-title" className="font-heading text-xl font-extrabold tracking-tight">
        Summary
      </h2>

      <dl className="mt-4 space-y-3 border-t border-border pt-4 text-[15px]">
        {shopCarts.map(({ shop, subtotal }) => (
          <div key={shop.slug} className={rowStyles}>
            <dt className="min-w-0">{shop.name}</dt>
            <dd className="whitespace-nowrap">{formatCedis(subtotal)}</dd>
          </div>
        ))}
        <div className={rowStyles}>
          <dt>Delivery</dt>
          <dd className="text-right text-muted-foreground">Confirmed by seller</dd>
        </div>
      </dl>

      <p className={`mt-4 border-t border-border pt-4 font-heading text-lg font-extrabold ${rowStyles}`}>
        <span>Items total</span>
        <span className="text-2xl tracking-tight whitespace-nowrap text-forest">{formatCedis(total)}</span>
      </p>

      {onlyShop === undefined && (
        <p className="mt-4 rounded-xl bg-sand px-4 py-3 text-sm leading-relaxed">
          Check out with each shop on its own. Every shop gets its own order on WhatsApp.
        </p>
      )}

      <div className="mt-5 grid gap-3">
        {onlyShop !== undefined && <CartCheckoutLink shop={onlyShop} />}
        <Link href={marketplacePageHref} className={cartOutlineButton}>Continue shopping</Link>
      </div>

      <p className="mt-4 flex items-start gap-2 text-[13px] leading-5 text-muted-foreground">
        <ShieldCheck aria-hidden="true" className="size-5 shrink-0 text-forest" />
        You pay the seller directly. Dwadie doesn&apos;t take payments.
      </p>
    </section>
  );
}
