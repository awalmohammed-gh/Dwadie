import { ButtonLink } from "@/components/ui/ButtonLink";
import { authLinks, exploreBusinessesLink } from "@/lib/navigation";

// Server Component (HCT1): no state or browser code.
// The two buttons under the hero description (HC1). Both go to another page,
// so they reuse the approved ButtonLink: 48px tall, same look as Button, but
// real links. ButtonLink itself is unchanged.
// The labels and addresses come from lib/navigation.ts (HCT2), so "Start
// selling" always matches the navbar.

type HeroActionsProps = {
  /** For layout only (outer spacing), e.g. from the hero section (3.13). */
  className?: string;
};

// ── Styles (HCT3) ────────────────────────────────────────────
//   flex flex-col gap-3          → phones: stacked, 12px apart. In a column,
//                                  links stretch to the full width by default,
//                                  so they're full width with no extra classes
//   sm:flex-row sm:items-center  → from 640px: side by side, vertically
//                                  centred, each as wide as its text (HC4)
// The buttons get no extra classes: size, colours, hover and focus all come
// from ButtonLink.
const groupStyles = "flex flex-col gap-3 sm:flex-row sm:items-center";

export function HeroActions({ className }: HeroActionsProps) {
  const groupClasses = [groupStyles, className].filter(Boolean).join(" ");

  // A plain <div>, not a <nav> or a list: these are actions, not navigation (HCT4).
  // "Start selling" comes first at every width, so it's also first in the
  // Tab order and for screen readers (HC4).
  return (
    <div className={groupClasses}>
      {/* Main action: solid #113F36 with white text (HC2). */}
      <ButtonLink href={authLinks.startSelling.href} variant="primary">
        {authLinks.startSelling.label}
      </ButtonLink>

      {/* Second action: #113F36 border and text, no fill (HC2). */}
      <ButtonLink href={exploreBusinessesLink.href} variant="outline">
        {exploreBusinessesLink.label}
      </ButtonLink>
    </div>
  );
}
