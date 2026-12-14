"use client";

import { useRef, useState, type ReactNode } from "react";
import { CartItem } from "@/components/cart/CartItem";
import { CartItemList } from "@/components/cart/CartItemList";
import { CartSummary } from "@/components/cart/CartSummary";
import { CheckoutDisclaimer } from "@/components/cart/CheckoutDisclaimer";
import { CustomerNameField } from "@/components/cart/CustomerNameField";
import { CustomerNotes } from "@/components/cart/CustomerNotes";
import { DeliveryAreaField } from "@/components/cart/DeliveryAreaField";
import { EmptyCart } from "@/components/cart/EmptyCart";
import { useCart, useCartRestored } from "@/components/cart/useCart";
import { WhatsAppCheckoutButton } from "@/components/cart/WhatsAppCheckoutButton";
import { PageContainer } from "@/components/layout/PageContainer";
import { StoreFooter } from "@/components/storefront/StoreFooter";
import { StoreNavbar } from "@/components/storefront/StoreNavbar";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Spinner } from "@/components/ui/Spinner";
import {
  cartOptionText,
  storefrontHref,
  storefrontProductHref,
} from "@/lib/storefront";
import { buildOrderMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import type { CheckoutDetails, StorefrontStore, VendorProduct } from "@/lib/types";

// A store's cart page, e.g. /amasfashion/cart (11.23, CA2): the approved
// cart parts in order, and nothing new.
//
//   StoreNavbar      the store's header, its cart count included (10.3)
//   Breadcrumbs      the store, then "Cart"
//   "Your cart"      the page's heading
//   then one of:
//     waiting        a spinner, while the saved cart is read (11.21)
//     EmptyCart      nothing in the cart (11.22)
//     the cart       the items (11.10) beside the summary from 1024px:
//                    totals (11.13), the shopper's details (11.14 to
//                    11.16), the WhatsApp button (11.19) and the note
//                    under it (11.20)
//   StoreFooter      (10.27)
//
// Only this store's items are here (CA1). The WhatsApp link is rebuilt as
// the shopper types, so it always carries the latest cart and details.
// Sending doesn't empty the cart (CA5): the shopper can come back to it.
//
// Client Component: it reads the cart and keeps what the shopper types.

type CartPageAssemblyProps = {
  store: StorefrontStore;
  /** The store's visible products, to link items to their pages and name
      their options (storefrontProducts). */
  products: VendorProduct[];
};

// ── Styles ───────────────────────────────────────────────────

// 16px above the breadcrumbs, 16px under them.
const breadcrumbSpacing = "pt-4 pb-4";

// "Your cart": 24px, 28px from 640px. No outline when the page moves the
// focus here after a removal: it isn't something to click.
const headingStyles =
  "font-heading text-2xl font-bold text-foreground sm:text-[1.75rem] focus:outline-none";

// The spinner while the saved cart is read: centred, 64px of space.
const waitingStyles = "flex justify-center py-16";

// The items and the summary: stacked, side by side from 1024px with the
// summary 384px wide, 32px apart, their tops lined up.
const cartLayout =
  "mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_24rem] lg:items-start";

// From 1024px the summary stays in view while the items scroll, below the
// 68px navbar.
const summaryPosition = "lg:sticky lg:top-24";

// The shopper's details: a small heading, then the fields 16px apart.
const detailsHeading = "text-base font-semibold text-foreground";
const detailsNote = "mt-1 text-[13px] text-muted-foreground";
const fieldsStyles = "mt-4 flex flex-col gap-4";

// The WhatsApp button 24px under the fields, the note 12px under it.
const checkoutSpacing = "mt-6";
const disclaimerSpacing = "mt-3";

// Under the items: "Continue shopping" and "Clear cart", side by side.
const listActions = "mt-4 flex flex-wrap items-center justify-between gap-3";

// 64px between the page and the footer.
const footerSpacing = "mt-16";

/** No details typed yet. */
const noDetails: CheckoutDetails = { customerName: "", deliveryArea: "", notes: "" };

export function CartPageAssembly({ store, products }: CartPageAssemblyProps) {
  const cart = useCart(store.slug);
  const restored = useCartRestored();

  const [details, setDetails] = useState<CheckoutDetails>(noDetails);

  // What screen readers are told after a removal or clearing.
  const [announcement, setAnnouncement] = useState("");

  // The heading, where the focus goes when the focused button disappears.
  const headingRef = useRef<HTMLHeadingElement>(null);

  const storeHref = storefrontHref(store);

  const orderMessage = buildOrderMessage({
    storeName: store.name,
    items: cart.items,
    details,
  });
  const whatsAppHref = buildWhatsAppUrl(store.whatsAppNumber, orderMessage);

  // The product behind an item, when it is still in the store.
  function productFor(productSlug: string): VendorProduct | undefined {
    return products.find((product) => product.slug === productSlug);
  }

  function changeDetail(field: keyof CheckoutDetails, value: string) {
    setDetails({ ...details, [field]: value });
  }

  // The remove button is gone with its item, so the focus moves to the
  // heading instead of being lost, and screen readers hear what happened.
  function handleRemoved(name: string) {
    setAnnouncement(`Removed ${name} from your cart.`);
    headingRef.current?.focus();
  }

  function clearCart() {
    cart.clearCart();
    setAnnouncement("Your cart is now empty.");
    headingRef.current?.focus();
  }

  // What shows under the heading: waiting, empty, or the cart.
  let content: ReactNode;
  if (!restored) {
    content = (
      <div className={waitingStyles}>
        <Spinner label="Loading your cart" />
      </div>
    );
  } else if (cart.items.length === 0) {
    content = <EmptyCart storeName={store.name} storeHref={storeHref} />;
  } else {
    content = (
      <div className={cartLayout}>
        <div>
          <CartItemList
            storeName={store.name}
            storeLogoSrc={store.logoSrc}
            storeHref={storeHref}
            itemCount={cart.itemCount}
          >
            {cart.items.map((item) => {
              const product = productFor(item.productSlug);
              let href: string | undefined;
              if (product !== undefined) {
                href = storefrontProductHref(store, product.slug);
              }
              return (
                <CartItem
                  key={item.id}
                  storeSlug={store.slug}
                  item={item}
                  href={href}
                  optionText={cartOptionText(product, item.variantName)}
                  onRemoved={handleRemoved}
                />
              );
            })}
          </CartItemList>

          <div className={listActions}>
            <ButtonLink href={storeHref} variant="ghost">
              Continue shopping
            </ButtonLink>
            <Button variant="ghost" onClick={clearCart}>
              Clear cart
            </Button>
          </div>
        </div>

        <CartSummary
          itemCount={cart.itemCount}
          subtotal={cart.subtotal}
          className={summaryPosition}
        >
          <h3 className={detailsHeading}>Your details</h3>
          <p className={detailsNote}>
            Optional. They are added to your WhatsApp message.
          </p>
          <div className={fieldsStyles}>
            <CustomerNameField
              value={details.customerName}
              onChange={(value) => changeDetail("customerName", value)}
            />
            <DeliveryAreaField
              value={details.deliveryArea}
              onChange={(value) => changeDetail("deliveryArea", value)}
            />
            <CustomerNotes
              value={details.notes}
              onChange={(value) => changeDetail("notes", value)}
            />
          </div>

          <WhatsAppCheckoutButton
            href={whatsAppHref}
            storeName={store.name}
            className={checkoutSpacing}
          />
          <CheckoutDisclaimer storeName={store.name} className={disclaimerSpacing} />
        </CartSummary>
      </div>
    );
  }

  return (
    <>
      <StoreNavbar store={store} />

      <main>
        <PageContainer>
          <Breadcrumbs
            items={[{ label: store.name, href: storeHref }]}
            current="Cart"
            className={breadcrumbSpacing}
          />

          <h1 ref={headingRef} tabIndex={-1} className={headingStyles}>
            Your cart
          </h1>

          {content}
        </PageContainer>
      </main>

      <StoreFooter store={store} className={footerSpacing} />

      {/* Always on the page, so screen readers read each new message. */}
      <p role="status" className="sr-only">
        {announcement}
      </p>
    </>
  );
}
