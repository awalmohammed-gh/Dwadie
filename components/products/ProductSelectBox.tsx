import { Check, Minus } from "lucide-react";

// The tick box that chooses a product in the list (18.1). It has no visible
// words, so it can't be the approved Checkbox; it looks the same.

type ProductSelectBoxProps = {
  /** For screen readers, e.g. "Select Ankara Dress". */
  label: string;
  checked: boolean;
  /** Some, but not all, are chosen: a line instead of a tick. */
  isPartial?: boolean;
  onChange: (checked: boolean) => void;
};

// The box is 20px; the area around it that can be pressed is 44px.
const pressAreaStyles = "relative grid size-11 cursor-pointer place-items-center";
const boxStyles =
  "peer size-5 cursor-pointer appearance-none rounded border-2 border-input bg-surface " +
  "transition-colors duration-150 hover:border-muted-foreground checked:border-primary " +
  "checked:bg-primary indeterminate:border-primary indeterminate:bg-primary";
const markStyles =
  "pointer-events-none absolute inset-0 m-auto size-3.5 text-surface opacity-0";

export function ProductSelectBox({
  label,
  checked,
  isPartial = false,
  onChange,
}: ProductSelectBoxProps) {
  // "Partly ticked" can only be set on the element itself, not in the HTML.
  function showPartial(box: HTMLInputElement | null) {
    if (box !== null) {
      box.indeterminate = isPartial;
    }
  }

  return (
    <label className={pressAreaStyles}>
      <span className="sr-only">{label}</span>
      <input
        ref={showPartial}
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className={boxStyles}
      />
      <Check
        aria-hidden="true"
        strokeWidth={3}
        className={`${markStyles} peer-checked:not-peer-indeterminate:opacity-100`}
      />
      <Minus
        aria-hidden="true"
        strokeWidth={3}
        className={`${markStyles} peer-indeterminate:opacity-100`}
      />
    </label>
  );
}
