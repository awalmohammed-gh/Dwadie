import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Spinner } from "@/components/ui/Spinner";

// The buttons at the bottom of each step (6.14): "Back" and "Continue",
// built from the approved Button.
// Phones: one under the other, full width, Continue on top so the thumb
// finds it first (ON1). From 640px: Back on the left, Continue on the right.
// On the first step there is no Back, and Continue sits on the right (ON2).
//
// Continue sends the step's form (type submit), so Enter in a box works too.
// While the store is being created it shows a spinner and says so, and Back
// can't be pressed (ON3).
//
// Server-compatible (ON4) when onBack isn't needed; the onboarding (6.19)
// passes onBack from its Client Component.

type OnboardingNavigationProps = {
  /** Called when Back is pressed. Leave out on the first step: no Back. */
  onBack?: () => void;
  /** What Continue says, e.g. "Create my store" on the last step. */
  continueLabel?: string;
  /** True while sending: Continue shows a spinner and Back is disabled. */
  isSubmitting?: boolean;
  /** What Continue says while sending, e.g. "Creating your store". */
  submittingLabel?: string;
  /** Turns Continue off entirely, e.g. while something is still loading. */
  isContinueDisabled?: boolean;
  /** For layout only. */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// The row (ON1): a light line above it and 24px below the line.
// Phones: a column, Continue on top (column-reverse). From 640px: a row.
const rowBaseStyles =
  "flex flex-col-reverse gap-3 border-t border-border pt-6 sm:flex-row sm:items-center";

// Back on the left and Continue on the right, or Continue alone on the right.
const rowWithBackStyles = "sm:justify-between";
const rowWithoutBackStyles = "sm:justify-end";

// Both buttons: full width on phones, their own width from 640px, an icon
// 8px from the words.
const buttonStyles = "w-full gap-2 sm:w-auto";

// Continue is at least 160px from 640px, so its width barely moves when the
// words change to "Creating your store".
const continueStyles = "sm:min-w-40";

export function OnboardingNavigation({
  onBack,
  continueLabel = "Continue",
  isSubmitting = false,
  submittingLabel = "Saving",
  isContinueDisabled = false,
  className,
}: OnboardingNavigationProps) {
  const hasBack = onBack !== undefined;
  let rowAlignStyles = rowWithoutBackStyles;
  if (hasBack) {
    rowAlignStyles = rowWithBackStyles;
  }
  const rowClasses = [rowBaseStyles, rowAlignStyles, className].filter(Boolean).join(" ");

  let continueContent = (
    <>
      {continueLabel}
      <ArrowRight aria-hidden="true" className="size-4" />
    </>
  );
  if (isSubmitting) {
    continueContent = (
      <>
        <Spinner size="sm" inheritColour decorative />
        {submittingLabel}
      </>
    );
  }

  return (
    <div className={rowClasses}>
      {hasBack && (
        <Button
          variant="outline"
          onClick={onBack}
          disabled={isSubmitting}
          className={buttonStyles}
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          Back
        </Button>
      )}
      <Button
        type="submit"
        disabled={isContinueDisabled}
        // While sending, marked unavailable but not disabled, so the keyboard
        // focus stays on it (as the sign in button, SB3). The form ignores a
        // second press.
        aria-disabled={isSubmitting || undefined}
        className={`${buttonStyles} ${continueStyles}`}
      >
        {continueContent}
      </Button>
    </div>
  );
}
