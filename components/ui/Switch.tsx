import { useId, type ComponentProps, type ReactNode } from "react";

type SwitchProps = Omit<
  ComponentProps<"input">,
  | "type"
  | "role"
  | "children"
  | "required"
  | "aria-invalid"
  | "aria-describedby"
  | "aria-checked"
> & {
  /** Text on the left, e.g. "Email notifications". Can include a link. */
  label: ReactNode;
  /** Grey line under the label. */
  description?: string;
  // Switch sets these itself. Typed never so they cannot be passed (same lesson as IconButton).
  "aria-invalid"?: never;
  "aria-describedby"?: never;
  "aria-checked"?: never;
};

// ── Track styles ─────────────────────────────────────────────
// The track is the real <input type="checkbox">, restyled. appearance-none removes the browser's drawing.

// 44 × 24px pill (SW2).
const trackShape =
  "peer h-6 w-11 shrink-0 appearance-none rounded-full cursor-pointer disabled:cursor-not-allowed";

// Off: grey. On: green (SW2).
const trackColours = "bg-input checked:bg-primary";

// Hover anywhere on the row darkens the track (SW4).
// Each rule says exactly when it applies, so they cannot fight (same approach as Checkbox):
//   enabled               → the switch can be used
//   not-checked / checked → which colour is being darkened
const trackHover =
  "group-hover:enabled:not-checked:bg-muted-foreground " +
  "group-hover:enabled:checked:bg-primary-hover";

const trackMotion = "transition-colors duration-150";

// Windows high contrast (SWT4): the browser paints borders in the theme's text colour,
// so this invisible border becomes the track's outline there. Normally the track colour shows through it.
const highContrastTrack = "border border-transparent";

// ── Thumb styles ─────────────────────────────────────────────

// 20px white circle, 2px from the edge. Slides 20px right when the switch is on (peer-checked).
// pointer-events-none lets clicks pass through to the real checkbox.
const thumbStyles =
  "pointer-events-none absolute top-0.5 left-0.5 size-5 rounded-full bg-surface " +
  "transition-transform duration-150 peer-checked:translate-x-5";

// Windows high contrast (SWT4): draw the thumb in the theme's text colour so it stays visible.
const highContrastThumb =
  "forced-color-adjust-none forced-colors:bg-[CanvasText]";

export function Switch({
  label,
  description,
  id,
  className,
  ...rest
}: SwitchProps) {
  const generatedId = useId();
  const switchId = id ?? generatedId;
  const descriptionId = `${switchId}-description`;

  const trackClasses = [
    trackShape,
    trackColours,
    trackHover,
    trackMotion,
    highContrastTrack,
  ].join(" ");
  const thumbClasses = [thumbStyles, highContrastThumb].join(" ");

  // has-disabled: fade the whole row (label, switch, description) when the input is disabled (SW5).
  const wrapperClasses = ["has-disabled:opacity-50", className]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={wrapperClasses}>
      {/* Label on the left, switch on the right (SW3). The whole row is clickable and 44px tall. */}
      <label
        htmlFor={switchId}
        className="group flex min-h-11 cursor-pointer items-start justify-between gap-4 py-2.5 has-disabled:cursor-not-allowed"
      >
        <span className="min-w-0 text-base text-foreground">{label}</span>

        <span className="relative flex shrink-0">
          <input
            id={switchId}
            type="checkbox"
            role="switch"
            aria-describedby={description ? descriptionId : undefined}
            className={trackClasses}
            {...rest}
          />
          <span aria-hidden="true" className={thumbClasses} />
        </span>
      </label>

      {/* Outside the label so it's not read twice (SWT3).
          pr-15 (60px = 44px switch + 16px gap) keeps it under the label text. */}
      {description && (
        <p
          id={descriptionId}
          className="-mt-2 pr-15 text-sm text-muted-foreground"
        >
          {description}
        </p>
      )}
    </div>
  );
}
