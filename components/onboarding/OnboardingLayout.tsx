import type { ReactNode } from "react";
import { OnboardingHeader } from "@/components/onboarding/OnboardingHeader";

// The frame of the store setup (6.18): the onboarding header (6.1) across
// the top, then a white panel at most 680px wide, centred on the cream page
// background.
//
// Server Component (OL4): it only frames what it is given.

type OnboardingLayoutProps = {
  /** The panel's content, e.g. <OnboardingFlow />. */
  children: ReactNode;
};

// ── Styles ───────────────────────────────────────────────────

// The page (OL1): at least one screen tall, cream (#f7f8f2).
const pageStyles = "flex min-h-dvh flex-1 flex-col bg-background";

// The area under the header (OL2): 16px side padding on phones and 24px
// from 640px; 24px above and below on phones, 48px from 640px.
const mainStyles = "flex-1 px-4 py-6 sm:px-6 sm:py-12";

// The panel (OL3): full width up to 680px (max-w-170), centred, white, a
// light edge and 16px corners. 20px padding on phones, 40px from 640px.
const panelStyles =
  "mx-auto w-full max-w-170 rounded-2xl border border-border bg-surface p-5 sm:p-10";

export function OnboardingLayout({ children }: OnboardingLayoutProps) {
  return (
    <div className={pageStyles}>
      <OnboardingHeader />
      <main className={mainStyles}>
        <div className={panelStyles}>{children}</div>
      </main>
    </div>
  );
}
