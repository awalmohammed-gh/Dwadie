import type { Metadata } from "next";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { NewProductView } from "@/components/products/NewProductView";

export const metadata: Metadata = {
  title: "Add Product",
};

export default function AddProductPage() {
  return (
    <DashboardLayout currentPage="products">
      <NewProductView />
    </DashboardLayout>
  );
}
