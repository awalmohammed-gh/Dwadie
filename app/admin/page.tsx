import type { Metadata } from "next";
import { AdminBusinessTable } from "@/components/admin/AdminBusinessTable";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { PlatformMetricsGrid } from "@/components/admin/PlatformMetricsGrid";
import { SettingsHeader } from "@/components/settings/SettingsHeader";
import { ButtonLink } from "@/components/ui/ButtonLink";
import {
  businessesNewestFirst,
  platformMetrics,
  sampleAdminBusinesses,
} from "@/lib/admin";

// The admin overview, /admin (ADM1): the platform figures (15.8) and the
// newest businesses, with a link to all of them.

export const metadata: Metadata = {
  title: "Overview",
};

// The newest five businesses under the figures.
const newestCount = 5;

const sectionHeading = "font-heading text-lg font-semibold text-foreground";
const sectionHeader = "mt-8 flex flex-wrap items-center justify-between gap-3";

export default function AdminOverviewPage() {
  const metrics = platformMetrics(sampleAdminBusinesses);
  const newest = businessesNewestFirst(sampleAdminBusinesses).slice(0, newestCount);

  return (
    <AdminLayout currentPage="overview">
      <SettingsHeader
        title="Platform overview"
        description="How Dwadie is doing today. Every figure here is sample data."
      />

      <PlatformMetricsGrid metrics={metrics} className="mt-6" />

      <div className={sectionHeader}>
        <h2 className={sectionHeading}>Newest businesses</h2>
        <ButtonLink href="/admin/businesses" variant="outline">
          See all businesses
        </ButtonLink>
      </div>
      <AdminBusinessTable
        businesses={newest}
        caption="The five newest businesses"
        className="mt-4"
      />
    </AdminLayout>
  );
}
