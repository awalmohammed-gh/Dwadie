import type { Metadata } from "next";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { DashboardOverview } from "@/components/dashboard/DashboardOverview";

// The vendor dashboard's Overview (Phase 7): /dashboard.
// The page is fixed and prerendered; the chart and the menus run in the
// browser. Every figure is sample data for now (DA1).

export const metadata: Metadata = {
  title: "Overview",
};

export default function DashboardOverviewPage() {
  return (
    <DashboardLayout currentPage="overview">
      <DashboardOverview />
    </DashboardLayout>
  );
}
