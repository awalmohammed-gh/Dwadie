import type { Metadata } from "next";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { PlatformSettingsPanel } from "@/components/admin/PlatformSettingsPanel";
import { SettingsHeader } from "@/components/settings/SettingsHeader";

// The platform's settings, /admin/settings (ADM1).

export const metadata: Metadata = {
  title: "Settings",
};

export default function AdminSettingsPage() {
  return (
    <AdminLayout currentPage="settings">
      <SettingsHeader
        title="Platform settings"
        description="Settings for the whole of Dwadie. Sample only: saving keeps them while the page is open."
      />
      <div className="mt-6">
        <PlatformSettingsPanel />
      </div>
    </AdminLayout>
  );
}
