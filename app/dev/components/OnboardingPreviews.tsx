"use client";

// Preview only, not part of the component library.
// The Phase 6 parts that report changes with a function need a Client
// Component to hold their value here. Each preview keeps its own sample
// value, so they can be tried one at a time.

import { useState } from "react";
import { BusinessDescriptionField } from "@/components/onboarding/BusinessDescriptionField";
import { BusinessNameField } from "@/components/onboarding/BusinessNameField";
import { BusinessReview } from "@/components/onboarding/BusinessReview";
import { BusinessSlugField } from "@/components/onboarding/BusinessSlugField";
import { CityField } from "@/components/onboarding/CityField";
import { CountryCodeSelector } from "@/components/onboarding/CountryCodeSelector";
import { CoverUpload } from "@/components/onboarding/CoverUpload";
import { LogoUpload } from "@/components/onboarding/LogoUpload";
import { OnboardingNavigation } from "@/components/onboarding/OnboardingNavigation";
import { RegionSelector } from "@/components/onboarding/RegionSelector";
import { ProductKindPicker } from "@/components/onboarding/ProductKindPicker";
import { ReviewItem } from "@/components/onboarding/ReviewItem";
import { WhatsAppNumberField } from "@/components/onboarding/WhatsAppNumberField";
import {
  ghanaDialCode,
  initialOnboardingValues,
  tidySlugTyping,
  type OnboardingValues,
  type UploadedImage,
} from "@/lib/onboarding";

import type { KindsChoice } from "@/lib/product-kinds";

// SAMPLE DATA: an invented business, for the review previews only.
const sampleValues: OnboardingValues = {
  ...initialOnboardingValues,
  businessName: "Ama's Kitchen",
  storeSlug: "amas-kitchen",
  category: "Food & Drinks",
  sells: ["Food & Drinks"],
  description: "Home-cooked jollof, waakye and kelewele, delivered in Kumasi.",
  whatsappNumber: "024 123 4567",
  region: "Ashanti",
  city: "Kumasi",
};

// The preview fields sit in a column at most 420px wide.
const columnStyles = "mt-6 max-w-105 space-y-6";

// A line under a preview saying what was last pressed.
const noteStyles = "text-sm text-muted-foreground";

export function TextFieldsPreview() {
  const [name, setName] = useState("");
  const [kinds, setKinds] = useState<KindsChoice>({ category: "", sells: [] });
  const [region, setRegion] = useState("");
  const [city, setCity] = useState("");

  return (
    <div className={columnStyles}>
      <BusinessNameField value={name} onChange={setName} />
      <BusinessNameField value="" onChange={() => {}} error="Enter your business name." />
      <ProductKindPicker value={kinds} onChange={setKinds} />
      <RegionSelector value={region} onChange={setRegion} />
      <CityField value={city} onChange={setCity} />
      <CityField value="" onChange={() => {}} error="Enter your city or town." />
    </div>
  );
}

export function DescriptionPreview() {
  const [description, setDescription] = useState("");
  return (
    <div className={columnStyles}>
      <BusinessDescriptionField value={description} onChange={setDescription} />
    </div>
  );
}

export function SlugPreview() {
  const [slug, setSlug] = useState("amas-kitchen");
  return (
    <div className={columnStyles}>
      {/* Tidied as typed, as in the onboarding (SL3). */}
      <BusinessSlugField value={slug} onChange={(text) => setSlug(tidySlugTyping(text))} />
      <BusinessSlugField
        value="amasfashion"
        onChange={() => {}}
        error="That link is already in use. Try another."
      />
    </div>
  );
}

export function CountryCodePreview() {
  const [dialCode, setDialCode] = useState(ghanaDialCode);
  return (
    <div className="mt-6 space-y-3">
      {/* Shown here in a plain bordered box; in the onboarding the WhatsApp
          box draws the edge. */}
      <div className="inline-flex h-12 rounded-control border border-input bg-surface">
        <CountryCodeSelector value={dialCode} onChange={setDialCode} />
      </div>
      <p className={noteStyles}>Chosen: {dialCode}</p>
    </div>
  );
}

export function WhatsAppPreview() {
  const [dialCode, setDialCode] = useState(ghanaDialCode);
  const [number, setNumber] = useState("");
  return (
    <div className={columnStyles}>
      <WhatsAppNumberField
        dialCode={dialCode}
        number={number}
        onDialCodeChange={setDialCode}
        onNumberChange={setNumber}
      />
      <WhatsAppNumberField
        dialCode={ghanaDialCode}
        number="024 123 456"
        onDialCodeChange={() => {}}
        onNumberChange={() => {}}
        error="Enter a Ghana number, like 24 123 4567."
      />
    </div>
  );
}

// Keeps one picture for an upload preview, freeing the old one.
function useSamplePicture() {
  const [image, setImage] = useState<UploadedImage | null>(null);

  function choose(file: File) {
    if (image) {
      URL.revokeObjectURL(image.previewUrl);
    }
    setImage({ fileName: file.name, previewUrl: URL.createObjectURL(file) });
  }

  function remove() {
    if (image) {
      URL.revokeObjectURL(image.previewUrl);
    }
    setImage(null);
  }

  return { image, choose, remove };
}

export function LogoUploadPreview() {
  const logo = useSamplePicture();
  return (
    <div className="mt-6 max-w-105">
      <LogoUpload image={logo.image} onSelect={logo.choose} onRemove={logo.remove} />
    </div>
  );
}

export function CoverUploadPreview() {
  const cover = useSamplePicture();
  return (
    <div className="mt-6 max-w-150">
      <CoverUpload image={cover.image} onSelect={cover.choose} onRemove={cover.remove} />
    </div>
  );
}

export function NavigationPreview() {
  const [lastPressed, setLastPressed] = useState("nothing yet");
  return (
    <div className="mt-6 max-w-150 space-y-8">
      {/* Each row is its own form, so Continue (a submit button) can be tried. */}
      <form
        onSubmit={(event) => {
          event.preventDefault();
          setLastPressed("Continue");
        }}
      >
        <OnboardingNavigation />
      </form>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          setLastPressed("Continue");
        }}
      >
        <OnboardingNavigation onBack={() => setLastPressed("Back")} />
      </form>
      <form onSubmit={(event) => event.preventDefault()}>
        <OnboardingNavigation
          onBack={() => {}}
          continueLabel="Create my store"
          isSubmitting
          submittingLabel="Creating your store"
        />
      </form>
      <form onSubmit={(event) => event.preventDefault()}>
        <OnboardingNavigation onBack={() => setLastPressed("Back")} isContinueDisabled />
      </form>
      <p className={noteStyles}>Last pressed: {lastPressed}</p>
    </div>
  );
}

export function ReviewItemPreview() {
  const [lastEdited, setLastEdited] = useState("nothing yet");
  return (
    <div className="mt-6 max-w-150">
      <dl className="divide-y divide-border rounded-2xl border border-border bg-surface px-6">
        <ReviewItem
          label="Business name"
          value="Ama's Kitchen"
          onEdit={() => setLastEdited("Business name")}
        />
        <ReviewItem label="Description" value="" onEdit={() => setLastEdited("Description")} />
        <ReviewItem label="Store link" value="dwadie.co/amas-kitchen" />
      </dl>
      <p className={`mt-3 ${noteStyles}`}>Last Edit pressed: {lastEdited}</p>
    </div>
  );
}

export function BusinessReviewPreview() {
  const [lastStep, setLastStep] = useState("nothing yet");
  return (
    <div className="mt-6 max-w-150">
      <BusinessReview values={sampleValues} onEdit={setLastStep} />
      <p className={`mt-3 ${noteStyles}`}>Edit would go back to the step: {lastStep}</p>
    </div>
  );
}
