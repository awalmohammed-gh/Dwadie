import { Check } from "lucide-react";

// One step in the step progress (6.2): a 32px numbered circle and a 14px
// label beside it. Green when the step is done (with a tick) or happening
// now; white with a grey edge when it is still to come.
//
// Server Component (SI4): it only shows what it is given.

export type StepStatus = "completed" | "current" | "upcoming";

type StepIndicatorItemProps = {
  /** The step's number, from 1. */
  number: number;
  /** The step's short name, e.g. "Business". */
  label: string;
  status: StepStatus;
  /** To hide the name where there is no room. Screen readers still hear it. */
  labelClassName?: string;
  /** For layout only. */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// The row: circle and label side by side, 8px apart.
const rowStyles = "flex items-center gap-2";

// The circle (SI1): 32px, round, 14px semibold number in the middle.
const circleBaseStyles =
  "flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold";

// Each status (SI2):
// completed: dark green with a white tick.
// current: dark green with a white number and a pale green ring around it,
//   so "now" stands out from "done".
// upcoming: white with a grey edge and a grey number.
const circleStatusStyles: Record<StepStatus, string> = {
  completed: "bg-primary text-surface",
  current: "bg-primary text-surface ring-4 ring-primary-soft",
  upcoming: "border border-input bg-surface text-muted-foreground",
};

// The label (SI1): 14px. Dark for done and current (current also bold),
// grey for steps still to come.
const labelBaseStyles = "text-sm";
const labelStatusStyles: Record<StepStatus, string> = {
  completed: "font-medium text-foreground",
  current: "font-semibold text-foreground",
  upcoming: "font-medium text-muted-foreground",
};

// What screen readers hear after the label (SI3).
const statusWords: Record<StepStatus, string> = {
  completed: "completed",
  current: "current step",
  upcoming: "not started",
};

export function StepIndicatorItem({
  number,
  label,
  status,
  labelClassName = "",
  className,
}: StepIndicatorItemProps) {
  const rowClasses = [rowStyles, className].filter(Boolean).join(" ");

  return (
    <div className={rowClasses}>
      <span aria-hidden="true" className={`${circleBaseStyles} ${circleStatusStyles[status]}`}>
        {status === "completed" ? <Check className="size-4" strokeWidth={3} /> : number}
      </span>
      <span className={`${labelBaseStyles} ${labelStatusStyles[status]} ${labelClassName}`}>
        <span className="sr-only">Step {number}: </span>
        {label}
        <span className="sr-only">, {statusWords[status]}</span>
      </span>
    </div>
  );
}
