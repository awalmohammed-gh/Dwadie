// Server Component (3.20): no state or browser code.
// One step of "How Dwadie works" (3.21): a lime number circle, a heading and
// a short description, on a white card.
// The brief's optional small image is left out: no illustrations exist yet,
// and the step reads fully without one.

type StepCardProps = {
  /** The step's position, shown in the circle: 1, 2, 3. */
  stepNumber: number;
  /** Short heading, e.g. "Create your account". */
  title: string;
  /** One or two sentences. */
  description: string;
  /** For layout only (outer spacing), e.g. from the section (3.21). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────
//   h-full                → fills its grid cell, so cards in a row match
//   rounded-2xl           → 16px corners
//   border border-border  → 1px #E2E8E3
//   bg-surface            → white
//   p-6                   → 24px padding
const cardStyles = "h-full rounded-2xl border border-border bg-surface p-6";

//   flex size-10 items-center justify-center → 40px circle, number centred
//   rounded-full bg-accent                   → lime #D6F36B
//   font-heading text-base font-bold text-primary
//                                            → 16px bold #113F36 number
//                                              (9.45 : 1 on #D6F36B)
const numberStyles =
  "flex size-10 items-center justify-center rounded-full bg-accent " +
  "font-heading text-base font-bold text-primary";

//   mt-5                    → 20px under the circle
//   font-heading text-xl font-semibold → 20px, weight 600
//   text-foreground         → #17221E
const titleStyles = "mt-5 font-heading text-xl font-semibold text-foreground";

//   mt-2                     → 8px under the heading
//   text-[0.9375rem]         → 15px (Tailwind has no 15px size)
//   leading-relaxed          → 1.625 line height
//   text-muted-foreground    → #5B6C63 (5.57 : 1 on white)
const descriptionStyles =
  "mt-2 text-[0.9375rem] leading-relaxed text-muted-foreground";

export function StepCard({
  stepNumber,
  title,
  description,
  className,
}: StepCardProps) {
  const cardClasses = [cardStyles, className].filter(Boolean).join(" ");

  // The circle is hidden from screen readers; the heading says "Step 1:"
  // instead, as hidden text, so the number is announced once, in words.
  return (
    <div className={cardClasses}>
      <span aria-hidden="true" className={numberStyles}>
        {stepNumber}
      </span>
      <h3 className={titleStyles}>
        <span className="sr-only">Step {stepNumber}: </span>
        {title}
      </h3>
      <p className={descriptionStyles}>{description}</p>
    </div>
  );
}
