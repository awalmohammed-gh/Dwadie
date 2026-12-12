import { useId, type ComponentProps } from "react";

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
  label: string;
  type?: InputType;
  helperText?: string;
  error?: string;
  // Input sets these itself. Typed never so they cannot be passed (same lesson as IconButton).
  "aria-invalid"?: never;
  "aria-describedby"?: never;
};

// 48px white field with 16px text (IN5). The focus ring comes from the global
// :focus-visible outline; outline-offset-0 removes its gap so it sits on the border (IN2).
const fieldBaseClasses =
  "h-12 w-full rounded-control border bg-surface px-4 text-base text-foreground " +
  "transition-colors duration-150 placeholder:text-muted-foreground focus-visible:outline-offset-0 " +
  "disabled:cursor-not-allowed disabled:border-border disabled:bg-muted disabled:text-muted-foreground";

// hover: (not enabled:hover:) so the focus border still wins while the mouse is over the field.
const fieldNormalClasses =
  "border-input hover:border-muted-foreground focus-visible:border-primary";
const fieldErrorClasses = "border-error focus-visible:outline-error";

export function Input({
  label,
  type = "text",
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
      <input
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
