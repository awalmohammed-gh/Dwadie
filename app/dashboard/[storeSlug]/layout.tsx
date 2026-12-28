import { notFound } from "next/navigation";
import { Suspense } from "react";
import { VendorDashboardProvider } from "@/components/dashboard/VendorDashboardProvider";
import { sampleStorefronts } from "@/lib/storefront";
import { findVendorDashboard } from "@/lib/vendor-dashboards";

// One shop's dashboard (18.5): every page under /dashboard/<its link>, such as
// /dashboard/kojosgadgets/products. It finds the shop once and gives its
// pages that shop's products, figures, plan and settings, and no other's.
//
// NOT SECURITY: anyone can open any sample dashboard. The backend will check
// who is signed in.
//
// Server Component: the other shops' data never reaches the browser.

// Builds every sample shop's dashboard ahead of time. Any other address shows
// the not found page.
export function generateStaticParams() {
  return sampleStorefronts.map((store) => ({ storeSlug: store.slug }));
}

export default function ShopDashboardLayout(props: LayoutProps<"/dashboard/[storeSlug]">) {
  return (
    <Suspense
      fallback={
        <p role="status" className="px-4 py-8 text-sm text-muted-foreground">
          Loading dashboard…
        </p>
      }
    >
      <ShopDashboard {...props} />
    </Suspense>
  );
}

async function ShopDashboard({ children, params }: LayoutProps<"/dashboard/[storeSlug]">) {
  const { storeSlug } = await params;
  const dashboard = findVendorDashboard(storeSlug);
  if (dashboard === undefined) {
    notFound();
  }

  return <VendorDashboardProvider dashboard={dashboard}>{children}</VendorDashboardProvider>;
}
