import { ChevronDown } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { sampleFaqs } from "@/lib/faqs";

// Landing page section 6 (3.41): "Frequently Asked Questions". One white card
// per question; tapping a card's top row opens it to show the answer.
// Server Component: the browser's own <details> and <summary> do the opening
// and closing, with no JavaScript, and several can be open at once.
//
// The questions come from sampleFaqs in lib/faqs.ts (R5, PFT2). They are
// placeholder copy for the project owner to confirm or replace there.

// ── Styles ───────────────────────────────────────────────────

// The section: no background of its own (the page gradient shows through).
// id="faq" is the "FAQ" link's target; scroll-mt-20 stops the sticky header
// covering the heading.
const sectionStyles = "scroll-mt-20 pt-14 sm:pt-18";

// Heading and cards in a centred column, at most 768px wide.
const columnStyles = "mx-auto max-w-3xl";
const headingStyles =
  "text-center font-heading text-2xl font-extrabold tracking-[-0.02em] text-foreground sm:text-[1.85rem]";
const listStyles = "mt-7 space-y-3.5";

// One question card: white, thin border, 12px corners, tiny shadow. "group"
// lets the row and the arrow change when the card is open. No padding here:
// it sits on the row and the answer instead.
const cardStyles = "group rounded-xl border border-border bg-surface shadow-2xs";

// The question row, the part you tap (PFT5). It carries the card's padding,
// so the whole top of the card responds, at least 44px tall. When the card is
// open, its bottom padding drops to 12px: the gap above the answer.
// list-none and the webkit rule hide the browser's own triangle.
const questionRowStyles =
  "flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 rounded-xl " +
  "px-5 py-4 text-sm font-semibold text-foreground sm:text-base " +
  "group-open:pb-3 [&::-webkit-details-marker]:hidden";

// The arrow: turns over when open (instantly for people who ask for less
// motion, through the rule in app/globals.css).
const arrowStyles =
  "size-4.5 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180";

// The answer: lined up with the question, kept clear of the arrow on the
// right (48px), 16px below it.
const answerStyles = "pb-4 pl-5 pr-12 text-sm leading-relaxed text-muted-foreground";

export function FaqSection() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className={sectionStyles}>
      <PageContainer>
        <div className={columnStyles}>
          <h2 id="faq-heading" className={headingStyles}>
            Frequently Asked Questions
          </h2>

          <div className={listStyles}>
            {sampleFaqs.map((faq) => (
              <details key={faq.question} className={cardStyles}>
                <summary className={questionRowStyles}>
                  <span>{faq.question}</span>
                  <ChevronDown aria-hidden="true" className={arrowStyles} />
                </summary>
                <p className={answerStyles}>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
