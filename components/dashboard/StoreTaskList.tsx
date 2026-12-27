import Link from "next/link";
import { Check } from "lucide-react";
import { CopyLinkLabel } from "@/components/dashboard/CopyLinkLabel";
import type { CopyState } from "@/components/dashboard/useCopyStoreLink";
import type { StoreTask } from "@/lib/new-store";

// "Get your store ready" (17.37): how much is done, and every step with its
// own button. The first step still open has the green button, so there is
// always one clear thing to do next.
//
// Screen readers hear "Done:" or "Not done:" before each step, as on the
// overview's Storefront checklist.
//
// Server Component: no state.

type StoreTaskListProps = {
  tasks: StoreTask[];
  copyState: CopyState;
  onCopyLink: () => void;
};

// ── Styles ───────────────────────────────────────────────────

const cardStyles = "rounded-xl border border-border bg-surface";
const headerStyles = "border-b border-border p-5 sm:px-6";
const titleRowStyles = "flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1";
const titleStyles = "font-heading text-lg font-bold text-foreground";
const countStyles = "text-[13.5px] font-semibold text-primary tabular-nums";

// The progress bar: 6px tall, one part for each step.
const barStyles = "mt-3 flex gap-1";
const barPartStyles = "h-1.5 flex-1 rounded-full";

// One step: the mark and words on the left, the button on the right; the
// button goes under the words on phones.
const listStyles = "divide-y divide-border";
const rowStyles =
  "grid grid-cols-[auto_minmax(0,1fr)] gap-x-3.5 gap-y-3 p-5 sm:px-6 " +
  "sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-center";

// Done: a filled circle with a tick. Open: an empty circle.
const markStyles = "mt-0.5 inline-flex size-6 items-center justify-center rounded-full sm:mt-0";
const doneMarkStyles = `${markStyles} bg-primary text-surface`;
const openMarkStyles = `${markStyles} border-[1.75px] border-input`;

const labelStyles = "text-[15px] font-semibold text-foreground";
const doneLabelStyles = "text-[15px] font-medium text-muted-foreground";
const reasonStyles = "mt-0.5 text-[13.5px] leading-5 text-muted-foreground";

// The buttons: 44px tall, 144px wide from 640px so they line up.
const buttonStyles =
  "col-start-2 inline-flex min-h-11 w-fit items-center justify-center gap-1.5 rounded-lg px-4 " +
  "text-[13.5px] font-semibold transition-colors sm:col-start-3 sm:w-36";
const nextButtonStyles = `${buttonStyles} bg-primary text-surface hover:bg-primary-hover`;
const laterButtonStyles =
  `${buttonStyles} border border-border bg-surface text-foreground hover:bg-muted`;

export function StoreTaskList({ tasks, copyState, onCopyLink }: StoreTaskListProps) {
  const doneCount = tasks.filter(({ done }) => done).length;
  const nextTask = tasks.find(({ done }) => !done);

  return (
    <section aria-labelledby="store-tasks-heading" className={cardStyles}>
      <div className={headerStyles}>
        <div className={titleRowStyles}>
          <h2 id="store-tasks-heading" className={titleStyles}>
            Get your store ready
          </h2>
          <p className={countStyles}>
            {doneCount} of {tasks.length} done
          </p>
        </div>
        {/* The words above say the same. */}
        <div aria-hidden="true" className={barStyles}>
          {tasks.map(({ id }, index) => (
            <span
              key={id}
              className={`${barPartStyles} ${index < doneCount ? "bg-primary" : "bg-muted"}`}
            />
          ))}
        </div>
      </div>

      <ol role="list" className={listStyles}>
        {tasks.map((task) => (
          <li key={task.id} className={rowStyles}>
            <span aria-hidden="true" className={task.done ? doneMarkStyles : openMarkStyles}>
              {task.done && <Check className="size-3.5 stroke-[2.75]" />}
            </span>
            <div>
              <h3 className={task.done ? doneLabelStyles : labelStyles}>
                <span className="sr-only">{task.done ? "Done: " : "Not done: "}</span>
                {task.label}
              </h3>
              {!task.done && <p className={reasonStyles}>{task.reason}</p>}
            </div>

            {!task.done && task.href !== undefined && (
              <Link
                href={task.href}
                className={task === nextTask ? nextButtonStyles : laterButtonStyles}
              >
                {task.actionLabel}
              </Link>
            )}
            {!task.done && task.href === undefined && (
              <button type="button" onClick={onCopyLink} className={laterButtonStyles}>
                <CopyLinkLabel copyState={copyState} />
              </button>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
