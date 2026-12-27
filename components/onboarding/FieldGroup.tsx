import type { ReactNode } from "react";

// A box that holds two parts side by side, like "dwadie.co/" and the typed
// link (6.7), or the country code and the number (6.9), with a label above
// and a message below (FG1). It looks exactly like the approved Input: 48px,
// 10px corners, the same grey edge, green on focus and red on error.
//
// Server Component (FG3): it only frames what it is given. The field inside
// sets its own id, name and aria-describedby, using the ids given here.

type FieldGroupProps = {
  /** The label above the box, e.g. "Store link". */
  label: string;
  /** The id of the box's main input, so the label points at it. */
  inputId: string;
  /** The id the message below gets, for the input's aria-describedby. */
  messageId: string;
  /** The grey helper line, replaced by the error when there is one. */
  helperText?: string;
  error?: string;
  /** Shows the same star as the approved Input. */
  required?: boolean;
  /** The two parts. */
  children: ReactNode;
  /** For layout only. */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// The box (FG1): 48px, full width, white, 10px corners, a 1px edge.
// overflow-hidden keeps the inner parts inside the rounded corners.
const boxBaseStyles =
  "flex h-12 w-full overflow-hidden rounded-control border bg-surface transition-colors duration-150";

// The focus ring (FG2) goes round the whole box, not the part inside it:
// when anything inside has keyboard focus, the box shows the 2px outline,
// right on its edge like the approved Input.
const boxFocusStyles = "has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-0";

// Edge colours, the same as the approved Input.
const boxNormalStyles =
  "border-input hover:border-muted-foreground has-[:focus-visible]:border-primary " +
  "has-[:focus-visible]:outline-primary";
const boxErrorStyles = "border-error has-[:focus-visible]:outline-error";

/** The typed part inside the box: fills the space left, no edge or outline
    of its own (the box has them), 16px text. */
export const fieldGroupInputStyles =
  "h-full min-w-0 flex-1 bg-transparent px-4 text-base text-foreground " +
  "placeholder:text-muted-foreground focus-visible:outline-none";

export function FieldGroup({
  label,
  inputId,
  messageId,
  helperText,
  error,
  required = false,
  children,
  className,
}: FieldGroupProps) {
  const message = error || helperText;
  const edgeStyles = error ? boxErrorStyles : boxNormalStyles;
  const messageColour = error ? "text-error" : "text-muted-foreground";

  return (
    <div className={className}>
      {/* The same label as the approved Input: 14px, medium, 8px above. */}
      <label htmlFor={inputId} className="mb-2 block text-sm font-medium text-foreground">
        {label}
        {required && (
          <span aria-hidden="true" className="text-error">
            {" *"}
          </span>
        )}
      </label>
      <div data-field className={`${boxBaseStyles} ${boxFocusStyles} ${edgeStyles}`}>
        {children}
      </div>
      {message && (
        <p id={messageId} className={`mt-1.5 text-sm ${messageColour}`}>
          {message}
        </p>
      )}
    </div>
  );
}
