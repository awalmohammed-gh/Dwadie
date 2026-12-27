"use client";

// Client Component (decision TAT1): the character counter updates while the user types.

import { useId, useState, type ChangeEvent, type ComponentProps, type ReactNode } from "react";

type TextareaProps = Omit<
  ComponentProps<"textarea">,
  "children" | "aria-invalid" | "aria-describedby"
> & {
  /** Words, or words with a lighter part such as "(optional)". */
  label: ReactNode;
  helperText?: string;
  error?: string;
  // Textarea sets these itself. Typed never so they cannot be passed (same lesson as IconButton).
  "aria-invalid"?: never;
  "aria-describedby"?: never;
};

// Same field styles as Input (components/ui/Input.tsx). Keep the two in step (decision TAT2).
// Only the sizing differs: at least 120px, grows with its content up to 320px, then scrolls,
// and can be dragged vertically between those heights (decisions TA1, TAT3).
const fieldBaseClasses =
  "min-h-30 max-h-80 w-full rounded-control border bg-surface px-4 py-3 text-base leading-6 text-foreground " +
  "field-sizing-content resize-y " +
  "transition-colors duration-150 placeholder:text-muted-foreground focus-visible:outline-offset-0 " +
  "disabled:cursor-not-allowed disabled:resize-none disabled:border-border disabled:bg-muted disabled:text-muted-foreground";

// hover: (not enabled:hover:) so the focus border still wins while the mouse is over the field.
const fieldNormalClasses =
  "border-input hover:border-muted-foreground focus-visible:border-primary";
const fieldErrorClasses = "border-error focus-visible:outline-error";

export function Textarea({
  label,
  helperText,
  error,
  id,
  required,
  maxLength,
  value,
  defaultValue,
  onChange,
  className,
  ...rest
}: TextareaProps) {
  const generatedId = useId();
  const textareaId = id ?? generatedId;
  const messageId = `${textareaId}-message`;
  const countId = `${textareaId}-count`;
  const message = error || helperText;

  // Uncontrolled fields: count what the user types. Controlled fields: count the value (TAT4).
  const [typedLength, setTypedLength] = useState(
    () => String(defaultValue ?? "").length,
  );
  const count = value !== undefined ? String(value).length : typedLength;

  const hasCounter = maxLength !== undefined;
  const nearLimit = hasCounter && count >= maxLength * 0.9;
  const atLimit = hasCounter && count >= maxLength;

  function handleChange(event: ChangeEvent<HTMLTextAreaElement>) {
    setTypedLength(event.target.value.length);
    onChange?.(event);
  }

  const describedBy =
    [message ? messageId : null, hasCounter ? countId : null]
      .filter(Boolean)
      .join(" ") || undefined;

  const fieldClasses = [
    fieldBaseClasses,
    error ? fieldErrorClasses : fieldNormalClasses,
  ].join(" ");

  const counterColour = error
    ? "text-error"
    : nearLimit
      ? "text-warning"
      : "text-muted-foreground";

  return (
    <div className={className}>
      <label
        htmlFor={textareaId}
        className="mb-2 block text-sm font-medium text-foreground"
      >
        {label}
        {required && (
          <span aria-hidden="true" className="text-error">
            {" *"}
          </span>
        )}
      </label>
      <textarea
        data-field
        id={textareaId}
        required={required}
        maxLength={maxLength}
        value={value}
        defaultValue={defaultValue}
        onChange={handleChange}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={fieldClasses}
        {...rest}
      />
      {(message || hasCounter) && (
        <div className="mt-1.5 flex justify-between gap-4 text-sm">
          {message && (
            <p
              id={messageId}
              className={error ? "text-error" : "text-muted-foreground"}
            >
              {message}
            </p>
          )}
          {hasCounter && (
            <p
              id={countId}
              className={`ml-auto shrink-0 tabular-nums ${counterColour}`}
            >
              <span aria-hidden="true">
                {count}/{maxLength}
              </span>
              <span className="sr-only">
                {count} of {maxLength} characters used
              </span>
            </p>
          )}
        </div>
      )}
      {/* Always in the page when there is a counter, so screen readers notice when its text changes (TA3). */}
      {hasCounter && (
        <span className="sr-only" aria-live="polite">
          {atLimit ? "Character limit reached" : ""}
        </span>
      )}
    </div>
  );
}
