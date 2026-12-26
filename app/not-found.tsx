import type { Metadata } from "next";
import { SearchX } from "lucide-react";
import { Footer } from "@/components/layout/Footer";
import { PageContainer } from "@/components/layout/PageContainer";
import { MarketplaceTopBar } from "@/components/marketplace/MarketplaceTopBar";
import { ButtonLink } from "@/components/ui/ButtonLink";

// What anyone sees at an address with no page: a wrong link, or a store or
// product that isn't there (any page that calls notFound()). It keeps Dwadie's
// bar and footer, so there is always a way on.
//
// Server Component: no state.

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-surface">
      <MarketplaceTopBar />

      <main className="flex flex-1 items-center">
        <PageContainer className="flex flex-col items-center py-20 text-center">
          <div
            aria-hidden="true"
            className="flex size-20 items-center justify-center rounded-full bg-muted text-primary"
          >
            <SearchX className="size-10" />
          </div>
          <h1 className="mt-5 font-heading text-2xl font-bold text-foreground sm:text-3xl">
            We can&apos;t find that page
          </h1>
          <p className="mt-2 max-w-100 text-sm text-muted-foreground">
            The link may be wrong, or the shop or product may no longer be on Dwadie.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/">Go to the homepage</ButtonLink>
            <ButtonLink href="/marketplace" variant="outline">
              Browse products
            </ButtonLink>
          </div>
        </PageContainer>
      </main>

      <Footer />
    </div>
  );
}
