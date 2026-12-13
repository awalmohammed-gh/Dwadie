import { ChevronDown } from "lucide-react";

// Server Component (3.25): no state or JavaScript of its own.
// One question and its answer, opened and closed by the browser's built-in
// <details> and <summary> elements.
// Why <details>: the browser handles the click, Enter and Space keys, and
// tells screen readers whether the item is expanded or collapsed. The
// open/closed state lives in each item (in the browser), so no JavaScript
// is sent to the page. The answer is also found by the browser's
// "find in page", which opens the item.

type FaqItemProps = {
  question: string;
  answer: string;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────
//   group               → lets the chevron react to the item being open
//   border-b border-border → neutral 1px #E2E8E3 line under each item
//   last:border-b-0     → …except the last one in the group, whose box edge
//                         already closes it off
//   bg-surface          → white
const itemStyles = "group border-b border-border last:border-b-0 bg-surface";

//   flex items-center justify-between gap-4 → question left, chevron right,
//                                             at least 16px apart
//   py-5                → 20px above and below
//   cursor-pointer      → shows it can be clicked
//   list-none [&::-webkit-details-marker]:hidden
//                       → hides the browser's own triangle (the second part
//                         is for Safari), since the chevron replaces it
//   rounded-sm          → slightly rounded focus outline
//   text-base font-semibold text-foreground → 16px, weight 600, #17221E
const questionStyles =
  "flex items-center justify-between gap-4 py-5 " +
  "cursor-pointer list-none [&::-webkit-details-marker]:hidden rounded-sm " +
  "text-base font-semibold text-foreground";

//   size-5 shrink-0              → 20px, never squeezed by a long question
//   text-muted-foreground        → #64756C
//   transition-transform duration-200 → turns over 200ms
//   group-open:rotate-180        → points up while the answer is showing
//   motion-reduce:transition-none → turns instantly if reduced motion is on
const chevronStyles =
  "size-5 shrink-0 text-muted-foreground " +
  "transition-transform duration-200 group-open:rotate-180 " +
  "motion-reduce:transition-none";

//   pb-5             → 20px under the answer, matching the question's padding
//   pr-9             → stays clear of the chevron column (20px + 16px gap)
//   text-[0.9375rem] → 15px (Tailwind has no 15px size)
//   leading-relaxed  → 1.625 line height
//   text-muted-foreground → #64756C (4.88 : 1 on white)
const answerStyles =
  "pb-5 pr-9 text-[0.9375rem] leading-relaxed text-muted-foreground";

export function FaqItem({ question, answer, className }: FaqItemProps) {
  const itemClasses = [itemStyles, className].filter(Boolean).join(" ");

  return (
    <details className={itemClasses}>
      <summary className={questionStyles}>
        {question}
        <ChevronDown aria-hidden="true" className={chevronStyles} />
      </summary>
      <p className={answerStyles}>{answer}</p>
    </details>
  );
}
