import { CircleCheck } from "lucide-react";
import type { Ref } from "react";
import { AuthHeading } from "@/components/auth/AuthHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";

// Shown once the store is created (6.17): a green tick in a pale green
// circle, "Your store is ready", the store's link, and a button to the
// dashboard. Everything centred.
//
// Server Component (CM4): no state. The onboarding passes headingRef so the
// keyboard moves to the heading when the panel appears (CM3).

type CompletionPanelProps = {
  /** e.g. "Ama's Kitchen". */
  businessName: string;
  /** The store link as shown, e.g. "dwadie.co/amas-kitchen". */
  storeLinkText: string;
  /** Where the button goes (CM2). */
  dashboardHref?: string;
  /** Lets the onboarding move focus to the heading. */
  headingRef?: Ref<HTMLHeadingElement>;
  /** For layout only. */
  className?: string;
};

// The business dashboard doesn't exist yet, so this address shows "page not
// found" for now (CM2), like the other placeholder addresses.
const defaultDashboardHref = "/dashboard";

// ── Styles ───────────────────────────────────────────────────

// The panel: everything centred, 16px above and below inside the card.
const panelStyles = "py-4 text-center";

// The icon (CM1): a 64px pale green circle with a 32px dark green tick,
// 24px above the heading. The same look as the email check (VP1).
const iconCircleStyles =
  "mx-auto mb-6 flex size-16 items-center justify-center rounded-full bg-primary-soft text-primary";

// The store link: dark and semibold inside the grey line. break-words
// breaks it only when it can't fit on a line by itself.
const linkTextStyles = "break-words font-semibold text-foreground";

// The button (CM2): the approved primary ButtonLink, full width on phones,
// its own width from 640px, 32px under the text.
const buttonStyles = "mt-8 w-full sm:w-auto";

export function CompletionPanel({
  businessName,
  storeLinkText,
  dashboardHref = defaultDashboardHref,
  headingRef,
  className,
}: CompletionPanelProps) {
  const panelClasses = [panelStyles, className].filter(Boolean).join(" ");

  return (
    <div className={panelClasses}>
      <div aria-hidden="true" className={iconCircleStyles}>
        <CircleCheck className="size-8" />
      </div>
      {/* The approved heading (5.3), centred, so it matches the sign in
          pages and can take the focus. */}
      <AuthHeading
        align="center"
        title="Your store is ready"
        headingRef={headingRef}
        description={
          <>
            Congratulations! {businessName} is live at{" "}
            <span className={linkTextStyles}>{storeLinkText}</span>. Add your first products so
            customers can start ordering.
          </>
        }
      />
      <ButtonLink href={dashboardHref} className={buttonStyles}>
        Go to your dashboard
      </ButtonLink>
    </div>
  );
}
