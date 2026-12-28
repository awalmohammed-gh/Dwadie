"use client";

import { useVendorDashboard } from "@/components/dashboard/VendorDashboardProvider";
import { BusinessContactEditor } from "@/components/settings/BusinessContactEditor";
import { BusinessProfileEditor } from "@/components/settings/BusinessProfileEditor";
import { SaveSettingsActions } from "@/components/settings/SaveSettingsActions";
import { useSettingsForm } from "@/components/settings/useSettingsForm";
import { checkBusinessSettings } from "@/lib/settings";

// The Business tab (ST1): the business profile (12.5) and the contact and
// location details (12.13), with Cancel and Save at the end (12.16, ST9).
//
// Client Component: it keeps the values (useSettingsForm).

// The panels one under another, 24px apart, then the buttons.
const formStyles = "flex flex-col gap-6";

export function BusinessSettingsForm() {
  const { settings, storeLink } = useVendorDashboard();
  const form = useSettingsForm({
    initialValues: settings.business,
    checkValues: checkBusinessSettings,
  });

  return (
    <form noValidate onSubmit={form.save} className={formStyles}>
      <BusinessProfileEditor
        values={form.values}
        errors={form.shownErrors}
        onChange={form.updateValue}
        onKindsChange={({ category, sells }) => {
          form.updateValue("category", category);
          form.updateValue("sells", sells);
        }}
        storeLink={storeLink}
      />
      <BusinessContactEditor
        values={form.values}
        errors={form.shownErrors}
        onChange={form.updateValue}
      />
      <SaveSettingsActions
        hasChanges={form.hasChanges}
        onCancel={form.cancel}
        statusMessage={form.statusMessage}
        statusRef={form.statusRef}
      />
    </form>
  );
}
