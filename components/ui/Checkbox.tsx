import { useId, type ComponentProps, type ReactNode } from "react";
import { Check } from "lucide-react";

type CheckboxProps = Omit<
  ComponentProps<"input">,
  "type" | "children" | "aria-invalid" | "aria-describedby"
> & {
  /** Text next to the box. Can include a link, e.g. "I accept the <a>terms</a>". */
  label: ReactNode;
  /** Grey line under the label. */
  description?: string;
  /** Red message under the checkbox. When set, the checkbox is marked invalid. */
  error?: string;
  // Checkbox sets these itself. Typed never so they cannot be passed (same lesson as IconButton).
  "aria-invalid"?: never;
  "aria-describedby"?: never;
};

// ── Box styles ───────────────────────────────────────────────
// The box is the real <input>, restyled. appearance-none removes the browser's own drawing.

// 20px box, 4px corners, 2px edge, white inside (CB2).
// mt-0.5 lines the box up with the first line of 16px text.
const boxShape =
  "peer mt-0.5 size-5 shrink-0 appearance-none rounded border-2 bg-surface cursor-pointer";

// Checked: green fill and green edge (the white tick is drawn by the Check icon).
const checkedStyles = "checked:border-primary checked:bg-primary";

// Colours change smoothly. The focus outline keeps its 2px gap, like buttons (CB5).
const motionStyles = "transition-colors duration-150";

const disabledStyles = "disabled:cursor-not-allowed";

// Edge colour when not checked, plus hover anywhere on the row (group-hover).
// Each hover rule says exactly when it applies, so the rules cannot fight:
//   enabled               → the box can be used
//   not-checked / checked → which look is being darkened
const normalEdge =
  "border-input " +
  "group-hover:enabled:not-checked:border-muted-foreground " +
  "group-hover:enabled:checked:border-primary-hover group-hover:enabled:checked:bg-primary-hover";

// Error: red edge while unchecked. Hover doesn't turn it grey.
const errorEdge =
  "border-error " +
  "group-hover:enabled:checked:border-primary-hover group-hover:enabled:checked:bg-primary-hover";

// White tick on top of the box. Hidden until the box is checked (peer-checked).
// pointer-events-none lets clicks pass through to the real checkbox.
const tickStyles =
  "pointer-events-none absolute inset-0 m-auto size-3.5 text-surface opacity-0 peer-checked:opacity-100";

export function Checkbox({
  label,
  description,
  error,
  id,
  required,
  className,
  ...rest
}: CheckboxProps) {
  const generatedId = useId();
  const checkboxId = id ?? generatedId;
  const descriptionId = `${checkboxId}-description`;
  const errorId = `${checkboxId}-error`;

  // Connect whichever extra texts exist, e.g. "«id»-description «id»-error".
  const describedByIds: string[] = [];
  if (description) describedByIds.push(descriptionId);
  if (error) describedByIds.push(errorId);
  const describedBy =
    describedByIds.length > 0 ? describedByIds.join(" ") : undefined;

  const edgeStyles = error ? errorEdge : normalEdge;
  const boxClasses = [
    boxShape,
    checkedStyles,
    motionStyles,
    disabledStyles,
    edgeStyles,
  ].join(" ");

  // has-disabled: fade the whole checkbox (box, label, description) when the input is disabled (CB6).
  const wrapperClasses = ["has-disabled:opacity-50", className]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={wrapperClasses}>
      {/* The whole row is clickable and at least 44px tall (CB3). */}
      <label
        htmlFor={checkboxId}
        className="group flex min-h-11 cursor-pointer items-start gap-3 py-2.5 has-disabled:cursor-not-allowed"
      >
        <span className="relative flex shrink-0">
          <input
            id={checkboxId}
            type="checkbox"
            required={required}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy}
            className={boxClasses}
            {...rest}
          />
          <Check aria-hidden="true" strokeWidth={3} className={tickStyles} />
        </span>

        <span className="text-base text-foreground">
          {label}
          {required && (
            <span aria-hidden="true" className="text-error">
              {" *"}
            </span>
          )}
        </span>
      </label>

      {/* Outside the label so it's not read twice (CBT3). pl-8 lines it up with the label text. */}
      {description && (
        <p
          id={descriptionId}
          className="-mt-2 pl-8 text-sm text-muted-foreground"
        >
          {description}
        </p>
      )}
      {error && (
        <p id={errorId} className="mt-1 pl-8 text-sm text-error">
          {error}
        </p>
      )}
    </div>
  );
}
