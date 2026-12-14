import { BadgeCheck } from "lucide-react";

// A small green check beside a verified store's name (10.7, SV6). It shows
// only when the store's data says it is verified: with `verified` false it
// renders nothing, so no store can look checked without a real check.
//
// Server Component: no state.

type StoreVerificationBadgeProps = {
  /** Whether Dwadie has checked this store. */
  verified: boolean;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// A 22px filled-look check in the success green, which passes contrast on
// white (5.0 : 1). shrink-0: never squeezed by a long name.
const iconStyles = "size-5.5 shrink-0 text-success";

export function StoreVerificationBadge({
  verified,
  className,
}: StoreVerificationBadgeProps) {
  if (!verified) {
    return null;
  }

  let iconClasses = iconStyles;
  if (className) {
    iconClasses = `${iconStyles} ${className}`;
  }

  // An image with a name: screen readers hear "Verified store" after the
  // store's name. title shows the same words on hover.
  return (
    <span role="img" aria-label="Verified store" title="Verified store">
      <BadgeCheck aria-hidden="true" className={iconClasses} />
    </span>
  );
}
