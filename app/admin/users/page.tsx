import type { Metadata } from "next";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { UserManagementTable } from "@/components/admin/UserManagementTable";
import { SettingsHeader } from "@/components/settings/SettingsHeader";
import { sampleAdminUsers } from "@/lib/admin";

// Every account, /admin/users (ADM1): search, a status filter and a table
// with pages.

export const metadata: Metadata = {
  title: "Users",
};

export default function AdminUsersPage() {
  return (
    <AdminLayout currentPage="users">
      <SettingsHeader
        title="Users"
        description="Everyone with a Dwadie account, newest first, and the business each one owns."
      />
      <div className="mt-6">
        <UserManagementTable users={sampleAdminUsers} />
      </div>
    </AdminLayout>
  );
}
