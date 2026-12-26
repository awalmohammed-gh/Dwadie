import type { ReactNode } from "react";
import { CartSummaryRow } from "@/components/cart/CartSummaryRow";
import { CartTotal } from "@/components/cart/CartTotal";
import { formatCedis } from "@/lib/format-price";

// The order summary (11.13): a white card with a light edge and 24px
// inside, worked out from the cart itself:
//
//   Order summary
//   Subtotal (3 items) ........ GH₵636.00
//   Delivery ............ Not included
//   ─────────────────────────────────
//   Total ..................... GH₵636.00
//   (children: the shopper's details and the WhatsApp button)
//
// Delivery isn't priced on Dwadie: the shopper agrees it with the vendor
// on WhatsApp (11.20), so it says so instead of showing a made-up amount.
//
// Server Component: no state.

type CartSummaryProps = {
  /** How many things are in the cart, counting quantities. */
  itemCount: number;
  /** What the items cost altogether, in cedis. */
  subtotal: number;
  /** What comes under the total: the checkout fields and button. */
  children?: ReactNode;
  /** For layout only (outer spacing, sticking on wide screens). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// White card, light edge, 16px corners, 24px inside.
const cardStyles = "rounded-2xl border border-border bg-surface p-6";

// "Order summary": 18px semibold heading font.
const headingStyles = "font-heading text-lg font-semibold text-foreground";

// The rows, 12px apart, 16px under the heading.
const listStyles = "mt-4 flex flex-col gap-3";

// 24px between the total and what comes under it.
const childrenStyles = "mt-6";

/** "Subtotal (1 item)" or "Subtotal (3 items)". */
function subtotalLabel(itemCount: number): string {
  if (itemCount === 1) {
    return "Subtotal (1 item)";
  }
  return `Subtotal (${itemCount} items)`;
}

export function CartSummary({
  itemCount,
  subtotal,
  children,
  className,
}: CartSummaryProps) {
  let cardClasses = cardStyles;
  if (className !== undefined) {
    cardClasses = `${cardStyles} ${className}`;
  }

  return (
    <section aria-labelledby="cart-summary-heading" className={cardClasses}>
      <h2 id="cart-summary-heading" className={headingStyles}>
        Order summary
      </h2>

      <dl className={listStyles}>
        <CartSummaryRow label={subtotalLabel(itemCount)} value={formatCedis(subtotal)} />
        <CartSummaryRow label="Delivery" value="Not included" />
        {/* No delivery amount, so the total is the subtotal. */}
        <CartTotal amount={subtotal} className="mt-1" />
      </dl>

      {children !== undefined && <div className={childrenStyles}>{children}</div>}
    </section>
  );
}
