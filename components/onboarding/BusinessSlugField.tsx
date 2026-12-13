import { useId } from "react";
import { FieldGroup, fieldGroupInputStyles } from "@/components/onboarding/FieldGroup";
import { storeLink, storeLinkDomain, storeSlugMaxLength } from "@/lib/onboarding";

// The store link (6.7): "dwadie.co/" fixed at the start of the box, the
// vendor's own part typed after it, and a 13px line under it showing the
// whole link (SL1).
//
// The onboarding fills the link in from the business name until the vendor
// types here (SL2), and tidies what is typed (SL3): see lib/onboarding.ts.
//
// Used inside the onboarding's Client Component (6.19, SL5), which passes
// the value and is told of each change.

type BusinessSlugFieldProps = {
  /** The vendor's part of the link, e.g. "amas-kitchen". */
  value: string;
  /** Called with the typed text on every change. */
  onChange: (value: string) => void;
  /** The message to show, e.g. "That link is already in use. Try another." */
  error?: string;
  /** For layout only. */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// "dwadie.co/" (SL1): grey text on the pale grey of the box's start
// (4.9:1), split from the typed part by a light line. It never shrinks.
const prefixStyles =
  "flex shrink-0 items-center border-r border-border bg-muted px-3 text-base text-muted-foreground";

// The typed part starts right after the prefix, so less space on the left.
const slugInputStyles = `${fieldGroupInputStyles} pl-3`;

// The whole link (SL1): 13px grey, 6px below the message, the link itself
// dark and semibold. break-words lets a very long link wrap on phones,
// only when it can't fit on a line by itself.
const previewStyles = "mt-1.5 text-[0.8125rem] text-muted-foreground";
const previewLinkStyles = "break-words font-semibold text-foreground";

// Shown in the preview until something is typed.
const examplePart = "your-store";

export function BusinessSlugField({ value, onChange, error, className }: BusinessSlugFieldProps) {
  const inputId = useId();
  const messageId = `${inputId}-message`;
  const previewId = `${inputId}-preview`;

  let previewPart = value;
  if (value === "") {
    previewPart = examplePart;
  }

  return (
    <div className={className}>
      <FieldGroup
        label="Store link"
        inputId={inputId}
        messageId={messageId}
        helperText="Lowercase letters, numbers and hyphens."
        error={error}
      >
        {/* Screen readers hear the whole link in the preview line instead. */}
        <span aria-hidden="true" className={prefixStyles}>
          {storeLinkDomain}/
        </span>
        <input
          id={inputId}
          name="storeSlug"
          type="text"
          // A link, not a sentence: no capitals, corrections or red lines.
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          maxLength={storeSlugMaxLength}
          placeholder={examplePart}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={`${messageId} ${previewId}`}
          className={slugInputStyles}
        />
      </FieldGroup>

      <p id={previewId} className={previewStyles}>
        Your store: <span className={previewLinkStyles}>{storeLink(previewPart)}</span>
      </p>
    </div>
  );
}
