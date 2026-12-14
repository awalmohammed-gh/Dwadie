import type { Metadata } from "next";
import { AdminBusinessDirectory } from "@/components/admin/AdminBusinessDirectory";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { SettingsHeader } from "@/components/settings/SettingsHeader";
import { businessesNewestFirst, sampleAdminBusinesses } from "@/lib/admin";

// Every business on Dwadie, /admin/businesses (ADM1): search, filters and
// a table with pages. The search, filters and page are in the address.

export const metadata: Metadata = {
  title: "Businesses",
};

export default function AdminBusinessesPage() {
  return (
    <AdminLayout currentPage="businesses">
      <SettingsHeader
        title="Businesses"
        description="Every store on Dwadie, newest first. Open one to see its details or suspend it."
      />
      <div className="mt-6">
        <AdminBusinessDirectory businesses={businessesNewestFirst(sampleAdminBusinesses)} />
      </div>
    </AdminLayout>
  );
}
