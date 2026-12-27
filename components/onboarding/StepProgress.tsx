import { StepIndicatorItem, type StepStatus } from "@/components/onboarding/StepIndicatorItem";

// Where the vendor is in the store setup (6.3).
// In wider panels: every step in a row, joined by lines that turn green as steps
// are done (PS1).
// On phones: "Step 2 of 4", the step's name and a thin bar that fills up
// (PS2), because four labelled steps don't fit in 360px.
//
// Server Component (PS4): it only shows what it is given.

type StepProgressProps = {
  /** The steps' short names, in order, e.g. ["Business", "Contact"]. */
  labels: string[];
  /** Which step is happening now, counted from 0. */
  currentIndex: number;
  /** For layout only. */
  className?: string;
};

function statusOf(index: number, currentIndex: number): StepStatus {
  if (index < currentIndex) {
    return "completed";
  }
  if (index === currentIndex) {
    return "current";
  }
  return "upcoming";
}

// ── Styles ───────────────────────────────────────────────────

// The row of steps (PS1): only from 640px.
const desktopListStyles = "hidden items-center gap-3 @min-[27rem]:flex";
// Until there is room for every name, only the current step's shows.
const otherLabelStyles = "@max-[42rem]:sr-only";

// The line between two steps: fills the space left, 2px, rounded. Green once
// the step before it is done, light grey until then.
const connectorBaseStyles = "h-0.5 min-w-4 flex-1 rounded-full";
const connectorDoneStyles = "bg-primary";
const connectorToDoStyles = "bg-border";

// The phone version (PS2): only below 640px.
const mobileStyles = "@min-[27rem]:hidden";

// "Step 2 of 4" in 13px grey, the step's name in 14px dark semibold.
const mobileCountStyles = "text-[0.8125rem] text-muted-foreground";
const mobileLabelStyles = "text-sm font-semibold text-foreground";

// The bar: 6px tall, light grey, rounded, with a dark green part that
// grows with each step.
const barTrackStyles = "mt-2 h-1.5 overflow-hidden rounded-full bg-muted";
const barFillStyles = "h-full rounded-full bg-primary transition-[width] duration-300";

export function StepProgress({ labels, currentIndex, className }: StepProgressProps) {
  const stepCount = labels.length;
  const stepNumber = currentIndex + 1;
  // The bar shows the current step as reached: step 1 of 4 is a quarter.
  const filledPercent = (stepNumber / stepCount) * 100;

  return (
    <nav aria-label="Setup progress" className={["@container", className].filter(Boolean).join(" ")}>
      {/* An ordered list, so screen readers say "4 items". */}
      <ol className={desktopListStyles}>
        {labels.map((label, index) => {
          const status = statusOf(index, currentIndex);
          const isLast = index === stepCount - 1;
          const connectorColour = index < currentIndex ? connectorDoneStyles : connectorToDoStyles;

          return (
            <li
              key={label}
              aria-current={status === "current" ? "step" : undefined}
              // Every item but the last stretches, so the lines share the
              // space evenly and the last label sits at the right edge.
              className={isLast ? "flex items-center" : "flex flex-1 items-center gap-3"}
            >
              <StepIndicatorItem
                number={index + 1}
                label={label}
                status={status}
                labelClassName={status === "current" ? undefined : otherLabelStyles}
              />
              {!isLast && (
                <span aria-hidden="true" className={`${connectorBaseStyles} ${connectorColour}`} />
              )}
            </li>
          );
        })}
      </ol>

      {/* Phones. */}
      <div className={mobileStyles}>
        <p className={mobileCountStyles}>
          Step {stepNumber} of {stepCount}
        </p>
        <p className={mobileLabelStyles}>{labels[currentIndex]}</p>
        {/* The bar repeats what the text says, so screen readers skip it. */}
        <div aria-hidden="true" className={barTrackStyles}>
          <div className={barFillStyles} style={{ width: `${filledPercent}%` }} />
        </div>
      </div>
    </nav>
  );
}
