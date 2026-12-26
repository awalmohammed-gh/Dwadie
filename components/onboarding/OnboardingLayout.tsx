import type { ReactNode } from "react";
import { OnboardingHeader } from "@/components/onboarding/OnboardingHeader";

type OnboardingLayoutProps = {
  /** The panel's content, e.g. <OnboardingFlow />. */
  children: ReactNode;
};

// ── Styles ───────────────────────────────────────────────────

export function OnboardingLayout({ children }: OnboardingLayoutProps) {
  return (
    <div className="flex min-h-dvh flex-1 flex-col bg-[#f7f9f5]">
      <OnboardingHeader />
      <main className="mx-auto w-full max-w-[84rem] flex-1 px-4 py-6 sm:px-8 sm:py-10 lg:py-12">
        {children}
      </main>
    </div>
  );
}
