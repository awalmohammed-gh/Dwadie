import { useId, type ComponentProps, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

type SelectProps = Omit<
  ComponentProps<"select">,
  "multiple" | "size" | "aria-invalid" | "aria-describedby"
> & {
  /** Visible label above the field. Also the field's name for screen readers. */
  label: string;
  /** Grey first option shown until something is chosen, e.g. "Choose a plan". */
  placeholder?: string;
  /** Grey hint below the field. */
  helperText?: string;
  /** Red message below the field. When set, the field is marked invalid. */
  error?: string;
  /** The choices: <option> elements, optionally grouped in <optgroup>. */
  children: ReactNode;
  // Select sets these itself. Typed never so they cannot be passed (same lesson as IconButton).
  "aria-invalid"?: never;
  "aria-describedby"?: never;
};

// ── Field styles ─────────────────────────────────────────────
// Same look as Input (components/ui/Input.tsx). Keep the two in step.

// 48px tall, full width, 10px corners. pr-11 (44px) leaves room for the chevron.
const sizeAndShape = "h-12 w-full rounded-control border pl-4 pr-11";

// White field, 16px dark text. truncate ends a long chosen value with "…".
const textStyles = "truncate bg-surface text-base text-foreground";

// Hide the browser's own arrow (we draw our own chevron) and show a pointer cursor.
const removeBrowserArrow = "appearance-none cursor-pointer";

// While the empty placeholder option is chosen, show the field's text in grey.
// The options in the open list stay dark, because some browsers copy the field's colour into the list.
const placeholderColour =
  "has-[option[value='']:checked]:text-muted-foreground [&_option]:text-foreground";

// The focus ring comes from the global :focus-visible outline. outline-offset-0 removes its gap (IN2).
const focusStyles =
  "transition-colors duration-150 focus-visible:outline-offset-0";

const disabledStyles =
  "disabled:cursor-not-allowed disabled:border-border disabled:bg-muted disabled:text-muted-foreground";

// Border colours. Plain hover: (not enabled:hover:) so focus still wins while hovering (INT4).
const normalBorder =
  "border-input hover:border-muted-foreground focus-visible:border-primary";
const errorBorder = "border-error focus-visible:outline-error";

export function Select({
  label,
  placeholder,
  helperText,
  error,
  id,
  required,
  value,
  defaultValue,
  className,
  children,
  ...rest
}: SelectProps) {
  const generatedId = useId();
  const selectId = id ?? generatedId;
  const messageId = `${selectId}-message`;

  // An error replaces the helper text.
  const message = error || helperText;
  const messageColour = error ? "text-error" : "text-muted-foreground";
  const borderStyles = error ? errorBorder : normalBorder;

  const fieldClasses = [
    sizeAndShape,
    textStyles,
    removeBrowserArrow,
    placeholderColour,
    focusStyles,
    disabledStyles,
    borderStyles,
  ].join(" ");

  // With a placeholder and nothing chosen yet, start on the placeholder.
  // Without this, the browser would start on the first real option.
  const startsOnPlaceholder =
    placeholder !== undefined &&
    value === undefined &&
    defaultValue === undefined;
  const startingValue = startsOnPlaceholder ? "" : defaultValue;

  return (
    <div className={className}>
      <label
        htmlFor={selectId}
        className="mb-2 block text-sm font-medium text-foreground"
      >
        {label}
        {required && (
          <span aria-hidden="true" className="text-error">
            {" *"}
          </span>
        )}
      </label>

      {/* relative: lets the chevron sit on top of the field's right edge. */}
      <div className="relative">
        <select
          data-field
          id={selectId}
          required={required}
          value={value}
          defaultValue={startingValue}
          aria-invalid={error ? true : undefined}
          aria-describedby={message ? messageId : undefined}
          className={fieldClasses}
          {...rest}
        >
          {placeholder !== undefined && (
            // Required field: the placeholder can't be chosen again (SE2).
            // Optional field: choosing it again clears the choice.
            <option value="" disabled={required}>
              {placeholder}
            </option>
          )}
          {children}
        </select>

        {/* Decorative. pointer-events-none lets clicks pass through to the select underneath. */}
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-muted-foreground"
        />
      </div>

      {message && (
        <p id={messageId} className={`mt-1.5 text-sm ${messageColour}`}>
          {message}
        </p>
      )}
    </div>
  );
}
