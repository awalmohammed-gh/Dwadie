import type { Metadata } from "next";
import { Suspense } from "react";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { LoadingForm } from "@/components/dashboard/LoadingForm";
import { EditProductView } from "@/components/products/EditProductView";
import { allProducts, findStorefront } from "@/lib/storefront";

export const metadata: Metadata = {
  title: "Edit Product",
};

/** Each shop's own products. EditProductView looks a product up in the open
    shop's list only, so another shop's shows "This product isn't here". */
export function generateStaticParams({ params }: { params: { storeSlug: string } }) {
  const store = findStorefront(params.storeSlug);
  return store === undefined ? [] : allProducts(store).map(({ id }) => ({ id }));
}

export default function EditProductPage({
  params,
}: PageProps<"/dashboard/[storeSlug]/products/[id]/edit">) {
  return (
    <DashboardLayout currentPage="products">
      <Suspense fallback={<LoadingForm />}>
        <OpenProduct params={params} />
      </Suspense>
    </DashboardLayout>
  );
}

async function OpenProduct({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return <EditProductView productId={id} />;
}
