import type { Metadata } from "next";
import { CheckoutFrame } from "@/components/checkout/CheckoutFrame";
import { MarketplaceOrder } from "@/components/checkout/MarketplaceOrder";

// The order a shopper has just sent from the marketplace's checkout, /order
// (18.4). A store's own checkout has its own page, e.g. /scentatelier/order.
//
// Server Component: MarketplaceOrder runs in the browser, where the order is.

export const metadata: Metadata = {
  title: "Your order",
  robots: { index: false },
};

export default function OrderPage() {
  return (
    <CheckoutFrame title="Your order">
      <MarketplaceOrder />
    </CheckoutFrame>
  );
}
