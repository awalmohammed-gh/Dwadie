"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AuthHeading } from "@/components/auth/AuthHeading";
import { AuthSubmitButton } from "@/components/auth/AuthSubmitButton";
import { AuthTextLink } from "@/components/auth/AuthTextLink";
import { EmailField } from "@/components/auth/EmailField";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { checkEmail, hasNoErrors } from "@/lib/auth-validation";
import { focusFirstFieldWithError } from "@/lib/form-focus";
import { requestPasswordReset } from "@/lib/mock-auth";

// "Forgot your password?" (5.14): one email box, a line saying what happens
// next, and "Send reset link". Once sent, the form is replaced by a
// "Check your email" message (FP2).
//
// Sending is pretend (lib/mock-auth.ts). It always succeeds, and the message
// says "if an account uses", so the page never reveals who has an account
// (FP3).
//
// Client Component (FP5): it keeps what is typed and whether it was sent.

export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [hasTriedToSend, setHasTriedToSend] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);

  // When the message replaces the form, the keyboard moves to its heading,
  // so screen readers read the news straight away (FP4).
  const sentHeadingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (isSent) {
      sentHeadingRef.current?.focus();
    }
  }, [isSent]);

  const fieldErrors = { email: checkEmail(email) };

  let emailError: string | undefined;
  if (hasTriedToSend) {
    emailError = fieldErrors.email;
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
    await requestPasswordReset();
    setIsSending(false);
    setIsSent(true);
  }

  // After sending (FP2).
  if (isSent) {
    return (
      <div>
        <AuthHeading
          headingRef={sentHeadingRef}
          title="Check your email"
          description={
            <>
              If an account uses{" "}
              <strong className="font-semibold text-foreground">{email.trim()}</strong>, we sent it
              a link to set a new password. Check your spam folder if it isn&apos;t there in a few
              minutes.
            </>
          }
        />
        <ButtonLink href="/sign-in" variant="outline" className="mt-6 w-full">
          Back to sign in
        </ButtonLink>
      </div>
    );
  }

  // Before sending (FP1).
  return (
    <div>
      <AuthHeading
        title="Forgot your password?"
        description="Enter the email address you signed up with and we'll send you a link to set a new password."
      />

      <form noValidate onSubmit={handleSubmit} className="mt-6">
        <EmailField
          filled
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          error={emailError}
        />

        <AuthSubmitButton isLoading={isSending} loadingText="Sending" className="mt-6">
          Send reset link
        </AuthSubmitButton>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Remembered it? <AuthTextLink href="/sign-in">Back to sign in</AuthTextLink>
      </p>
    </div>
  );
}
