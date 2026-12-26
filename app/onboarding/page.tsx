import type { Metadata } from "next";
import { OnboardingFlow } from "@/components/onboarding/OnboardingFlow";
import { OnboardingLayout } from "@/components/onboarding/OnboardingLayout";

// The store setup for a new vendor (Phase 6): /onboarding.
// The page itself is fixed and prerendered; the steps inside it run in the
// browser (OnboardingFlow).

export const metadata: Metadata = {
  title: "Set up your store",
  robots: { index: false },
};

export default function OnboardingPage() {
  return (
    <OnboardingLayout>
      <OnboardingFlow />
    </OnboardingLayout>
  );
}
