import { useEffect, useRef, type ReactNode } from "react";
import { Check } from "lucide-react";

// One step of a Tech store's checkout (17.46), in one of three states:
//
//   open      its boxes show, with a bright edge
//   finished  one line with a tick, what was filled in and "Change"
//   waiting   its number and name, until the steps before it are done
//
// Used inside TechCheckout, a Client Component.

type TechCheckoutStepProps = {
  number: number;
  /** How many steps there are. */
  total: number;
  title: string;
  isOpen: boolean;
  isFinished: boolean;
  /** What was filled in, on the finished line. */
  summary?: string;
  onOpen: () => void;
  /** Moves the keyboard to the step when it opens, because the button that
      was pressed is gone. False for the step the page starts with. */
  takesFocus: boolean;
  children: ReactNode;
};

// ── Styles ───────────────────────────────────────────────────

const cardStyles = "scroll-mt-4 rounded-xl border bg-surface p-4 sm:p-6";
const openStyles = "border-store-action ring-1 ring-store-action";

const markStyles =
  "grid size-8 shrink-0 place-items-center rounded-lg font-heading text-[15px] font-bold tabular-nums";
const markColours = {
  open: "bg-store-action text-surface",
  finished: "bg-success-soft text-success-strong",
  waiting: "bg-store-band text-muted-foreground",
};

const changeStyles =
  "inline-flex min-h-11 shrink-0 items-center rounded-control px-2 text-[15px] font-semibold " +
  "text-store-action underline-offset-4 hover:underline";

function stateOf(isOpen: boolean, isFinished: boolean): keyof typeof markColours {
  if (isOpen) {
    return "open";
  }
  return isFinished ? "finished" : "waiting";
}

export function TechCheckoutStep({
  number,
  total,
  title,
  isOpen,
  isFinished,
  summary,
  onOpen,
  takesFocus,
  children,
}: TechCheckoutStepProps) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (isOpen && takesFocus) {
      heading.current?.focus();
    }
  }, [isOpen, takesFocus]);

  const state = stateOf(isOpen, isFinished);

  return (
    <li
      aria-current={isOpen ? "step" : undefined}
      className={`${cardStyles} ${isOpen ? openStyles : "border-border"}`}
    >
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className={`${markStyles} ${markColours[state]}`}>
          {state === "finished" ? <Check strokeWidth={3} className="size-4.5" /> : number}
        </span>
        <div className="min-w-0 flex-1">
          <h2
            ref={heading}
            tabIndex={-1}
            className={`font-heading text-lg leading-snug font-bold focus:outline-none lg:text-xl ${
              state === "waiting" ? "text-muted-foreground" : "text-foreground"
            }`}
          >
            <span className="sr-only">
              Step {number} of {total}:{" "}
            </span>
            {title}
            {state === "finished" && <span className="sr-only">, finished</span>}
          </h2>
          {state === "finished" && (
            <p className="text-[15px] leading-6 wrap-break-word text-muted-foreground">{summary}</p>
          )}
        </div>
        {state === "finished" && (
          <button type="button" onClick={onOpen} className={changeStyles}>
            Change<span className="sr-only"> {title.toLowerCase()}</span>
          </button>
        )}
      </div>

      {isOpen && <div className="mt-5 lg:mt-6">{children}</div>}
    </li>
  );
}
