"use client";

import { useVendorDashboard } from "@/components/dashboard/VendorDashboardProvider";
import { AccountProfileEditor } from "@/components/settings/AccountProfileEditor";
import { ChangePasswordForm } from "@/components/settings/ChangePasswordForm";
import { SaveSettingsActions } from "@/components/settings/SaveSettingsActions";
import { useSettingsForm } from "@/components/settings/useSettingsForm";
import { checkAccountSettings } from "@/lib/settings";

// The Account tab (ST1): the owner's personal information (12.14) with
// Cancel and Save (12.16), then the password change (12.15) as a separate
// form with its own button (ST9), so saving one never sends the other.
//
// Client Component: it keeps the values (useSettingsForm).

// The two forms, 32px apart; inside the first, the panel and the buttons
// 24px apart.
const tabStyles = "flex flex-col gap-8";
const formStyles = "flex flex-col gap-6";

export function AccountSettingsForm() {
  const { settings } = useVendorDashboard();
  const form = useSettingsForm({
    initialValues: settings.account,
    checkValues: checkAccountSettings,
  });

  return (
    <div className={tabStyles}>
      <form noValidate onSubmit={form.save} className={formStyles}>
        <AccountProfileEditor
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

      <ChangePasswordForm />
    </div>
  );
}
