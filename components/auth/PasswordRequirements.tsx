import { Check, Circle } from "lucide-react";
import { passwordRules } from "@/lib/auth-validation";

// The list of password rules under a new password box (5.7). Each rule is
// grey until the typed password meets it, then green with a tick.
//
// Server-compatible (RQ4): the form passes the password in; the rules come
// from lib/auth-validation.ts, the same ones the form checks.

type PasswordRequirementsProps = {
  /** The password typed so far. */
  password: string;
  /** The list's id, so the password box can point screen readers at it. */
  id?: string;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// The list (RQ1): rules under each other, 4px apart.
const listStyles = "space-y-1";

// One rule (RQ1): 13px text beside a 14px icon, 8px apart.
const itemStyles = "flex items-center gap-2 text-[0.8125rem] leading-5";

// Not met yet (RQ2): grey text and an empty circle. Grey is 5.57:1 on white.
const notMetTextStyles = "text-muted-foreground";
// Met (RQ2): dark green text (#166534, 7.13:1 on white) and a tick.
const metTextStyles = "text-success-strong";

const iconStyles = "size-3.5 shrink-0";

export function PasswordRequirements({ password, id, className }: PasswordRequirementsProps) {
  const listClasses = [listStyles, className].filter(Boolean).join(" ");

  return (
    <ul id={id} aria-label="Password requirements" className={listClasses}>
      {passwordRules.map((rule) => {
        const isMet = rule.isMet(password);

        let textStyles = notMetTextStyles;
        let icon = <Circle aria-hidden="true" className={iconStyles} />;
        // Screen readers can't see the colour or the tick, so each rule says
        // its state in words (RQ3).
        let stateForScreenReaders = "not met yet";
        if (isMet) {
          textStyles = metTextStyles;
          icon = <Check aria-hidden="true" strokeWidth={3} className={iconStyles} />;
          stateForScreenReaders = "met";
        }

        return (
          <li key={rule.label} className={`${itemStyles} ${textStyles}`}>
            {icon}
            <span>
              {rule.label}
              <span className="sr-only">, {stateForScreenReaders}</span>
            </span>
          </li>
        );
      })}
    </ul>
  );
}
