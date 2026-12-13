import { CircleAlert } from "lucide-react";
import type { ReactNode } from "react";

// The red box at the top of a form when the whole form was turned down (5.9),
// e.g. "That email and password don't match an account." Mistakes in one box
// are shown under that box instead.
//
// Server-compatible (FE4): no state. The form decides when to show it.

type FormErrorMessageProps = {
  /** What went wrong and what to do next, as a full sentence. */
  children: ReactNode;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// The box (FE1): soft red (#fee2e2), 10px corners, 12px padding, the icon
// beside the text.
const boxStyles = "flex items-start gap-2 rounded-control bg-error-soft p-3";

// The text (FE2): 13px dark red. The brand red (#dc2626) is only 3.95:1 on
// the soft red, so the darker red (#b91c1c, 5.30:1) is used.
const textStyles = "text-[0.8125rem] leading-5 text-error-hover";

// A 16px warning circle, lined up with the first line of text.
const iconStyles = "mt-0.5 size-4 shrink-0 text-error-hover";

export function FormErrorMessage({ children, className }: FormErrorMessageProps) {
  const boxClasses = [boxStyles, className].filter(Boolean).join(" ");

  return (
    // role="alert" (FE3): screen readers read it out as soon as it appears.
    <div role="alert" className={boxClasses}>
      <CircleAlert aria-hidden="true" className={iconStyles} />
      <p className={textStyles}>{children}</p>
    </div>
  );
}
