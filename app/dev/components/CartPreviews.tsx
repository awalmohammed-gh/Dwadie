"use client";

// Preview only, not part of the component library.
//
// The Phase 11 previews on /dev/components: the cart's parts, the WhatsApp
// message and link builders, and the empty cart. The cart previews use a
// preview store of their own ("preview-store"), saved in this browser like
// a real cart, so trying them never changes Ama's Fashion's cart.

import { useState } from "react";
import Link from "next/link";
import { CartItem } from "@/components/cart/CartItem";
import { CartItemInformation } from "@/components/cart/CartItemInformation";
import { CartItemList } from "@/components/cart/CartItemList";
import { CartItemSubtotal } from "@/components/cart/CartItemSubtotal";
import { CartSummary } from "@/components/cart/CartSummary";
import { CartSummaryRow } from "@/components/cart/CartSummaryRow";
import { CartThumbnail } from "@/components/cart/CartThumbnail";
import { CartTotal } from "@/components/cart/CartTotal";
import { CheckoutDisclaimer } from "@/components/cart/CheckoutDisclaimer";
import { CustomerNameField } from "@/components/cart/CustomerNameField";
import { CustomerNotes } from "@/components/cart/CustomerNotes";
import { DeliveryAreaField } from "@/components/cart/DeliveryAreaField";
import { EmptyCart } from "@/components/cart/EmptyCart";
import { useCart, useCartRestored } from "@/components/cart/useCart";
import { WhatsAppCheckoutButton } from "@/components/cart/WhatsAppCheckoutButton";
import { Button } from "@/components/ui/Button";
import { cartItemId } from "@/lib/cart";
import { formatCedis } from "@/lib/format-price";
import {
  amasFashion,
  cartOptionText,
  findStorefrontProduct,
  storefrontCartHref,
  storefrontHref,
  storefrontProductHref,
} from "@/lib/storefront";
import {
  buildOrderMessage,
  buildWhatsAppUrl,
  formatWhatsAppNumber,
} from "@/lib/whatsapp";
import type { CartItem as CartItemData, CheckoutDetails } from "@/lib/types";
import {
  caseLabelStyles,
  caseStrip,
  casesGrid,
  phaseHeadingStyles,
  previewNoteStyles,
  sectionDescriptionStyles,
  sectionStyles,
  sectionTitleStyles,
} from "./storefront-preview-styles";

// ── Styles ───────────────────────────────────────────────────

// The buttons that fill the preview carts, in a row.
const buttonRow = "mt-6 flex flex-wrap gap-3";

// The two preview carts' totals, side by side.
const cartTotalsStyles = "mt-4 grid gap-3 text-sm sm:grid-cols-2";

// A built message or link, in a monospaced grey box that keeps its lines
// and wraps long ones.
const codeBoxStyles =
  "mt-3 overflow-x-auto whitespace-pre-wrap break-all rounded-lg bg-muted p-4 " +
  "font-mono text-[13px] leading-relaxed text-foreground";

// The phone number examples: a simple two column table.
const tableStyles = "mt-6 w-full max-w-xl text-left text-sm";
const tableHeadStyles = "border-b border-border py-2 pr-4 font-semibold text-foreground";
const tableCellStyles = "border-b border-border py-2 pr-4 font-mono text-[13px]";

// A summary card at a sidebar's width.
const summaryWidth = "w-full max-w-96";

// ── Placeholder content (preview only) ───────────────────────

// The preview carts' stores. Not real stores: their carts only exist on
// this page.
const previewStoreSlug = "preview-store";
const otherPreviewStoreSlug = "preview-other-store";

// Sample items, from Ama's Fashion's products.
const ankaraDress = findStorefrontProduct(amasFashion, "ankara-dress");
const sampleDress: CartItemData = {
  id: cartItemId("ankara-dress", "M"),
  productSlug: "ankara-dress",
  productName: "Ankara Dress",
  variantName: "M",
  unitPrice: 248,
  quantity: 1,
  imageSrc: "/images/landing/product-ankara-dress.jpg",
};
const sampleEarrings: CartItemData = {
  id: cartItemId("adinkra-earrings", ""),
  productSlug: "adinkra-earrings",
  productName: "Adinkra Earrings",
  variantName: "",
  unitPrice: 140,
  quantity: 1,
  imageSrc: "/images/landing/product-gold-earrings.jpg",
};

// Phone numbers as vendors might type them. Invented examples, shown as
// text only: none of them is a link.
const phoneExamples = [
  "+233 24 123 4567",
  "0241234567",
  "00233 24 123 4567",
  "(024) 123-4567",
  "12345",
];

// The example number the link preview uses (invented, shown as text only).
const exampleNumber = "024 123 4567";

/** "1 item" or "3 items". */
function itemsText(count: number): string {
  if (count === 1) {
    return "1 item";
  }
  return `${count} items`;
}

export function CartPreviews() {
  const previewCart = useCart(previewStoreSlug);
  const otherCart = useCart(otherPreviewStoreSlug);
  const restored = useCartRestored();

  const [details, setDetails] = useState<CheckoutDetails>({
    customerName: "",
    deliveryArea: "",
    notes: "",
  });

  // The message from the preview cart (or the two samples while it is
  // empty) and what has been typed in the fields below.
  let messageItems = previewCart.items;
  if (messageItems.length === 0) {
    messageItems = [{ ...sampleDress, quantity: 2 }, sampleEarrings];
  }
  const message = buildOrderMessage({
    storeName: amasFashion.name,
    items: messageItems,
    details,
  });
  const exampleUrl = buildWhatsAppUrl(exampleNumber, message);

  // The button's real link goes to the test number (FX3), never to an
  // invented one that could be a stranger's.
  const testNumberUrl = buildWhatsAppUrl(amasFashion.whatsAppNumber, message);

  function changeDetail(field: keyof CheckoutDetails, value: string) {
    setDetails({ ...details, [field]: value });
  }

  return (
    <>
      {/* ── Phase 11: Cart and WhatsApp ordering ──────────── */}
      <p className={phaseHeadingStyles}>Phase 11: Cart and WhatsApp ordering</p>

      <section className={sectionStyles}>
        <h2 className={sectionTitleStyles}>The cart page</h2>
        <p className={sectionDescriptionStyles}>
          Ama&apos;s Fashion&apos;s real cart page (11.23). Add something from the
          store first, or use the Phase 10 previews above.
        </p>
        <p className="mt-4 text-sm">
          <Link
            href={storefrontCartHref(amasFashion)}
            className="font-semibold text-primary underline underline-offset-4 hover:no-underline"
          >
            Open the cart page ({storefrontCartHref(amasFashion)})
          </Link>
        </p>
      </section>

      <section id="cart-state" className={sectionStyles}>
        <h2 className={sectionTitleStyles}>Cart types, state and adding</h2>
        <p className={sectionDescriptionStyles}>
          One cart per store, never mixed (11.1 to 11.3). Adding the same
          product and size again adds to its quantity, up to 10. The two
          preview stores below keep separate carts, and both are saved in this
          browser: reload the page and they are still here (11.21).
        </p>
        <div className={buttonRow}>
          <Button variant="secondary" onClick={() => previewCart.addItem(sampleDress)}>
            Add Ankara Dress (M)
          </Button>
          <Button variant="secondary" onClick={() => previewCart.addItem(sampleEarrings)}>
            Add Adinkra Earrings
          </Button>
          <Button variant="outline" onClick={() => otherCart.addItem(sampleEarrings)}>
            Add earrings to the other store
          </Button>
          <Button
            variant="ghost"
            onClick={() => {
              previewCart.clearCart();
              otherCart.clearCart();
            }}
          >
            Empty both
          </Button>
        </div>
        <div className={cartTotalsStyles}>
          <p className={caseStrip}>
            <span className={caseLabelStyles}>Preview store</span>
            {itemsText(previewCart.itemCount)}, {formatCedis(previewCart.subtotal)}
          </p>
          <p className={caseStrip}>
            <span className={caseLabelStyles}>Other preview store</span>
            {itemsText(otherCart.itemCount)}, {formatCedis(otherCart.subtotal)}
          </p>
        </div>
      </section>

      <section id="cart-thumbnail" className={sectionStyles}>
        <h2 className={sectionTitleStyles}>Cart thumbnail and item information</h2>
        <p className={sectionDescriptionStyles}>
          The photo is 64px on phones and 80px from 640px, with 8px corners;
          with no photo, the &quot;No photo&quot; stand-in. Beside it, the
          name (a link to the product), the option in words, and the price of
          one.
        </p>
        <div className={casesGrid}>
          <div className={caseStrip}>
            <span className={caseLabelStyles}>With a photo and an option</span>
            <div className="flex gap-4">
              <CartThumbnail src={sampleDress.imageSrc} />
              <CartItemInformation
                name={sampleDress.productName}
                href={storefrontProductHref(amasFashion, sampleDress.productSlug)}
                optionText={cartOptionText(ankaraDress, sampleDress.variantName)}
                unitPrice={sampleDress.unitPrice}
              />
            </div>
          </div>
          <div className={caseStrip}>
            <span className={caseLabelStyles}>
              No photo, no option, no longer in the store (no link)
            </span>
            <div className="flex gap-4">
              <CartThumbnail />
              <CartItemInformation
                name="Kente Structured Tote"
                optionText=""
                unitPrice={420}
              />
            </div>
          </div>
        </div>
      </section>

      <section id="cart-item-list" className={sectionStyles}>
        <h2 className={sectionTitleStyles}>
          Cart items: quantity, remove, item total and the list
        </h2>
        <p className={sectionDescriptionStyles}>
          The preview store&apos;s real cart. Each row: the approved quantity
          control (1 to 10), a 44px remove button (grey, red on hover) and the
          item&apos;s total in 16px semibold. The list starts with whose cart it
          is.
        </p>
        {restored && previewCart.items.length === 0 && (
          <p className={previewNoteStyles}>
            Empty: add items with the buttons above.
          </p>
        )}
        {previewCart.items.length > 0 && (
          <CartItemList
            storeSlug="preview-store"
            storeName="Preview Store"
            storeHref="#cart-item-list"
            itemCount={previewCart.itemCount}
            className="mt-6"
          >
            {previewCart.items.map((item) => (
              <CartItem
                key={item.id}
                storeSlug={previewStoreSlug}
                item={item}
                optionText={cartOptionText(
                  findStorefrontProduct(amasFashion, item.productSlug),
                  item.variantName,
                )}
              />
            ))}
          </CartItemList>
        )}
        <div className={`${caseStrip} mt-4 max-w-60`}>
          <span className={caseLabelStyles}>Item total on its own</span>
          <CartItemSubtotal amount={496} />
        </div>
      </section>

      <section id="cart-summary" className={sectionStyles}>
        <h2 className={sectionTitleStyles}>Summary rows, total and summary</h2>
        <p className={sectionDescriptionStyles}>
          Rows are 14px, label left and amount right. The total is 24px
          semibold under a light line. The summary card works its numbers out
          from the cart: here, the preview store&apos;s.
        </p>
        <div className={casesGrid}>
          <div className={caseStrip}>
            <span className={caseLabelStyles}>Rows and total on their own</span>
            <dl className="flex flex-col gap-3">
              <CartSummaryRow label="Subtotal (3 items)" value="GH₵636" />
              <CartSummaryRow label="Delivery" value="Not included" />
              <CartTotal amount={636} className="mt-1" />
            </dl>
          </div>
          <CartSummary
            itemCount={previewCart.itemCount}
            subtotal={previewCart.subtotal}
            className={summaryWidth}
          />
        </div>
      </section>

      <section id="checkout-fields" className={sectionStyles}>
        <h2 className={sectionTitleStyles}>Customer name, delivery area and notes</h2>
        <p className={sectionDescriptionStyles}>
          All optional. The two inputs are the approved 48px Input; the notes
          use the approved Textarea (its 120px smallest height, CU4). What you
          type here shows in the message below.
        </p>
        <div className="mt-6 flex max-w-96 flex-col gap-4">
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
      </section>

      <section id="whatsapp-message" className={sectionStyles}>
        <h2 className={sectionTitleStyles}>WhatsApp message builder</h2>
        <p className={sectionDescriptionStyles}>
          buildOrderMessage in lib/whatsapp.ts (11.17), from the preview
          store&apos;s cart (two samples while it is empty) and the fields
          above. Empty details are left out.
        </p>
        <pre className={codeBoxStyles}>{message}</pre>
      </section>

      <section id="whatsapp-url" className={sectionStyles}>
        <h2 className={sectionTitleStyles}>WhatsApp number and link builder</h2>
        <p className={sectionDescriptionStyles}>
          formatWhatsAppNumber and buildWhatsAppUrl in lib/whatsapp.ts (11.18).
          Invented example numbers, shown as text only. A number that
          can&apos;t be used gives no link.
        </p>
        <table className={tableStyles}>
          <thead>
            <tr>
              <th scope="col" className={tableHeadStyles}>Typed by the vendor</th>
              <th scope="col" className={tableHeadStyles}>Used in the link</th>
            </tr>
          </thead>
          <tbody>
            {phoneExamples.map((example) => (
              <tr key={example}>
                <td className={tableCellStyles}>{example}</td>
                <td className={tableCellStyles}>
                  {formatWhatsAppNumber(example) ?? "no link"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className={previewNoteStyles}>
          The message above as a link, for the example number {exampleNumber}:
        </p>
        <pre className={codeBoxStyles}>{exampleUrl}</pre>
      </section>

      <section id="whatsapp-checkout-button" className={sectionStyles}>
        <h2 className={sectionTitleStyles}>WhatsApp checkout button and note</h2>
        <p className={sectionDescriptionStyles}>
          52px WhatsApp green with dark text and the icon, full width. It opens
          WhatsApp in a new tab with the message above, sent to the test
          number. With no usable number, a note shows instead. The grey note
          under it says the order is placed only when the vendor replies.
        </p>
        <div className={casesGrid}>
          <div className={caseStrip}>
            <span className={caseLabelStyles}>With a number</span>
            <WhatsAppCheckoutButton href={testNumberUrl} storeName={amasFashion.name} />
            <CheckoutDisclaimer storeName={amasFashion.name} />
          </div>
          <div className={caseStrip}>
            <span className={caseLabelStyles}>No usable number</span>
            <WhatsAppCheckoutButton href={undefined} storeName="Kofi's Snacks" />
          </div>
        </div>
      </section>

      <section id="empty-cart" className={sectionStyles}>
        <h2 className={sectionTitleStyles}>Empty cart</h2>
        <p className={sectionDescriptionStyles}>
          A bag in a pale circle, a 24px heading and Continue shopping, back to
          the store.
        </p>
        <div className={`${caseStrip} mt-6`}>
          <EmptyCart storeName={amasFashion.name} storeHref={storefrontHref(amasFashion)} />
        </div>
      </section>
    </>
  );
}
