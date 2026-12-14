import type { Metadata } from "next";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { SubscriptionPageAssembly } from "@/components/subscription/SubscriptionPageAssembly";

// The vendor's subscription (Phase 13, SUB1): their plan, usage, the plans
// to compare, and past payments. The sidebar's and the overview's
// "Subscription" links lead here.

export const metadata: Metadata = {
  title: "Subscription",
};

export default function DashboardSubscriptionPage() {
  return (
    <DashboardLayout currentPage="subscription">
      <SubscriptionPageAssembly />
    </DashboardLayout>
  );
}
