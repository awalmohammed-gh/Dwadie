import Image from "next/image";
import { ReviewItem } from "@/components/onboarding/ReviewItem";
import {
  formatWhatsAppNumber,
  storeLink,
  type OnboardingStepId,
  type OnboardingValues,
} from "@/lib/onboarding";
import { chosenKinds } from "@/lib/product-kinds";
import { storeHeroDesigns } from "@/lib/store-heroes";
import {
  recommendedTemplateForCategory,
  templateDefinitionFor,
} from "@/lib/store-templates";

// Everything the vendor filled in, before the store is created (6.16): a
// white card holding one approved ReviewItem (6.15) per detail, in the
// order of the steps, with light lines between them (BR1).
//
// Server-compatible (BR4) without onEdit; the onboarding (6.19) passes
// onEdit from its Client Component.

type BusinessReviewProps = {
  values: OnboardingValues;
  /** Called with the step to go back to when an Edit is pressed. Leave out
      for a review with no Edit buttons. */
  onEdit?: (stepId: OnboardingStepId) => void;
  /** For layout only. */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// The card (BR1): white, a light edge, 16px corners, 20px side padding
// (24px from 640px). The rows bring their own space above and below.
const cardStyles = "rounded-2xl border border-border bg-surface px-5 sm:px-6";

// Light lines between the rows.
const listStyles = "divide-y divide-border";

// The pictures (BR2): the logo 56px square, the cover 3:1 and at most
// 240px wide, both with 8px corners and a light edge.
const logoStyles = "relative size-14 overflow-hidden rounded-lg border border-border";
const coverStyles =
  "relative aspect-3/1 w-full max-w-60 overflow-hidden rounded-lg border border-border";

export function BusinessReview({ values, onEdit, className }: BusinessReviewProps) {
  const cardClasses = [cardStyles, className].filter(Boolean).join(" ");

  // Each Edit goes back to the step where its detail was filled in.
  function editStep(stepId: OnboardingStepId) {
    if (onEdit === undefined) {
      return undefined;
    }
    return () => onEdit(stepId);
  }

  // "Kumasi, Ashanti".
  const location = [values.city.trim(), values.region].filter(Boolean).join(", ");

  let whatsappNumber = "";
  if (values.whatsappNumber.trim() !== "") {
    whatsappNumber = formatWhatsAppNumber(values.dialCode, values.whatsappNumber);
  }

  let storeLinkText = "";
  if (values.storeSlug !== "") {
    storeLinkText = storeLink(values.storeSlug);
  }

  const chosenTemplate = templateDefinitionFor(values.templateId);
  const isRecommendedTemplate =
    values.category !== "" &&
    recommendedTemplateForCategory(values.category) === values.templateId;
  const templateLabel = isRecommendedTemplate
    ? `${chosenTemplate.label} (Recommended for ${values.category})`
    : chosenTemplate.label;
  const heroLabel = storeHeroDesigns.find(({ id }) => id === values.heroStyle)?.label;

  const kindNames = chosenKinds(values)
    .map(({ name }) => name)
    .join(", ");
  const categoryNames = values.storeCategories.map(({ name }) => name).join(", ");

  return (
    <div className={cardClasses}>
      <dl className={listStyles}>
        <ReviewItem
          label="Business name"
          value={values.businessName.trim()}
          onEdit={editStep("business")}
        />
        <ReviewItem label="Store link" value={storeLinkText} onEdit={editStep("business")} />
        <ReviewItem
          label="Description"
          value={values.description.trim()}
          onEdit={editStep("business")}
        />
        <ReviewItem label="What you sell" value={kindNames} onEdit={editStep("products")} />
        <ReviewItem
          label="Store categories"
          value={categoryNames}
          onEdit={editStep("products")}
        />
        <ReviewItem label="Template" value={templateLabel} onEdit={editStep("design")} />
        <ReviewItem label="Top of homepage" value={heroLabel} onEdit={editStep("design")} />
        <ReviewItem
          label="Logo"
          value={
            values.logo && (
              <div className={logoStyles}>
                {/* A picture from this device: nothing to optimise. */}
                <Image
                  src={values.logo.previewUrl}
                  alt="Your logo"
                  fill
                  unoptimized
                  sizes="56px"
                  className="object-cover"
                />
              </div>
            )
          }
          onEdit={editStep("design")}
        />
        <ReviewItem
          label="Cover image"
          value={
            values.cover && (
              <div className={coverStyles}>
                <Image
                  src={values.cover.previewUrl}
                  alt="Your cover image"
                  fill
                  unoptimized
                  sizes="240px"
                  className="object-cover"
                />
              </div>
            )
          }
          onEdit={editStep("design")}
        />
        <ReviewItem label="WhatsApp number" value={whatsappNumber} onEdit={editStep("contact")} />
        <ReviewItem label="Location" value={location} onEdit={editStep("contact")} />
      </dl>
    </div>
  );
}
