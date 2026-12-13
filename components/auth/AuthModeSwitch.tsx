import Link from "next/link";

// The two-part switch above the sign in and sign up forms (RD7):
// "Sign in | Create account". The current page's half is white on a grey
// track; the other half is a link to the other page.
//
// Server Component: plain links, no state. It works inside the client forms
// too.

type AuthMode = "sign-in" | "sign-up";

type AuthModeSwitchProps = {
  /** Which page this is: its half is shown as chosen. */
  current: AuthMode;
  /** For layout only (outer spacing). */
  className?: string;
};

// The two halves, in order.
const modes: { mode: AuthMode; label: string; href: string }[] = [
  { mode: "sign-in", label: "Sign in", href: "/sign-in" },
  { mode: "sign-up", label: "Create account", href: "/sign-up" },
];

// ── Styles ───────────────────────────────────────────────────

// The grey track: fully rounded, 4px inside it around the halves.
const trackStyles = "flex rounded-full bg-muted p-1";

// Each half: shares the width equally, 40px tall, fully rounded, 14px text.
// The focus ring sits just outside it, in the brand green.
const itemBaseStyles =
  "flex h-10 flex-1 items-center justify-center rounded-full text-sm font-medium " +
  "transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 " +
  "focus-visible:outline-primary";

// The current page's half: white with a soft shadow, dark text.
const itemCurrentStyles = "bg-surface text-foreground shadow-sm";

// The other half: grey text (4.9:1 on the track), darker on hover.
const itemOtherStyles = "text-muted-foreground hover:text-foreground";

export function AuthModeSwitch({ current, className }: AuthModeSwitchProps) {
  const trackClasses = [trackStyles, className].filter(Boolean).join(" ");

  return (
    <nav aria-label="Account" className={trackClasses}>
      {modes.map(({ mode, label, href }) => {
        const isCurrent = mode === current;
        const stateStyles = isCurrent ? itemCurrentStyles : itemOtherStyles;

        return (
          <Link
            key={mode}
            href={href}
            aria-current={isCurrent ? "page" : undefined}
            className={`${itemBaseStyles} ${stateStyles}`}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
