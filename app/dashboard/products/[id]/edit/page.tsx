import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { EditProductFormAssembly } from "@/components/products/EditProductFormAssembly";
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
  const product = sampleVendorProducts.find((item) => item.id === id);

  if (!product) {
    notFound();
  }

  return (
    <DashboardLayout currentPage="products">
      <EditProductFormAssembly product={product} />
    </DashboardLayout>
  );
}
