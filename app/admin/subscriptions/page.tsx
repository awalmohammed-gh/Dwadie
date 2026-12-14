import type { Metadata } from "next";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { AdminSubscriptionTable } from "@/components/admin/AdminSubscriptionTable";
import { SettingsHeader } from "@/components/settings/SettingsHeader";
import { sampleAdminBusinesses, subscriptionRows } from "@/lib/admin";

// Every business's subscription, /admin/subscriptions (ADM1): search,
// plan and status filters, and a table with pages.

export const metadata: Metadata = {
  title: "Subscriptions",
};

export default function AdminSubscriptionsPage() {
  return (
    <AdminLayout currentPage="subscriptions">
      <SettingsHeader
        title="Subscriptions"
        description="Each business's plan, soonest expiry first, so renewals that need attention are at the top."
      />
      <div className="mt-6">
        <AdminSubscriptionTable subscriptions={subscriptionRows(sampleAdminBusinesses)} />
      </div>
    </AdminLayout>
  );
}
