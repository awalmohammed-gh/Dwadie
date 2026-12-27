import type { Metadata } from "next";
import { cartShops } from "@/lib/storefront";
import { CartView } from "./_components/CartView";

// The marketplace's full cart page, /cart: everything the shopper has added,
// in one list. It is ordered on one checkout page, /checkout (17.28).
//
// Server Component: CartView runs in the browser, where the saved carts are.

export const metadata: Metadata = {
  title: "Your cart",
  robots: { index: false },
};

export default function CartPage() {
  return <CartView shops={cartShops()} />;
}
