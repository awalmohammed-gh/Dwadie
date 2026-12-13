import { FaqItem } from "@/components/landing/FaqItem";
import type { FaqEntry } from "@/lib/types";

// Server Component (3.26): no state or browser code.
// The FAQ list: approved FaqItems (3.25), unchanged, in one white box.
//
// Where the open/closed state lives: in each item, not here. Every FaqItem
// is a <details> element that the browser opens and closes by itself, so the
// group keeps no state and sends no JavaScript. Several answers can be open
// at once, which suits readers comparing answers.

type FaqGroupProps = {
  /** The questions to show, in order, e.g. `sampleFaqs` from lib/faqs.ts. */
  items: FaqEntry[];
  /** For layout only (outer spacing), e.g. from the landing page (3.33). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────
//   mx-auto w-full max-w-200 → at most 800px wide, centred
//   rounded-2xl              → 16px corners
//   border border-border     → 1px #E2E8E3
//   bg-surface               → white, like the items
//   px-6                     → 24px left and right, so the questions and
//                              their dividing lines sit inside the box
const groupStyles =
  "mx-auto w-full max-w-200 rounded-2xl border border-border bg-surface px-6";

export function FaqGroup({ items, className }: FaqGroupProps) {
  const groupClasses = [groupStyles, className].filter(Boolean).join(" ");

  // Each question is unique, so it's a stable key.
  return (
    <div className={groupClasses}>
      {items.map((item) => (
        <FaqItem key={item.question} question={item.question} answer={item.answer} />
      ))}
    </div>
  );
}
