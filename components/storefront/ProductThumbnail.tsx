"use client";

import Image from "next/image";

// One small photo under the main product photo (10.16, SV13): a 64px square
// button that shows that photo above. The chosen one has a 2px dark green
// border; the others a light grey one, darker on hover.
//
// Client Component: it runs code when pressed.

type ProductThumbnailProps = {
  src: string;
  /** What the button says to screen readers, e.g. "Photo 2 of 3". */
  label: string;
  /** Whether this photo is the one shown above. */
  selected: boolean;
  onSelect: () => void;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// 64px square, 10px corners, the photo cropped to fit. shrink-0: a row of
// them scrolls instead of squeezing. relative: the photo fills it.
const buttonStyles =
  "relative size-16 shrink-0 overflow-hidden rounded-control border-2 bg-muted " +
  "transition-colors duration-150";

// The chosen photo: dark green border (SV13). The others: light grey,
// a darker grey on hover.
const selectedStyles = "border-primary";
const otherStyles = "border-border hover:border-input";

export function ProductThumbnail({
  src,
  label,
  selected,
  onSelect,
  className,
}: ProductThumbnailProps) {
  let stateStyles = otherStyles;
  if (selected) {
    stateStyles = selectedStyles;
  }

  const buttonClasses = [buttonStyles, stateStyles, className]
    .filter(Boolean)
    .join(" ");

  // aria-pressed: screen readers hear "Photo 2 of 3, toggle button,
  // pressed" for the photo shown above. The photo itself is decorative.
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={selected}
      onClick={onSelect}
      className={buttonClasses}
    >
      <Image src={src} alt="" fill sizes="64px" className="object-cover" />
    </button>
  );
}
