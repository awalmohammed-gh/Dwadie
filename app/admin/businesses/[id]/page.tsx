import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { BusinessDetailsAssembly } from "@/components/admin/BusinessDetailsAssembly";
import { findAdminBusiness, sampleAdminBusinesses } from "@/lib/admin";
import { sampleDomain } from "@/lib/sample-store";
import { findStorefront } from "@/lib/storefront";

// One business, /admin/businesses/<id> (ADM1): its details, subscription
// and the suspend and restore actions.

// Every sample business's page is built ahead of time.
export function generateStaticParams() {
  return sampleAdminBusinesses.map((business) => ({ id: business.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/admin/businesses/[id]">): Promise<Metadata> {
  const { id } = await params;
  const business = findAdminBusiness(id);
  if (business === undefined) {
    return { title: "Business not found" };
  }
  return { title: business.name };
}

export default async function AdminBusinessPage({
  params,
}: PageProps<"/admin/businesses/[id]">) {
  const { id } = await params;
  const business = findAdminBusiness(id);

  if (business === undefined) {
    notFound();
  }

  // Only the sample shop (Ama's Fashion) has a storefront page so far.
  let storefrontHref: string | undefined;
  if (findStorefront(business.id) !== undefined) {
    storefrontHref = `/${business.id}`;
  }

  return (
    <AdminLayout currentPage="businesses">
      <BusinessDetailsAssembly
        business={business}
        storefrontAddress={`${sampleDomain}/${business.id}`}
        storefrontHref={storefrontHref}
      />
    </AdminLayout>
  );
}
