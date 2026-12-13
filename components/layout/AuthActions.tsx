import { ButtonLink } from "@/components/ui/ButtonLink";
import { authLinks } from "@/lib/navigation";

// Server Component (NAT1). Both actions go to another page, so they reuse the
// approved ButtonLink: same shape and colours as Button, but real links (NA1).
// ButtonLink stays 48px tall (NA3, option A).

type AuthActionsLayout = "row" | "stacked";

type AuthActionsProps = {
  /** "row" (default) for the desktop navbar; "stacked" for the bottom of the
      mobile menu (NA4). */
  layout?: AuthActionsLayout;
  className?: string;
};

// ── Styles (NAT5) ────────────────────────────────────────────

// Side by side, 12px apart (NA4).
const rowStyles = "flex items-center gap-3";

// One above the other, 12px apart. In a column, flex items stretch to the
// full width by default, so both links become full width with no extra classes.
const stackedStyles = "flex flex-col gap-3";

export function AuthActions({ layout = "row", className }: AuthActionsProps) {
  // "Sign in": green text, no background until hover (the brief's ghost button).
  const signIn = (
    <ButtonLink href={authLinks.signIn.href} variant="ghost">
      {authLinks.signIn.label}
    </ButtonLink>
  );

  // "Start selling": the main action, solid #113F36 with white text.
  const startSelling = (
    <ButtonLink href={authLinks.startSelling.href} variant="primary">
      {authLinks.startSelling.label}
    </ButtonLink>
  );

  // Each layout is written in its real order, so the Tab order always matches
  // the order on screen (NAT4).
  if (layout === "stacked") {
    const classes = [stackedStyles, className].filter(Boolean).join(" ");
    // Main action on top.
    return (
      <div className={classes}>
        {startSelling}
        {signIn}
      </div>
    );
  }

  const classes = [rowStyles, className].filter(Boolean).join(" ");
  // Main action last, on the right.
  return (
    <div className={classes}>
      {signIn}
      {startSelling}
    </div>
  );
}
