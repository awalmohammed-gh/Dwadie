"use client";

import { useId, useState, type ComponentProps } from "react";
import { PasswordToggle } from "@/components/auth/PasswordToggle";
import {
  fieldBaseClasses,
  fieldErrorClasses,
  fieldFilledClasses,
  fieldNormalClasses,
  fieldWhiteClasses,
} from "@/components/ui/Input";

// The password box (5.5): 48px tall, a label above, the typed password
// hidden as dots, and the eye button (5.6) at the right end.
//
// A new component rather than the approved Input (PW1): Input has no room
// for a button inside the box, and can't point screen readers at the
// requirements list (5.7). It uses Input's exported styles, so the two look
// exactly the same. Input's behaviour is unchanged.
//
// Client Component (PW4): it remembers whether the password is shown.

type PasswordFieldProps = Omit<
  ComponentProps<"input">,
  "type" | "children" | "aria-invalid" | "aria-describedby"
> & {
  /** Defaults to "Password". */
  label?: string;
  /** Red message under the box. When set, the box is marked invalid. */
  error?: string;
  /** The soft fill that turns white on focus, like Input's (RD3). */
  filled?: boolean;
  /** "current-password" to sign in, "new-password" to choose one, so
      password managers fill in or suggest the right thing (PW3). */
  autoComplete: "current-password" | "new-password";
  /** The id of more help about this box, e.g. the requirements list, for
      screen readers to read after the label. */
  describedBy?: string;
};

// ── Styles ───────────────────────────────────────────────────

// The label (PW2): 14px medium, 8px above the box, as in Input.
const labelStyles = "mb-2 block text-sm font-medium text-foreground";

// The box: Input's look, plus 48px on the right (pr-12) so the typed
// password never runs under the eye button.
const boxSpaceStyles = "pr-12";

// The eye button: inside the box at the right, 2px in, centred top to
// bottom. 44px fits inside the 48px box.
const toggleStyles = "absolute top-1/2 right-0.5 -translate-y-1/2";

// The red message under the box, as in Input.
const errorStyles = "mt-1.5 text-sm text-error";

export function PasswordField({
  label = "Password",
  error,
  filled = false,
  autoComplete,
  describedBy,
  id,
  required,
  className,
  ...inputProps
}: PasswordFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;

  // Hidden as dots at first (PW2).
  const [isShown, setIsShown] = useState(false);

  // Screen readers read the error first, then any extra help.
  const describedByIds: string[] = [];
  if (error) {
    describedByIds.push(errorId);
  }
  if (describedBy) {
    describedByIds.push(describedBy);
  }

  let fillStyles = fieldWhiteClasses;
  if (filled) {
    fillStyles = fieldFilledClasses;
  }
  let fieldStateStyles = fieldNormalClasses;
  if (error) {
    fieldStateStyles = fieldErrorClasses;
  }
  const boxClasses = [fieldBaseClasses, fillStyles, fieldStateStyles, boxSpaceStyles].join(" ");

  let inputType = "password";
  if (isShown) {
    inputType = "text";
  }

  return (
    <div className={className}>
      <label htmlFor={inputId} className={labelStyles}>
        {label}
        {required && (
          <span aria-hidden="true" className="text-error">
            {" *"}
          </span>
        )}
      </label>

      <div className="relative">
        <input
          id={inputId}
          type={inputType}
          autoComplete={autoComplete}
          // No capital letter or spelling fixes while it is shown.
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedByIds.length > 0 ? describedByIds.join(" ") : undefined}
          className={boxClasses}
          {...inputProps}
        />
        <PasswordToggle
          isShown={isShown}
          onToggle={() => setIsShown(!isShown)}
          controls={inputId}
          className={toggleStyles}
        />
      </div>

      {error && (
        <p id={errorId} className={errorStyles}>
          {error}
        </p>
      )}
    </div>
  );
}
