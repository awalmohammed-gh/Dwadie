"use client";

import { useVendorDashboard } from "@/components/dashboard/VendorDashboardProvider";
import { SaveSettingsActions } from "@/components/settings/SaveSettingsActions";
import { SocialLinksEditor } from "@/components/settings/SocialLinksEditor";
import { useSettingsForm } from "@/components/settings/useSettingsForm";
import {
  checkSocialSettings,
  socialPlatformOrder,
  tidySocialUrl,
  type SocialSettingsValues,
} from "@/lib/settings";

// The Social links tab (ST1): one field per platform (12.12), with Cancel
// and Save at the end (12.16, ST9). Links typed without "https://" get it
// added as they are saved.
//
// Client Component: it keeps the values (useSettingsForm).

// The panel, then the buttons 24px below.
const formStyles = "flex flex-col gap-6";

/** Each link with "https://" added where it was left out. */
function tidySocialSettings(values: SocialSettingsValues): SocialSettingsValues {
  const tidied = { ...values };
  for (const platform of socialPlatformOrder) {
    tidied[platform] = tidySocialUrl(values[platform]);
  }
  return tidied;
}

export function SocialSettingsForm() {
  const { settings } = useVendorDashboard();
  const form = useSettingsForm({
    initialValues: settings.social,
    checkValues: checkSocialSettings,
    tidyValues: tidySocialSettings,
  });

  return (
    <form noValidate onSubmit={form.save} className={formStyles}>
      <SocialLinksEditor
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
