import type { Metadata } from "next";
import { AllCartsView } from "@/components/cart/AllCartsView";
import { Footer } from "@/components/layout/Footer";
import { PageContainer } from "@/components/layout/PageContainer";
import { MarketplaceTopBar } from "@/components/marketplace/MarketplaceTopBar";
import { cartShops } from "@/lib/storefront";

// The marketplace's cart, /cart: everything the shopper has added, shop by
// shop. Each shop's own cart page (/amasfashion/cart, CA2) is where its order
// is finished, so this page has no checkout of its own.
//
// Server Component: AllCartsView runs in the browser, where the saved carts are.

export const metadata: Metadata = {
  title: "Your cart",
  robots: { index: false },
};

export default function CartPage() {
  return (
    <div className="flex min-h-full flex-col bg-surface">
      <MarketplaceTopBar />

      <main className="flex-1">
        <PageContainer className="pt-8 pb-16">
          <AllCartsView shops={cartShops()} />
        </PageContainer>
      </main>

      <Footer />
    </div>
  );
}
