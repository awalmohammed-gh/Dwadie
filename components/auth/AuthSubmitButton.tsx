import type { ComponentProps } from "react";
import { Button } from "@/components/ui/Button";
import { Spinner } from "@/components/ui/Spinner";

// The main button at the bottom of every authentication form (5.10): the
// approved primary Button, full width and 48px tall, with a loading state.
//
// Server-compatible (SB4): the form says when it is loading.

type AuthSubmitButtonProps = Omit<ComponentProps<typeof Button>, "variant" | "type"> & {
  /** True while the form is being sent: shows a spinner and loadingText. */
  isLoading?: boolean;
  /** What the button says while loading, e.g. "Signing in". */
  loadingText?: string;
};

// Full width (SB1). The Button is already 48px tall and dark green.
const fullWidthStyles = "w-full gap-2";

// While loading (SB2): the button keeps its colour and shows a white
// spinner. "wait" shows the shopper something is happening.
const loadingStyles = "cursor-wait";

export function AuthSubmitButton({
  isLoading = false,
  loadingText = "Please wait",
  children,
  className,
  ...buttonProps
}: AuthSubmitButtonProps) {
  let buttonContent = children;
  let stateStyles = "";
  if (isLoading) {
    stateStyles = loadingStyles;
    buttonContent = (
      <>
        <Spinner size="sm" inheritColour decorative />
        {loadingText}
      </>
    );
  }

  const buttonClasses = [fullWidthStyles, stateStyles, className].filter(Boolean).join(" ");

  return (
    <Button
      type="submit"
      // While loading (SB3) the button is marked unavailable but not
      // disabled: a disabled button would drop the keyboard focus. The form
      // ignores a second submit while loading, which also covers Enter.
      aria-disabled={isLoading || undefined}
      className={buttonClasses}
      {...buttonProps}
    >
      {buttonContent}
    </Button>
  );
}
