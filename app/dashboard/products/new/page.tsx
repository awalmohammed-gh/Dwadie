import type { Metadata } from "next";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { AddProductFormAssembly } from "@/components/products/AddProductFormAssembly";

export const metadata: Metadata = {
  title: "Add Product",
};

export default function AddProductPage() {
  return (
    <DashboardLayout currentPage="products">
      <AddProductFormAssembly />
    </DashboardLayout>
  );
}
