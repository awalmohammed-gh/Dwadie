"use client";

import { useId, useState, type FormEvent } from "react";
import { PasswordField } from "@/components/auth/PasswordField";
import { PasswordRequirements } from "@/components/auth/PasswordRequirements";
import { SettingsSection } from "@/components/settings/SettingsSection";
import { Button } from "@/components/ui/Button";
import {
  checkCurrentPassword,
  checkNewPassword,
  checkPasswordsMatch,
  hasNoErrors,
} from "@/lib/auth-validation";
import { focusFirstFieldWithError } from "@/lib/form-focus";
import { checkPasswordIsNew } from "@/lib/settings";

// Changing the account's password (12.15, ST9): its own form, apart from
// the personal details, with the approved password fields (5.5) and
// requirements (5.7), the same checks as the reset password page (5.15),
// and an "Update password" button.
//
// Messages show only after the first try, and the keyboard then moves to
// the first box to fix (VA3). Once updated, the boxes empty and a short
// message says so.
//
// There is no account to update yet, so the change is pretend (ST5).
//
// Client Component: it keeps what is typed.

// ── Styles ───────────────────────────────────────────────────

// The boxes one under another, 20px apart, no wider than 560px.
const fieldsStyles = "flex max-w-140 flex-col gap-5";

// The message and the button: stacked on phones, the button full width;
// from 640px, the message on the left and the button on the right.
const actionsRowStyles =
  "mt-6 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between";

// The message: 14px green, with room kept even when empty.
const statusStyles = "min-h-5 text-sm font-medium text-success";

// Full width on phones, its own width from 640px.
const buttonStyles = "w-full sm:w-auto";

export function ChangePasswordForm() {
  const requirementsId = useId();

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [hasTriedToSend, setHasTriedToSend] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  // In the order the boxes appear, each under its name attribute. The new
  // password must meet every rule and differ from the current one.
  let newPasswordError = checkNewPassword(newPassword);
  if (newPasswordError === undefined) {
    newPasswordError = checkPasswordIsNew(currentPassword, newPassword);
  }
  const fieldErrors = {
    currentPassword: checkCurrentPassword(currentPassword),
    newPassword: newPasswordError,
    confirmation: checkPasswordsMatch(newPassword, confirmation),
  };

  function errorToShow(message: string | undefined): string | undefined {
    if (!hasTriedToSend) {
      return undefined;
    }
    return message;
  }

  // Typing again clears the "updated" message, so it never describes
  // something old.
  function handleTyping(setValue: (value: string) => void, value: string) {
    setValue(value);
    setStatusMessage("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setHasTriedToSend(true);
    if (!hasNoErrors(fieldErrors)) {
      focusFirstFieldWithError(event.currentTarget, fieldErrors);
      return;
    }

    // Pretend update (ST5): empty the boxes and say it worked.
    setCurrentPassword("");
    setNewPassword("");
    setConfirmation("");
    setHasTriedToSend(false);
    setStatusMessage("Password updated.");
  }

  return (
    <SettingsSection
      title="Password"
      description="Choose a password you don't use for any other website."
    >
      <form noValidate onSubmit={handleSubmit}>
        <div className={fieldsStyles}>
          <PasswordField
            label="Current password"
            name="currentPassword"
            autoComplete="current-password"
            value={currentPassword}
            onChange={(event) => handleTyping(setCurrentPassword, event.target.value)}
            error={errorToShow(fieldErrors.currentPassword)}
          />

          <div>
            <PasswordField
              label="New password"
              name="newPassword"
              autoComplete="new-password"
              describedBy={requirementsId}
              value={newPassword}
              onChange={(event) => handleTyping(setNewPassword, event.target.value)}
              error={errorToShow(fieldErrors.newPassword)}
            />
            {/* Always shown under the box, ticking off as you type (RF3). */}
            <PasswordRequirements id={requirementsId} password={newPassword} className="mt-3" />
          </div>

          <PasswordField
            label="Confirm new password"
            name="confirmation"
            autoComplete="new-password"
            value={confirmation}
            onChange={(event) => handleTyping(setConfirmation, event.target.value)}
            error={errorToShow(fieldErrors.confirmation)}
          />
        </div>

        <div className={actionsRowStyles}>
          {/* role status: screen readers read the message when it appears. */}
          <p role="status" className={statusStyles}>
            {statusMessage}
          </p>
          <Button type="submit" className={buttonStyles}>
            Update password
          </Button>
        </div>
      </form>
    </SettingsSection>
  );
}
