import Link from "next/link";
import type { ComponentProps } from "react";

// A link inside the authentication text, e.g. "Forgot password?" or the
// "Create an account" line under a form. One style for all of them (AL1):
// 14px dark green medium text, underlined on hover.
//
// Server Component: a Next.js link with no state.

type AuthTextLinkProps = ComponentProps<typeof Link>;

// Dark green (#113f36, 11.74:1 on white), medium weight, underlined on
// hover. rounded-sm gives the focus outline soft corners.
const linkStyles =
  "rounded-sm font-medium text-primary underline-offset-4 hover:underline";

export function AuthTextLink({ className, ...linkProps }: AuthTextLinkProps) {
  const linkClasses = [linkStyles, className].filter(Boolean).join(" ");

  return <Link className={linkClasses} {...linkProps} />;
}
