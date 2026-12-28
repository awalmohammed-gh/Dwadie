import type { Metadata } from "next";
import { CategoriesManagementView } from "@/components/categories/CategoriesManagementView";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";

export const metadata: Metadata = {
  title: "Categories",
};

export default function DashboardCategoriesPage() {
  return (
    <DashboardLayout currentPage="categories">
      <CategoriesManagementView />
    </DashboardLayout>
  );
}
