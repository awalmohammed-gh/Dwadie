"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { AuthHeading } from "@/components/auth/AuthHeading";
import { AuthModeSwitch } from "@/components/auth/AuthModeSwitch";
import { AuthSubmitButton } from "@/components/auth/AuthSubmitButton";
import { AuthTextLink } from "@/components/auth/AuthTextLink";
import { EmailField } from "@/components/auth/EmailField";
import { FormErrorMessage } from "@/components/auth/FormErrorMessage";
import { PasswordField } from "@/components/auth/PasswordField";
import { checkCurrentPassword, checkEmail, hasNoErrors } from "@/lib/auth-validation";
import { focusFirstFieldWithError } from "@/lib/form-focus";
import { signIn } from "@/lib/mock-auth";
import { sampleStore } from "@/lib/sample-store";

// The sign in form (5.11): "Welcome back", email, password with "Forgot
// password?", and "Sign in". Built only from the approved Phase 5 parts.
//
// Sending is pretend (lib/mock-auth.ts, LF4): ama@example.com with
// Password123 signs in; anything else shows the red message (5.9).
//
// Client Component (LF5): it keeps what is typed and whether it is sending.

// Where a business owner goes after signing in (LF3): their dashboard.
const afterSignInPath = sampleStore.dashboardPath;

export function LoginForm() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Mistakes in the boxes show only after the first "Sign in", then update
  // as the shopper fixes them (LF2).
  const [hasTriedToSend, setHasTriedToSend] = useState(false);
  const [isSending, setIsSending] = useState(false);
  // The message when the account turns the sign in down (5.9).
  const [formError, setFormError] = useState<string>();

  // Checked on every render from what is typed, never stored, so they can't
  // fall out of step. In the order the boxes appear.
  const fieldErrors = {
    email: checkEmail(email),
    password: checkCurrentPassword(password),
  };

  function errorToShow(message: string | undefined): string | undefined {
    if (!hasTriedToSend) {
      return undefined;
    }
    return message;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    // The page doesn't reload; the form handles it.
    event.preventDefault();
    // Already sending: a second press or Enter does nothing (SB3).
    if (isSending) {
      return;
    }

    setHasTriedToSend(true);
    setFormError(undefined);

    if (!hasNoErrors(fieldErrors)) {
      focusFirstFieldWithError(event.currentTarget, fieldErrors);
      return;
    }

    setIsSending(true);
    const result = await signIn(email, password);
    if (result.ok) {
      // The button keeps saying "Signing in" until the next page opens.
      router.push(afterSignInPath);
      return;
    }
    setIsSending(false);
    setFormError(result.error);
  }

  return (
    <div>
      {/* Sign in or create an account, above the heading (RD7). */}
      <AuthModeSwitch current="sign-in" className="mb-8" />

      <AuthHeading title="Welcome back" description="Sign in to manage your business." />

      {/* noValidate: the form shows its own clear messages instead of the
          browser's small pop-ups (LF2). */}
      <form noValidate onSubmit={handleSubmit} className="mt-6">
        {formError && <FormErrorMessage className="mb-5">{formError}</FormErrorMessage>}

        <div className="space-y-5">
          <EmailField
            filled
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            error={errorToShow(fieldErrors.email)}
          />

          <div>
            <PasswordField
              filled
              name="password"
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              error={errorToShow(fieldErrors.password)}
            />
            {/* Right-aligned under the box, as in the brief's drawing (LF1).
                24px tall so it is easy to tap. */}
            <p className="mt-2 text-right text-sm">
              <AuthTextLink href="/forgot-password" className="inline-flex min-h-6 items-center">
                Forgot password?
              </AuthTextLink>
            </p>
          </div>
        </div>

        <AuthSubmitButton isLoading={isSending} loadingText="Signing in" className="mt-6">
          Sign in
        </AuthSubmitButton>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        New to Dwadie? <AuthTextLink href="/sign-up">Create an account</AuthTextLink>
      </p>
    </div>
  );
}
