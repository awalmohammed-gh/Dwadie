"use client";

import { useRouter } from "next/navigation";
import { useId, useState, type FormEvent } from "react";
import { AuthHeading } from "@/components/auth/AuthHeading";
import { AuthModeSwitch } from "@/components/auth/AuthModeSwitch";
import { AuthSubmitButton } from "@/components/auth/AuthSubmitButton";
import { AuthTextLink } from "@/components/auth/AuthTextLink";
import { EmailField } from "@/components/auth/EmailField";
import { FormErrorMessage } from "@/components/auth/FormErrorMessage";
import { PasswordField } from "@/components/auth/PasswordField";
import { PasswordRequirements } from "@/components/auth/PasswordRequirements";
import { TermsCheckbox } from "@/components/auth/TermsCheckbox";
import { Input } from "@/components/ui/Input";
import {
  checkEmail,
  checkFullName,
  checkNewPassword,
  checkPhone,
  checkTermsAccepted,
  hasNoErrors,
} from "@/lib/auth-validation";
import { focusFirstFieldWithError } from "@/lib/form-focus";
import { signUp } from "@/lib/mock-auth";

// The sign up form (5.12): full name, email, phone, a new password with its
// requirements, and the terms. Built only from approved parts.
//
// Sending is pretend (lib/mock-auth.ts, RF4): taken@example.com shows the
// red message; any other email opens the "Check your email" page (5.13).
//
// Client Component (RF5): it keeps what is typed and whether it is sending.

export function RegistrationForm() {
  const router = useRouter();
  const requirementsId = useId();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [hasAcceptedTerms, setHasAcceptedTerms] = useState(false);

  // As in the sign in form (LF2): mistakes show after the first press.
  const [hasTriedToSend, setHasTriedToSend] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [formError, setFormError] = useState<string>();

  // In the order the boxes appear, each under its name attribute.
  const fieldErrors = {
    fullName: checkFullName(fullName),
    email: checkEmail(email),
    phone: checkPhone(phone),
    password: checkNewPassword(password),
    terms: checkTermsAccepted(hasAcceptedTerms),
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
    setFormError(undefined);

    if (!hasNoErrors(fieldErrors)) {
      focusFirstFieldWithError(event.currentTarget, fieldErrors);
      return;
    }

    setIsSending(true);
    const result = await signUp(email);
    if (result.ok) {
      // The verification page (5.13) shows the address the email went to.
      const address = encodeURIComponent(email.trim());
      router.push(`/verify-email?email=${address}`);
      return;
    }
    setIsSending(false);
    setFormError(result.error);
  }

  return (
    <div>
      {/* Sign in or create an account, above the heading (RD7). */}
      <AuthModeSwitch current="sign-up" className="mb-8" />

      <AuthHeading
        title="Create your account"
        description="Start selling on Dwadie in a few minutes."
      />

      <form noValidate onSubmit={handleSubmit} className="mt-6">
        {formError && <FormErrorMessage className="mb-5">{formError}</FormErrorMessage>}

        <div className="space-y-5">
          <Input
            filled
            label="Full name"
            name="fullName"
            autoComplete="name"
            placeholder="Ama Mensah"
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            error={errorToShow(fieldErrors.fullName)}
          />

          <EmailField
            filled
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            error={errorToShow(fieldErrors.email)}
          />

          {/* type tel (RF2): phones show the number keypad. The helper line
              says which numbers work, before anything goes wrong. */}
          <Input
            filled
            label="Phone number"
            type="tel"
            name="phone"
            autoComplete="tel"
            placeholder="024 123 4567"
            helperText="A Ghana number, like 024 123 4567."
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            error={errorToShow(fieldErrors.phone)}
          />

          <div>
            <PasswordField
              filled
              name="password"
              autoComplete="new-password"
              placeholder="Create a password"
              describedBy={requirementsId}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              error={errorToShow(fieldErrors.password)}
            />
            {/* Always shown under the box (RF3), ticking off as you type. */}
            <PasswordRequirements id={requirementsId} password={password} className="mt-3" />
          </div>

          <TermsCheckbox
            checked={hasAcceptedTerms}
            onChange={(event) => setHasAcceptedTerms(event.target.checked)}
            error={errorToShow(fieldErrors.terms)}
          />
        </div>

        <AuthSubmitButton isLoading={isSending} loadingText="Creating account" className="mt-6">
          Create account
        </AuthSubmitButton>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Already have an account? <AuthTextLink href="/sign-in">Sign in</AuthTextLink>
      </p>
    </div>
  );
}
