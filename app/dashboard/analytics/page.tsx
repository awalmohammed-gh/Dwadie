import type { Metadata } from "next";
import { AnalyticsAssembly } from "@/components/analytics/AnalyticsAssembly";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";

// The vendor's analytics (Phase 14, AN1): visits, product views and
// WhatsApp checkout attempts over a chosen period, the most viewed
// products and where visitors came from. The sidebar's "Analytics" link
// leads here.

export const metadata: Metadata = {
  title: "Analytics",
};

export default function DashboardAnalyticsPage() {
  return (
    <DashboardLayout currentPage="analytics">
      <AnalyticsAssembly />
    </DashboardLayout>
  );
}
