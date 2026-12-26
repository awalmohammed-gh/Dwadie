import type { Metadata } from "next";
import { cartShops } from "@/lib/storefront";
import { CartView } from "./_components/CartView";

// The marketplace's full cart page, /cart: everything the shopper has added,
// shop by shop. Each shop's order is finished on its own checkout page
// (/checkout/amasfashion, 17.26).
//
// Server Component: CartView runs in the browser, where the saved carts are.

export const metadata: Metadata = {
  title: "Your cart",
  robots: { index: false },
};

export default function CartPage() {
  return <CartView shops={cartShops()} />;
}
