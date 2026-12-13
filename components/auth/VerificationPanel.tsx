"use client";

import { MailCheck } from "lucide-react";
import { useEffect, useState } from "react";
import { AuthHeading } from "@/components/auth/AuthHeading";
import { AuthTextLink } from "@/components/auth/AuthTextLink";
import { Button } from "@/components/ui/Button";
import { Spinner } from "@/components/ui/Spinner";
import { resendVerificationEmail } from "@/lib/mock-auth";

// "Check your email" after signing up (5.13): a mail icon, the heading, the
// address the link went to, and a button to send it again.
//
// Sending again is pretend (lib/mock-auth.ts). After each send the button
// waits 30 seconds (VP3), so nobody fills their inbox by pressing it twice.
//
// Client Component (VP5): it keeps the sending state and the countdown.

type VerificationPanelProps = {
  /** The address the email went to. Leave out when it isn't known. */
  email?: string;
};

// How long the resend button waits after each send (VP3).
const resendWaitSeconds = 30;

// ── Styles ───────────────────────────────────────────────────

// The icon (VP1): a 64px pale green circle with a 28px dark green envelope,
// centred above the heading.
const iconCircleStyles =
  "mx-auto flex size-16 items-center justify-center rounded-full bg-primary-soft text-primary";
const iconStyles = "size-7";

// The help line: 14px grey, centred.
const helpStyles = "mt-6 text-center text-sm text-muted-foreground";

// The resend button: the approved outline Button, full width.
const resendButtonStyles = "mt-4 w-full gap-2";

// "We sent a new link": 14px dark green, centred, 12px under the button.
const statusStyles = "mt-3 min-h-5 text-center text-sm text-success-strong";

export function VerificationPanel({ email }: VerificationPanelProps) {
  const [isSending, setIsSending] = useState(false);
  const [hasResent, setHasResent] = useState(false);
  const [secondsUntilResend, setSecondsUntilResend] = useState(0);

  // The countdown: one second off at a time until it reaches 0.
  useEffect(() => {
    if (secondsUntilResend === 0) {
      return;
    }
    const timer = setTimeout(() => setSecondsUntilResend(secondsUntilResend - 1), 1000);
    return () => clearTimeout(timer);
  }, [secondsUntilResend]);

  const isWaiting = secondsUntilResend > 0;

  async function handleResend() {
    // Ignored while sending or counting down (VP3).
    if (isSending || isWaiting) {
      return;
    }
    setIsSending(true);
    await resendVerificationEmail();
    setIsSending(false);
    setHasResent(true);
    setSecondsUntilResend(resendWaitSeconds);
  }

  // The address in bold, or "your email address" when it isn't known (VP2).
  let recipient = <>your email address</>;
  if (email) {
    recipient = <strong className="font-semibold text-foreground">{email}</strong>;
  }

  // What the button says (VP3).
  let buttonContent = <>Resend email</>;
  if (isSending) {
    buttonContent = (
      <>
        <Spinner size="sm" inheritColour decorative />
        Sending
      </>
    );
  } else if (isWaiting) {
    buttonContent = <>Resend email in {secondsUntilResend}s</>;
  }

  return (
    <div>
      <div className={iconCircleStyles}>
        <MailCheck aria-hidden="true" className={iconStyles} />
      </div>

      <AuthHeading
        title="Check your email"
        description={
          <>
            We sent a link to {recipient}. Open it to confirm your email and finish creating your
            account.
          </>
        }
        align="center"
        className="mt-6"
      />

      <p className={helpStyles}>Can&apos;t find it? Check your spam folder, or send it again.</p>

      {/* Not disabled while waiting (VP4): a disabled button would drop the
          keyboard focus. It is marked unavailable and ignores presses. */}
      <Button
        variant="outline"
        aria-disabled={isSending || isWaiting || undefined}
        onClick={handleResend}
        className={resendButtonStyles}
      >
        {buttonContent}
      </Button>

      {/* role="status" (VP4): screen readers hear "We sent a new link" once,
          politely. The space is kept even when empty, so nothing jumps. */}
      <p role="status" className={statusStyles}>
        {hasResent && "We sent a new link. It can take a minute to arrive."}
      </p>

      <p className="mt-4 text-center text-sm text-muted-foreground">
        Wrong email address? <AuthTextLink href="/sign-up">Sign up again</AuthTextLink>
      </p>
    </div>
  );
}
