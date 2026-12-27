import type { Metadata } from "next";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { EditProductView } from "@/components/products/EditProductView";
import { sampleVendorProducts } from "@/lib/products";

export const metadata: Metadata = {
  title: "Edit Product",
};

export function generateStaticParams() {
  return sampleVendorProducts.map((product) => ({ id: product.id }));
}

type EditProductPageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditProductPage({
  params,
}: EditProductPageProps) {
  const { id } = await params;

  return (
    <DashboardLayout currentPage="products">
      <EditProductView productId={id} />
    </DashboardLayout>
  );
}
