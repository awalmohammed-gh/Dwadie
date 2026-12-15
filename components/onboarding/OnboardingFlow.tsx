"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AuthHeading } from "@/components/auth/AuthHeading";
import { FormErrorMessage } from "@/components/auth/FormErrorMessage";
import { BrandingStep } from "@/components/onboarding/BrandingStep";
import { BusinessDetailsStep } from "@/components/onboarding/BusinessDetailsStep";
import { BusinessReview } from "@/components/onboarding/BusinessReview";
import { CompletionPanel } from "@/components/onboarding/CompletionPanel";
import { ContactStep } from "@/components/onboarding/ContactStep";
import { OnboardingNavigation } from "@/components/onboarding/OnboardingNavigation";
import { StepProgress } from "@/components/onboarding/StepProgress";
import { useOnboardingState } from "@/components/onboarding/useOnboardingState";
import { hasNoErrors } from "@/lib/auth-validation";
import { focusFirstFieldWithError } from "@/lib/form-focus";
import { createStore } from "@/lib/mock-onboarding";
import {
  checkStep,
  onboardingSteps,
  storeLink,
  type OnboardingErrors,
  type OnboardingStepId,
} from "@/lib/onboarding";

// The store setup, step by step (6.19): the step progress, the step's
// heading, its boxes, and Back and Continue. After the last step, the
// completion panel. The steps and values come from the onboarding state
// (useOnboardingState); this file only decides what to show and when.
//
// Continue checks the step (OS4). Mistakes show under their boxes and the
// keyboard moves to the first one; nothing moves on until they are fixed.
// Each new step moves the keyboard to its heading (OS6), so screen readers
// hear where they are.
//
// Client Component (OS7): it keeps what is typed and reacts to it.

// The step labels for the step progress, worked out once.
const stepLabels = onboardingSteps.map((step) => step.label);

export function OnboardingFlow() {
  const onboarding = useOnboardingState();
  const { currentStep, stepIndex, values, isComplete } = onboarding;

  // Messages show only after Continue is pressed on this step, then update
  // as the vendor fixes things (as on the sign in pages, LF2).
  const [hasTriedToContinue, setHasTriedToContinue] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  // The message when creating the store fails (5.9's red box).
  const [createError, setCreateError] = useState<string>();

  // The heading of whatever is showing: a step, or the completion panel.
  const headingRef = useRef<HTMLHeadingElement>(null);
  // Set just before the step changes, so the next screen's heading takes
  // the focus. Not on first load: the page starts at the top as usual.
  const shouldFocusHeading = useRef(false);

  useEffect(() => {
    if (shouldFocusHeading.current) {
      shouldFocusHeading.current = false;
      headingRef.current?.focus();
    }
  }, [stepIndex, isComplete]);

  // Worked out on every render from the values, never stored, so they can't
  // fall out of step.
  const stepErrors = checkStep(currentStep.id, values);
  let shownErrors: OnboardingErrors = {};
  if (hasTriedToContinue) {
    shownErrors = stepErrors;
  }

  function moveToStep(move: () => void) {
    setHasTriedToContinue(false);
    setCreateError(undefined);
    shouldFocusHeading.current = true;
    move();
  }

  function handleBack() {
    moveToStep(onboarding.goToPreviousStep);
  }

  function handleEdit(stepId: OnboardingStepId) {
    moveToStep(() => onboarding.goToStep(stepId));
  }

  async function handleContinue(event: FormEvent<HTMLFormElement>) {
    // The page doesn't reload; the form handles it.
    event.preventDefault();
    // Already creating: a second press or Enter does nothing.
    if (isCreating) {
      return;
    }

    if (!hasNoErrors(stepErrors)) {
      setHasTriedToContinue(true);
      focusFirstFieldWithError(event.currentTarget, stepErrors);
      return;
    }

    if (!onboarding.isLastStep) {
      moveToStep(onboarding.goToNextStep);
      return;
    }

    // The last step: create the store (pretend, lib/mock-onboarding.ts).
    setIsCreating(true);
    setCreateError(undefined);
    const result = await createStore(values);
    setIsCreating(false);
    if (!result.ok) {
      setCreateError(result.error);
      return;
    }
    shouldFocusHeading.current = true;
    onboarding.markComplete();
  }

  if (isComplete) {
    return (
      <CompletionPanel
        businessName={values.businessName.trim()}
        storeLinkText={storeLink(values.storeSlug)}
        headingRef={headingRef}
      />
    );
  }

  let continueLabel = "Continue";
  if (onboarding.isLastStep) {
    continueLabel = "Create my store";
  }

  // No Back on the first step (ON2).
  let handleBackPress: (() => void) | undefined = handleBack;
  if (onboarding.isFirstStep) {
    handleBackPress = undefined;
  }

  return (
    <div>
      <StepProgress labels={stepLabels} currentIndex={stepIndex} className="mb-8" />

      <AuthHeading
        title={currentStep.title}
        description={currentStep.description}
        headingRef={headingRef}
      />

      {/* noValidate: the form shows its own clear messages instead of the
          browser's small pop-ups. */}
      <form noValidate onSubmit={handleContinue} className="mt-8">
        {createError && <FormErrorMessage className="mb-6">{createError}</FormErrorMessage>}

        {currentStep.id === "business" && (
          <BusinessDetailsStep
            values={values}
            errors={shownErrors}
            onChange={onboarding.updateValue}
          />
        )}
        {currentStep.id === "contact" && (
          <ContactStep values={values} errors={shownErrors} onChange={onboarding.updateValue} />
        )}
        {currentStep.id === "branding" && (
          <BrandingStep
            values={values}
            onTemplateChange={onboarding.updateTemplate}
            onImageChange={onboarding.updateImage}
          />
        )}
        {currentStep.id === "review" && <BusinessReview values={values} onEdit={handleEdit} />}

        <OnboardingNavigation
          onBack={handleBackPress}
          continueLabel={continueLabel}
          isSubmitting={isCreating}
          submittingLabel="Creating your store"
          className="mt-10"
        />
      </form>
    </div>
  );
}
