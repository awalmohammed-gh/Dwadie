import type { Metadata } from "next";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { PlanManagementAssembly } from "@/components/admin/PlanManagementAssembly";
import { SettingsHeader } from "@/components/settings/SettingsHeader";
import { sampleManagedPlans } from "@/lib/admin";

// The subscription plans, /admin/plans (ADM1): a card per plan, and forms
// to create and edit them.

export const metadata: Metadata = {
  title: "Plans",
};

export default function AdminPlansPage() {
  return (
    <AdminLayout currentPage="plans">
      <SettingsHeader
        title="Plans"
        description="The subscription plans businesses can choose. Sample only: changes aren't saved."
      />
      <div className="mt-6">
        <PlanManagementAssembly initialPlans={sampleManagedPlans} />
      </div>
    </AdminLayout>
  );
}
