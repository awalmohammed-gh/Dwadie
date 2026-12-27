import { CircleCheck } from "lucide-react";
import type { Ref } from "react";
import { AuthHeading } from "@/components/auth/AuthHeading";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { newStoreDashboardHref, newStoreWebsiteHref } from "@/lib/new-store";

// Shown once the store is created (6.17): a green tick in a pale green
// circle, "Your store is set up", the store's link, and buttons to the
// vendor's to-do list and their empty website (17.37). Everything centred.
//
// Server Component (CM4): no state. The onboarding passes headingRef so the
// keyboard moves to the heading when the panel appears (CM3).

type CompletionPanelProps = {
  /** e.g. "Ama's Kitchen". */
  businessName: string;
  /** The store link as shown, e.g. "dwadie.co/amas-kitchen". */
  storeLinkText: string;
  /** Lets the onboarding move focus to the heading. */
  headingRef?: Ref<HTMLHeadingElement>;
  /** For layout only. */
  className?: string;
};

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

// The buttons (CM2): under each other and full width on phones, side by side
// from 640px, 32px under the text.
const buttonRowStyles = "mt-8 flex flex-col justify-center gap-3 sm:flex-row";

export function CompletionPanel({
  businessName,
  storeLinkText,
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
        title="Your store is set up"
        headingRef={headingRef}
        description={
          <>
            The link for {businessName} is{" "}
            <span className={linkTextStyles}>{storeLinkText}</span>. Your website says you are
            opening soon, and fills up as you add products and photos.
          </>
        }
      />
      <div className={buttonRowStyles}>
        <ButtonLink href={newStoreDashboardHref}>Go to your dashboard</ButtonLink>
        <ButtonLink href={newStoreWebsiteHref} variant="outline">
          See your website
        </ButtonLink>
      </div>
    </div>
  );
}
