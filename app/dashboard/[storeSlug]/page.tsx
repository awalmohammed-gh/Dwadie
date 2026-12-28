import type { Metadata } from "next";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { DashboardOverview } from "@/components/dashboard/DashboardOverview";

// The Overview (Phase 7) of one shop's dashboard: /dashboard/amasfashion.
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
