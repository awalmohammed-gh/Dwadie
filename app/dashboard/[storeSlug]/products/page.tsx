import type { Metadata } from "next";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { ProductsManagementView } from "@/components/products/ProductsManagementView";

export const metadata: Metadata = {
  title: "Products",
};

export default function DashboardProductsPage() {
  return (
    <DashboardLayout currentPage="products">
      <ProductsManagementView />
    </DashboardLayout>
  );
}
