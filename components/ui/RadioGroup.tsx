import { useId, type ChangeEvent, type ReactNode } from "react";

/** One choice in the group. */
type RadioGroupOption = {
  /** Sent with the form when this option is chosen, e.g. "express". */
  value: string;
  /** Text next to the circle. Can include a link. */
  label: ReactNode;
  /** Grey line under the label, e.g. "Next working day". */
  description?: string;
  /** Makes only this option unavailable. */
  disabled?: boolean;
};

type RadioGroupProps = {
  /** The question, shown above the options, e.g. "Delivery speed". */
  legend: string;
  /** Shared by all options; the form field name. */
  name: string;
  /** The choices, shown top to bottom. */
  options: RadioGroupOption[];
  /** Pre-selected option when the page does not control the value. */
  defaultValue?: string;
  /** Selected option when the page controls the value (needs onChange). */
  value?: string;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  /** Disables every option. */
  disabled?: boolean;
  /** Grey hint under the legend. */
  helperText?: string;
  /** Red message under the options. */
  error?: string;
  /** For layout only (outer spacing or width). */
  className?: string;
};

// ── Circle styles ────────────────────────────────────────────
// The circle is the real <input type="radio">, restyled. appearance-none removes the browser's drawing.

// 20px circle, 2px edge, white inside (RA2). mt-0.5 lines it up with the first line of 16px text.
const circleShape =
  "peer mt-0.5 size-5 shrink-0 appearance-none rounded-full border-2 bg-surface cursor-pointer " +
  "transition-colors duration-150 disabled:cursor-not-allowed";

// Selected: green edge (the green dot is a separate element, below).
const selectedEdge = "checked:border-primary";

// Hover anywhere on the row. Each rule says exactly when it applies, so they cannot fight
// (same approach as Checkbox): enabled + not-checked / checked.
const normalEdge =
  "border-input " +
  "group-hover:enabled:not-checked:border-muted-foreground " +
  "group-hover:enabled:checked:border-primary-hover";

// Error: red edge while not selected. Hover doesn't turn it grey.
const errorEdge =
  "border-error group-hover:enabled:checked:border-primary-hover";

// 10px green dot in the centre. Hidden until this radio is selected (peer-checked).
// It darkens on row hover only when the radio is selected and enabled.
const dotStyles =
  "pointer-events-none absolute inset-0 m-auto size-2.5 rounded-full bg-primary " +
  "opacity-0 peer-checked:opacity-100 " +
  "group-hover:peer-enabled:peer-checked:bg-primary-hover";

// ── One option row (helper, used only in this file) ──────────

type RadioOptionProps = {
  option: RadioGroupOption;
  inputId: string;
  name: string;
  required?: boolean;
  hasError: boolean;
  /** Set when the page controls the value. */
  isChecked?: boolean;
  /** Set when the page does not control the value. */
  isDefaultChecked?: boolean;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
};

function RadioOption({
  option,
  inputId,
  name,
  required,
  hasError,
  isChecked,
  isDefaultChecked,
  onChange,
}: RadioOptionProps) {
  const descriptionId = `${inputId}-description`;
  const edgeStyles = hasError ? errorEdge : normalEdge;
  const circleClasses = [circleShape, selectedEdge, edgeStyles].join(" ");

  // A single unavailable option fades on its own (RA5).
  // When the whole group is disabled, the fieldset fades instead.
  const rowClasses = option.disabled ? "opacity-50" : undefined;

  return (
    <div className={rowClasses}>
      {/* The whole row is clickable and at least 44px tall. */}
      <label
        htmlFor={inputId}
        className="group flex min-h-11 cursor-pointer items-start gap-3 py-2.5 has-disabled:cursor-not-allowed"
      >
        <span className="relative flex shrink-0">
          <input
            id={inputId}
            type="radio"
            name={name}
            value={option.value}
            checked={isChecked}
            defaultChecked={isDefaultChecked}
            onChange={onChange}
            required={required}
            disabled={option.disabled}
            aria-describedby={option.description ? descriptionId : undefined}
            className={circleClasses}
          />
          <span aria-hidden="true" className={dotStyles} />
        </span>
        <span className="text-base text-foreground">{option.label}</span>
      </label>

      {/* Outside the label so it's not read twice. pl-8 lines it up with the label text. */}
      {option.description && (
        <p
          id={descriptionId}
          className="-mt-2 pl-8 text-sm text-muted-foreground"
        >
          {option.description}
        </p>
      )}
    </div>
  );
}

// ── The group ────────────────────────────────────────────────

export function RadioGroup({
  legend,
  name,
  options,
  defaultValue,
  value,
  onChange,
  required,
  disabled,
  helperText,
  error,
  className,
}: RadioGroupProps) {
  const groupId = useId();
  const helperId = `${groupId}-helper`;
  const errorId = `${groupId}-error`;

  // Connect the helper and/or error to the whole group (RAT3).
  const describedByIds: string[] = [];
  if (helperText) describedByIds.push(helperId);
  if (error) describedByIds.push(errorId);
  const describedBy =
    describedByIds.length > 0 ? describedByIds.join(" ") : undefined;

  // The page either controls the selection (value) or just sets a starting one (defaultValue).
  const isControlled = value !== undefined;

  // min-w-0: a fieldset otherwise refuses to shrink below its content on narrow screens.
  // disabled:opacity-50 fades everything when the whole group is disabled (RA5).
  const fieldsetClasses = ["min-w-0 disabled:opacity-50", className]
    .filter(Boolean)
    .join(" ");

  return (
    <fieldset
      disabled={disabled}
      aria-describedby={describedBy}
      className={fieldsetClasses}
    >
      <legend className="text-sm font-medium text-foreground">
        {legend}
        {required && (
          <span aria-hidden="true" className="text-error">
            {" *"}
          </span>
        )}
      </legend>

      {helperText && (
        <p id={helperId} className="mt-1 text-sm text-muted-foreground">
          {helperText}
        </p>
      )}

      <div className="mt-2">
        {options.map((option, index) => {
          const inputId = `${groupId}-${index}`;
          const isSelected = isControlled
            ? option.value === value
            : option.value === defaultValue;

          return (
            <RadioOption
              key={option.value}
              option={option}
              inputId={inputId}
              name={name}
              required={required}
              hasError={Boolean(error)}
              isChecked={isControlled ? isSelected : undefined}
              isDefaultChecked={isControlled ? undefined : isSelected}
              onChange={onChange}
            />
          );
        })}
      </div>

      {error && (
        <p id={errorId} className="mt-1 text-sm text-error">
          {error}
        </p>
      )}
    </fieldset>
  );
}
