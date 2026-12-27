import { useId, type ComponentProps, type ReactNode } from "react";

type InputType =
  | "text"
  | "email"
  | "password"
  | "tel"
  | "number"
  | "url"
  | "search";

type InputProps = Omit<
  ComponentProps<"input">,
  "type" | "children" | "aria-invalid" | "aria-describedby"
> & {
  /** Words, or words with a lighter part such as "(optional)". */
  label: ReactNode;
  type?: InputType;
  /** A soft grey fill that turns white on focus, for the sign in pages
      (Phase 5 redesign, RD3). Defaults to false: white. */
  filled?: boolean;
  helperText?: string;
  error?: string;
  // Input sets these itself. Typed never so they cannot be passed (same lesson as IconButton).
  "aria-invalid"?: never;
  "aria-describedby"?: never;
};

// 48px white field with 16px text (IN5). The focus ring comes from the global
// :focus-visible outline; outline-offset-0 removes its gap so it sits on the border (IN2).
// The field styles are exported so PasswordField (5.5) looks exactly the same.
// The fill colour is kept apart from the base, so the white and soft looks
// never fight over the background.
export const fieldBaseClasses =
  "h-12 w-full rounded-control border px-4 text-base text-foreground " +
  "transition-colors duration-150 placeholder:text-muted-foreground focus-visible:outline-offset-0 " +
  "disabled:cursor-not-allowed disabled:border-border disabled:bg-muted disabled:text-muted-foreground";

// hover: (not enabled:hover:) so the focus border still wins while the mouse is over the field.
export const fieldNormalClasses =
  "border-input hover:border-muted-foreground focus-visible:border-primary";
export const fieldErrorClasses = "border-error focus-visible:outline-error";

// The fill (RD3): white by default; or the page background's soft off-white
// (#f7f8f2), turning white on focus. The grey edge stays, so the box is still
// clear against white (3.30:1).
export const fieldWhiteClasses = "bg-surface";
export const fieldFilledClasses = "bg-background focus-visible:bg-surface";

export function Input({
  label,
  type = "text",
  filled = false,
  helperText,
  error,
  id,
  required,
  className,
  ...rest
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const messageId = `${inputId}-message`;
  const message = error || helperText;
  const fieldClasses = [
    fieldBaseClasses,
    filled ? fieldFilledClasses : fieldWhiteClasses,
    error ? fieldErrorClasses : fieldNormalClasses,
  ].join(" ");

  return (
    <div className={className}>
      <label
        htmlFor={inputId}
        className="mb-2 block text-sm font-medium text-foreground"
      >
        {label}
        {required && (
          <span aria-hidden="true" className="text-error">
            {" *"}
          </span>
        )}
      </label>
      {/* data-field: a store's design can restyle the box (17.50). */}
      <input
        data-field
        id={inputId}
        type={type}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={message ? messageId : undefined}
        className={fieldClasses}
        {...rest}
      />
      {message && (
        <p
          id={messageId}
          className={`mt-1.5 text-sm ${error ? "text-error" : "text-muted-foreground"}`}
        >
          {message}
        </p>
      )}
    </div>
  );
}
