"use client";

import { SaveSettingsActions } from "@/components/settings/SaveSettingsActions";
import { SettingsSection } from "@/components/settings/SettingsSection";
import { useSettingsForm } from "@/components/settings/useSettingsForm";
import { Input } from "@/components/ui/Input";
import { Switch } from "@/components/ui/Switch";
import {
  checkPlatformSettings,
  initialPlatformSettings,
  type PlatformSettingsValues,
} from "@/lib/admin";

// The platform's own settings (15.30), in three groups: general details,
// new businesses and subscriptions. Cancel and Save at the end.
//
// Built from approved parts: SettingsSection (12.4) for each group, the
// Input and Switch, and the vendor settings' form behaviour
// (useSettingsForm and SaveSettingsActions, 12.16): Save and Cancel turn
// on only after a change, messages wait for the first save, and the
// keyboard goes to the first mistake.
//
// PRETEND (ADM6): saving keeps the values only while the page is open.
//
// Client Component: it keeps the values (useSettingsForm).

// ── Styles ───────────────────────────────────────────────────

// The groups one under another, 24px apart, then the buttons.
const formStyles = "flex flex-col gap-6";

// Fields side by side from 640px, stacked on phones.
const twoColumns = "grid grid-cols-1 gap-5 sm:grid-cols-2";

// The switches, with a light line between them.
const switchList = "flex flex-col divide-y divide-border";

export function PlatformSettingsPanel() {
  const form = useSettingsForm<PlatformSettingsValues>({
    initialValues: initialPlatformSettings,
    checkValues: checkPlatformSettings,
  });
  const { values, shownErrors, updateValue } = form;

  return (
    <form noValidate onSubmit={form.save} className={formStyles}>
      <SettingsSection
        title="General"
        description="How Dwadie names itself and where businesses ask for help."
      >
        <div className={twoColumns}>
          <Input
            label="Platform name"
            name="platformName"
            value={values.platformName}
            onChange={(event) => updateValue("platformName", event.target.value)}
            error={shownErrors.platformName}
            required
          />
          <Input
            label="Support email"
            name="supportEmail"
            type="email"
            value={values.supportEmail}
            onChange={(event) => updateValue("supportEmail", event.target.value)}
            helperText="Shown to businesses on their Help page."
            error={shownErrors.supportEmail}
            autoComplete="off"
            required
          />
        </div>
      </SettingsSection>

      <SettingsSection
        title="New businesses"
        description="Who can join, and whether a person checks them first."
      >
        <div className={switchList}>
          <Switch
            label="Allow new businesses to sign up"
            description="When off, the sign-up page says new stores are paused."
            checked={values.allowNewBusinesses}
            onChange={(event) => updateValue("allowNewBusinesses", event.target.checked)}
          />
          <Switch
            label="Review new businesses before they go live"
            description="New stores wait as Pending review until an administrator checks them."
            checked={values.reviewNewBusinesses}
            onChange={(event) => updateValue("reviewNewBusinesses", event.target.checked)}
          />
        </div>
      </SettingsSection>

      <SettingsSection
        title="Subscriptions"
        description="Reminders before a paid plan runs out, and how long a store stays open after."
      >
        <div className={twoColumns}>
          <Input
            label="Reminder before expiry (days)"
            name="reminderDays"
            type="number"
            inputMode="numeric"
            min={1}
            max={30}
            value={values.reminderDays}
            onChange={(event) => updateValue("reminderDays", event.target.value)}
            helperText="From 1 to 30 days."
            error={shownErrors.reminderDays}
            required
          />
          <Input
            label="Grace period after expiry (days)"
            name="graceDays"
            type="number"
            inputMode="numeric"
            min={0}
            max={14}
            value={values.graceDays}
            onChange={(event) => updateValue("graceDays", event.target.value)}
            helperText="From 0 to 14 days. 0 closes the store at once."
            error={shownErrors.graceDays}
            required
          />
        </div>
      </SettingsSection>

      <SaveSettingsActions
        hasChanges={form.hasChanges}
        onCancel={form.cancel}
        statusMessage={form.statusMessage}
        statusRef={form.statusRef}
      />
    </form>
  );
}
