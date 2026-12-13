import { StepCard } from "@/components/landing/StepCard";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionHeading } from "@/components/ui/SectionHeading";

// Server Component (3.21): no state or browser code.
// "How Dwadie works": three approved StepCards (3.20) following the journey
// from registering, to publishing products, to receiving WhatsApp orders.
// Combines approved parts only: StepCard, SectionHeading (2.18), PageContainer.

type HowItWorksSectionProps = {
  /** For layout only (outer spacing), e.g. from the landing page (3.33). */
  className?: string;
};

type Step = {
  title: string;
  description: string;
};

/** PLACEHOLDER COPY: step wording for the project owner to confirm.
    The order is the journey the brief asks for: register, publish, get orders. */
const steps: Step[] = [
  {
    title: "Create your account",
    description:
      "Sign up for free and give your business a name, a category and a location.",
  },
  {
    title: "Add your products",
    description:
      "Upload photos, prices and descriptions. Your storefront is ready to share.",
  },
  {
    title: "Get orders on WhatsApp",
    description:
      "Customers tap Order and their message arrives straight in your WhatsApp.",
  },
];

// ── Styles ───────────────────────────────────────────────────
//   bg-background   → cream #F7F8F2, so the white step cards stand out
//   py-16 lg:py-24  → 64px top and bottom, 96px from 1024px
//   scroll-mt-20    → when the footer's "How it works" link jumps here, the
//                     heading stops 80px below the top, clear of the 64px
//                     sticky phone header
const sectionStyles = "bg-background py-16 lg:py-24 scroll-mt-20";

//   mt-10                    → 40px under the heading
//   grid grid-cols-1 gap-6   → phones and tablets: one card under another,
//                              24px apart, in step order
//   lg:grid-cols-3           → from 1024px: three equal columns
const stepListStyles = "mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3";

export function HowItWorksSection({ className }: HowItWorksSectionProps) {
  const sectionClasses = [sectionStyles, className].filter(Boolean).join(" ");

  // id="how-it-works" lets links jump here (the footer's "How it works").
  // An ordered list (<ol>), because the order matters. role="list" keeps the
  // list announced in Safari, where removing the bullets would hide it.
  // Each step's position comes from the list order: index 0 is step 1.
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className={sectionClasses}
    >
      <PageContainer>
        <SectionHeading
          title="How Dwadie works"
          description="Three steps from sign-up to your first WhatsApp order."
          headingId="how-it-works-heading"
        />
        <ol role="list" className={stepListStyles}>
          {steps.map((step, index) => (
            <li key={step.title}>
              <StepCard
                stepNumber={index + 1}
                title={step.title}
                description={step.description}
              />
            </li>
          ))}
        </ol>
      </PageContainer>
    </section>
  );
}
