import { useState } from "react";
import {
  initialOnboardingValues,
  makeSlug,
  onboardingSteps,
  stepAt,
  tidySlugTyping,
  type OnboardingImageField,
  type OnboardingStepId,
  type OnboardingTextField,
  type OnboardingValues,
  type UploadedImage,
} from "@/lib/onboarding";
import { recommendedTemplateForCategory } from "@/lib/store-templates";
import type { StoreTemplateId } from "@/lib/types";

// The onboarding state (6.19): which step the vendor is on, what they have
// filled in, and whether the store is created. Kept apart from the screens
// (OS5), so the steps can change look without touching this, and this can
// later save to a server without touching them.
//
// The values live only while the page is open (OS3): leaving or reloading
// starts again. Nothing is sent anywhere until "Create my store".
//
// A React hook, used by the onboarding flow's Client Component.

export function useOnboardingState() {
  const [stepIndex, setStepIndex] = useState(0);
  const [values, setValues] = useState<OnboardingValues>(initialOnboardingValues);
  // True once the vendor types their own store link (SL2). Until then the
  // link follows the business name.
  const [hasTypedStoreLink, setHasTypedStoreLink] = useState(false);
  // True once the vendor manually picks a template in Branding; until then
  // selecting a business category automatically assigns the matching template.
  const [hasPickedTemplate, setHasPickedTemplate] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const lastStepIndex = onboardingSteps.length - 1;
  const currentStep = stepAt(stepIndex);

  // ── Values ─────────────────────────────────────────────────

  /** Change one typed or chosen value. */
  function updateValue(field: OnboardingTextField, value: string) {
    if (field === "businessName") {
      updateBusinessName(value);
      return;
    }
    if (field === "storeSlug") {
      updateStoreSlug(value);
      return;
    }
    if (field === "category") {
      setValues((previous) => ({
        ...previous,
        category: value,
        templateId: hasPickedTemplate
          ? previous.templateId
          : recommendedTemplateForCategory(value),
      }));
      return;
    }
    setValues((previous) => ({ ...previous, [field]: value }));
  }

  /** Explicitly choose one of the five website templates. */
  function updateTemplate(templateId: StoreTemplateId) {
    setHasPickedTemplate(true);
    setValues((previous) => ({ ...previous, templateId }));
  }

  // The business name also fills in the store link, until the vendor types
  // their own (SL2).
  function updateBusinessName(name: string) {
    setValues((previous) => {
      const next = { ...previous, businessName: name };
      if (!hasTypedStoreLink) {
        next.storeSlug = makeSlug(name);
      }
      return next;
    });
  }

  // What the vendor types is tidied as they go (SL3). Clearing the box
  // hands the link back to the business name.
  function updateStoreSlug(text: string) {
    const slug = tidySlugTyping(text);
    setHasTypedStoreLink(slug !== "");
    setValues((previous) => ({ ...previous, storeSlug: slug }));
  }

  /** Keep a chosen picture, or clear it with null. */
  function updateImage(field: OnboardingImageField, file: File | null) {
    // Free the old preview, so the browser can let go of that picture.
    const oldImage = values[field];
    if (oldImage) {
      URL.revokeObjectURL(oldImage.previewUrl);
    }

    let newImage: UploadedImage | null = null;
    if (file) {
      newImage = { fileName: file.name, previewUrl: URL.createObjectURL(file) };
    }
    setValues((previous) => ({ ...previous, [field]: newImage }));
  }

  // ── Steps ──────────────────────────────────────────────────

  function goToNextStep() {
    setStepIndex((index) => Math.min(index + 1, lastStepIndex));
  }

  function goToPreviousStep() {
    setStepIndex((index) => Math.max(index - 1, 0));
  }

  /** Jump to a step, e.g. from an Edit on the review. */
  function goToStep(stepId: OnboardingStepId) {
    const index = onboardingSteps.findIndex((step) => step.id === stepId);
    if (index !== -1) {
      setStepIndex(index);
    }
  }

  function markComplete() {
    setIsComplete(true);
  }

  return {
    stepIndex,
    currentStep,
    isFirstStep: stepIndex === 0,
    isLastStep: stepIndex === lastStepIndex,
    values,
    isComplete,
    updateValue,
    updateTemplate,
    updateImage,
    goToNextStep,
    goToPreviousStep,
    goToStep,
    markComplete,
  };
}
