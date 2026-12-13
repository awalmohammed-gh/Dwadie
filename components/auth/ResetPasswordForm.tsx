"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { AuthHeading } from "@/components/auth/AuthHeading";
import { AuthSubmitButton } from "@/components/auth/AuthSubmitButton";
import { PasswordField } from "@/components/auth/PasswordField";
import { PasswordRequirements } from "@/components/auth/PasswordRequirements";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { checkNewPassword, checkPasswordsMatch, hasNoErrors } from "@/lib/auth-validation";
import { focusFirstFieldWithError } from "@/lib/form-focus";
import { resetPassword } from "@/lib/mock-auth";

// "Set a new password" (5.15): the new password with its requirements (5.7),
// the same password again, and "Change password". Once saved, the form is
// replaced by "Password changed" with a button to sign in (RP2).
//
// The page is opened from the link in the reset email. That link will carry
// a code the real backend checks; saving is pretend for now (RP4).
//
// Client Component (RP5): it keeps what is typed and whether it was saved.

export function ResetPasswordForm() {
  const requirementsId = useId();

  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [hasTriedToSend, setHasTriedToSend] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  // As in the forgot password form (FP4): the keyboard moves to the new
  // heading when the message replaces the form.
  const savedHeadingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (isSaved) {
      savedHeadingRef.current?.focus();
    }
  }, [isSaved]);

  // In the order the boxes appear, each under its name attribute.
  const fieldErrors = {
    password: checkNewPassword(password),
    confirmation: checkPasswordsMatch(password, confirmation),
  };

  function errorToShow(message: string | undefined): string | undefined {
    if (!hasTriedToSend) {
      return undefined;
    }
    return message;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSending) {
      return;
    }

    setHasTriedToSend(true);
    if (!hasNoErrors(fieldErrors)) {
      focusFirstFieldWithError(event.currentTarget, fieldErrors);
      return;
    }

    setIsSending(true);
    await resetPassword();
    setIsSending(false);
    setIsSaved(true);
  }

  // After saving (RP2).
  if (isSaved) {
    return (
      <div>
        <AuthHeading
          headingRef={savedHeadingRef}
          title="Password changed"
          description="You can now sign in with your new password."
        />
        <ButtonLink href="/sign-in" className="mt-6 w-full">
          Sign in
        </ButtonLink>
      </div>
    );
  }

  // Before saving (RP1).
  return (
    <div>
      <AuthHeading
        title="Set a new password"
        description="Choose a password you don't use for any other website."
      />

      <form noValidate onSubmit={handleSubmit} className="mt-6">
        <div className="space-y-5">
          <div>
            <PasswordField
              filled
              label="New password"
              name="password"
              autoComplete="new-password"
              describedBy={requirementsId}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              error={errorToShow(fieldErrors.password)}
            />
            <PasswordRequirements id={requirementsId} password={password} className="mt-3" />
          </div>

          {/* The same password again (RP3), to catch a typing mistake. */}
          <PasswordField
            filled
            label="Confirm new password"
            name="confirmation"
            autoComplete="new-password"
            value={confirmation}
            onChange={(event) => setConfirmation(event.target.value)}
            error={errorToShow(fieldErrors.confirmation)}
          />
        </div>

        <AuthSubmitButton isLoading={isSending} loadingText="Saving" className="mt-6">
          Change password
        </AuthSubmitButton>
      </form>
    </div>
  );
}
