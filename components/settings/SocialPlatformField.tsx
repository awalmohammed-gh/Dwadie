import { useId } from "react";
import {
  fieldBaseClasses,
  fieldErrorClasses,
  fieldNormalClasses,
  fieldWhiteClasses,
} from "@/components/ui/Input";
import { SocialPlatformIcon } from "@/components/ui/SocialPlatformIcon";
import { socialPlatforms } from "@/lib/settings";
import type { SocialPlatform } from "@/lib/types";

// One social account's address (12.11): the platform's icon and name as
// the label, then a 48px box for the web address, with an example inside
// while it is empty. Optional.
//
// The box uses the approved Input's own styles (exported for fields like
// this, as PasswordField does), because the label here carries an icon,
// which the Input's text label can't.
//
// Server Component: no state. The tab's form keeps what is typed.

type SocialPlatformFieldProps = {
  platform: SocialPlatform;
  value: string;
  /** Called with the new text on every change. */
  onChange: (value: string) => void;
  /** The message to show, e.g. "Enter your Instagram link, like ...". */
  error?: string;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// The label: the icon and the name, 8px apart, like the Input's label.
const labelStyles = "mb-2 flex items-center gap-2 text-sm font-medium text-foreground";

// The icon: 18px, dark green.
const iconStyles = "size-4.5 shrink-0 text-primary";

// The red message under the box: 14px, like the Input's.
const errorStyles = "mt-1.5 text-sm text-error";

export function SocialPlatformField({
  platform,
  value,
  onChange,
  error,
  className,
}: SocialPlatformFieldProps) {
  const inputId = useId();
  const errorId = `${inputId}-error`;
  const details = socialPlatforms[platform];

  let stateClasses = fieldNormalClasses;
  if (error !== undefined) {
    stateClasses = fieldErrorClasses;
  }

  return (
    <div className={className}>
      <label htmlFor={inputId} className={labelStyles}>
        <SocialPlatformIcon platform={platform} className={iconStyles} />
        {details.name} (optional)
      </label>
      {/* type url: phones show a keyboard with "/" and ".com". */}
      <input
        id={inputId}
        name={platform}
        type="url"
        inputMode="url"
        autoComplete="url"
        spellCheck={false}
        placeholder={details.example}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={error !== undefined ? true : undefined}
        aria-describedby={error !== undefined ? errorId : undefined}
        className={`${fieldBaseClasses} ${fieldWhiteClasses} ${stateClasses}`}
      />
      {error !== undefined && (
        <p id={errorId} className={errorStyles}>
          {error}
        </p>
      )}
    </div>
  );
}
