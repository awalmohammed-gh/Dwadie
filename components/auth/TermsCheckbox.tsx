import type { ComponentProps } from "react";
import { Checkbox } from "@/components/ui/Checkbox";
import { legalLinks } from "@/lib/footer";

// "I agree to the Terms of service and Privacy policy" for sign up (5.8):
// the approved Checkbox with the two links in its label.
//
// Server-compatible (TC4): it only passes settings to Checkbox.

type TermsCheckboxProps = Omit<ComponentProps<typeof Checkbox>, "label" | "type">;

// The same addresses as the footer's legal links (TC2), so they stay in step.
const privacyLink = legalLinks.find((link) => link.label === "Privacy policy");
const termsLink = legalLinks.find((link) => link.label === "Terms of service");

// Links inside the label (TC1): dark green, underlined, so they read as links
// in the sentence.
const linkStyles = "rounded-sm font-medium text-primary underline underline-offset-4";

export function TermsCheckbox({ name = "terms", ...checkboxProps }: TermsCheckboxProps) {
  // Each link opens in a new tab (TC3), so the half-filled form isn't lost.
  // The hidden words tell screen reader users before they follow it.
  const label = (
    <>
      I agree to Dwadie&apos;s{" "}
      <a href={termsLink?.href} target="_blank" rel="noopener noreferrer" className={linkStyles}>
        Terms of service
        <span className="sr-only"> (opens in a new tab)</span>
      </a>{" "}
      and{" "}
      <a href={privacyLink?.href} target="_blank" rel="noopener noreferrer" className={linkStyles}>
        Privacy policy
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
      .
    </>
  );

  return <Checkbox name={name} label={label} {...checkboxProps} />;
}
