import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { sampleStore } from "@/lib/sample-store";
import { JourneyBrowsePhone } from "./JourneyBrowsePhone";
import { JourneyCartPhone } from "./JourneyCartPhone";
import { JourneyChatPhone } from "./JourneyChatPhone";

// Landing page section 3 (3.39): "How It Works". Three phones, joined by
// arrows from 768px, show a customer's order from browsing to WhatsApp. Under
// them, a white panel lists the seller's three steps to launch. Since 3.50 a
// small label says whose steps are whose ("For your customers", "For you"),
// and the panel's circles are lime to set the two lists apart.
// Server Component. The phone drawings live in JourneyBrowsePhone.tsx,
// JourneyCartPhone.tsx and JourneyChatPhone.tsx.
//
// Placeholder copy (JRT6, R9): "Sign up in 60 seconds" and "Upload photos,
// prices & stock" (stock tracking) stay until the project owner confirms
// them (see R9 in DEVELOPMENT_PROGRESS.md).

// The seller's steps in the white panel, in order.
const launchSteps = [
  {
    number: 1,
    title: "Create your account",
    subtitle: "Sign up in 60 seconds",
  },
  {
    number: 2,
    title: "Add your products",
    subtitle: "Upload photos, prices & stock",
  },
  {
    number: 3,
    title: "Share link & get orders",
    subtitle: `Put ${sampleStore.link} on Instagram, WhatsApp, TikTok`,
  },
];

// ── Styles ───────────────────────────────────────────────────

// The section: no background of its own (the page gradient shows through),
// space above only. id="how-it-works" is the "How it works" link's target;
// scroll-mt-20 stops the sticky header covering the heading.
const sectionStyles = "scroll-mt-20 pt-14 sm:pt-18";

// Heading and subheading, centred.
const headerStyles = "text-center";
const headingStyles =
  "font-heading text-2xl font-extrabold tracking-[-0.02em] text-foreground sm:text-[1.85rem]";
const subheadingStyles = "mt-1.5 text-sm text-muted-foreground sm:text-base";

// The small labels that say whose steps are whose (3.50, HWR2): "For your
// customers" above the phones, "For you" above the panel. 12px, semibold,
// capitals with wider letter spacing, dark green (about 10:1 on the page and
// on white). Plain text, so screen readers read them too.
const groupLabelStyles =
  "text-center text-xs font-semibold uppercase tracking-[0.12em] text-primary";
const customersLabelStyles = `mt-10 ${groupLabelStyles}`;

// The row of steps: stacked on phones; from 768px five columns
// (step, arrow, step, arrow, step), the arrows only as wide as they need.
const stepsRowStyles =
  "mx-auto mt-5 grid max-w-5xl grid-cols-1 items-start gap-10 " +
  "md:grid-cols-[1fr_auto_1fr_auto_1fr] md:gap-4 lg:gap-6";

// One step: the phone, then its title and description, all centred.
const stepStyles = "flex flex-col items-center text-center";
// Below 640px the phone drawing is shown at 85% (HWR4). CSS zoom shrinks the
// space it takes up too, unlike a scale transform, so the page gets shorter.
const phoneZoomStyles = "max-sm:[zoom:0.85]";
// text-balance evens out the lines, so no single word is left alone on the
// last line (HWR6). Descriptions are up to 280px wide where there is room.
const stepTitleStyles =
  "mt-5 text-balance font-heading text-sm font-bold text-foreground sm:text-[15px]";
const stepDescriptionStyles =
  "mt-1 max-w-[280px] text-balance text-xs leading-relaxed text-muted-foreground";

// The arrow between steps: shown from 768px, centred on the phones (the
// bottom padding lifts it above the step's text).
const arrowStyles = "hidden self-center pb-14 text-primary/70 md:flex";
const arrowIconStyles = "size-6 stroke-[1.75]";

// The panel with the seller's steps: white, so it stands out from the mint
// page, which is now the panel's old pale green (3.48, PBG3).
const launchPanelStyles =
  "mt-14 rounded-2xl border border-border bg-surface px-6 py-7 sm:px-10 sm:py-8";
const launchHeadingStyles =
  "mt-1 text-center font-heading text-lg font-extrabold text-foreground sm:text-xl";

// Holds the connecting line and the list, so the line can sit behind the
// number circles.
const launchStepsAreaStyles = "relative mt-6";
// The thin line joining the three circles, from 768px. It runs from the
// middle of the first column to the middle of the last.
const connectingLineStyles =
  "absolute top-3.5 right-[16.66%] left-[16.66%] hidden h-[1.5px] bg-primary/40 md:block";
// The steps (HWR5).
//   below 768px → one under the other, each a row: the circle on the left,
//                 the text beside it, left aligned. w-fit and mx-auto keep the
//                 three rows together in the middle of the panel.
//   from 768px  → three centred columns, circle on top, joined by the line.
const launchListStyles =
  "mx-auto grid w-fit grid-cols-1 gap-5 md:w-auto md:grid-cols-3 md:gap-6 md:text-center";
const launchItemStyles = "relative flex items-start gap-3.5 md:flex-col md:items-center md:gap-0";
// The number circle, above the connecting line (z-10). Lime with a dark green
// number (9.45:1), so the seller's steps look different from the customer's
// (HWR3).
const numberCircleStyles =
  "relative z-10 flex size-7 shrink-0 items-center justify-center rounded-full bg-accent " +
  "text-xs font-bold text-primary shadow-2xs";
// The title and subtitle. In the phone row, 4px down so the title lines up
// with the middle of the circle.
const launchTextStyles = "pt-1 md:pt-0";
const launchTitleStyles = "font-heading text-sm font-bold text-foreground md:mt-2.5";
// Darker than the usual muted grey (JRT4), kept on the white panel: 6.05:1.
// md:mx-auto keeps it centred under the title in the columns.
const launchSubtitleStyles =
  "mt-0.5 max-w-[220px] text-xs leading-relaxed text-foreground/70 md:mx-auto";

// ── Helpers (used only in this file) ─────────────────────────

type JourneyStepProps = {
  /** The step's title, starting with its number, e.g. "1. Customer Browses Store". */
  title: string;
  description: string;
  /** The step's phone drawing. */
  children: ReactNode;
};

// One step of the customer's journey: the phone, then its title and text.
function JourneyStep({ title, description, children }: JourneyStepProps) {
  return (
    <div className={stepStyles}>
      <div className={phoneZoomStyles}>{children}</div>
      <h3 className={stepTitleStyles}>{title}</h3>
      <p className={stepDescriptionStyles}>{description}</p>
    </div>
  );
}

// The arrow between two steps. A drawing only, hidden from screen readers.
function JourneyArrow() {
  return (
    <div aria-hidden="true" className={arrowStyles}>
      <ArrowRight className={arrowIconStyles} />
    </div>
  );
}

export function CustomerJourneySection() {
  return (
    <section id="how-it-works" aria-labelledby="journey-heading" className={sectionStyles}>
      <PageContainer>
        <div className={headerStyles}>
          <h2 id="journey-heading" className={headingStyles}>
            How It Works: From Browsing to WhatsApp Order
          </h2>
          <p className={subheadingStyles}>How your customers order from you, step by step.</p>
        </div>

        <p className={customersLabelStyles}>For your customers</p>

        <div className={stepsRowStyles}>
          <JourneyStep
            title="1. Customer Browses Store"
            description={`Buyers visit ${sampleStore.link}, browse your products, and pick what they love.`}
          >
            <JourneyBrowsePhone />
          </JourneyStep>

          <JourneyArrow />

          {/* The quoted button name matches the drawn button (JRT5), in curly
              double quotes like the chat drawing (HWR7). */}
          <JourneyStep
            title="2. Add to Cart & Checkout"
            description="They review their cart with an estimated total and tap “Order on WhatsApp”."
          >
            <JourneyCartPhone />
          </JourneyStep>

          <JourneyArrow />

          <JourneyStep
            title="3. Order Received on WhatsApp"
            description="You instantly receive the complete order details in WhatsApp to finalize delivery."
          >
            <JourneyChatPhone />
          </JourneyStep>
        </div>

        <div className={launchPanelStyles}>
          <p className={groupLabelStyles}>For you</p>
          <h3 className={launchHeadingStyles}>Create &amp; Launch in 3 Simple Steps</h3>

          <div className={launchStepsAreaStyles}>
            <div aria-hidden="true" className={connectingLineStyles} />

            {/* An ordered list, because the order matters (JRT3, as in 3.21).
                role="list" keeps the list for Safari's screen reader, which
                drops it from lists styled without bullets. The circle's number
                is hidden from screen readers; they hear "Step 1:" instead. */}
            <ol role="list" className={launchListStyles}>
              {launchSteps.map((step) => (
                <li key={step.number} className={launchItemStyles}>
                  <span aria-hidden="true" className={numberCircleStyles}>
                    {step.number}
                  </span>
                  <div className={launchTextStyles}>
                    <p className={launchTitleStyles}>
                      <span className="sr-only">Step {step.number}: </span>
                      {step.title}
                    </p>
                    <p className={launchSubtitleStyles}>{step.subtitle}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
