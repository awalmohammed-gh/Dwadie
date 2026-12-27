"use client";

// A product's photo for the marketplace (4.10): a square that the photo fills,
// cropped to its centre, with a "No photo" stand-in when there is no photo or
// it fails to load.
//
// Client Component (PI4): it must notice in the browser when a photo fails,
// the same way the approved Avatar does.
//
// No corners of its own (PI2): the card (4.15) clips the photo to its corners.
// No zoom on hover (PI7).

import { useState, type ReactNode } from "react";
import Image from "next/image";
import { ImageOff } from "lucide-react";

type ProductImageProps = {
  /** Photo address. Leave out to show the "No photo" stand-in. */
  src?: string;
  /** What screen readers hear: usually the product name. Pass "" when the
      name is already read next to the photo, to hide it (PI6). */
  alt: string;
  /** How wide the photo is shown, so a small enough file loads (PI5).
      Defaults to the planned grid (4.16): half the screen on phones, a third
      on tablets, at most 240px on desktop. */
  sizes?: string;
  /** Load the photo first, for the top row of products (PI5).
      Next.js 16's `preload`, which replaced `priority`. */
  preload?: boolean;
  /** "square" (the default), or "tall": 4 to 5 from 640px and square on
      phones, for clothes (17.32). */
  shape?: "square" | "tall";
  /** Laid over the photo, e.g. the 4.11 discount badge (PI8).
      Position it yourself, e.g. "absolute top-2 left-2". */
  children?: ReactNode;
  /** For layout only (width, outer spacing, corners in a preview). */
  className?: string;
};

// The default for `sizes` (PI5): 240px from 1024px, a third of the screen
// from 768px, half the screen below that.
const defaultSizes = "(min-width: 1024px) 240px, (min-width: 768px) 33vw, 50vw";

// ── Styles ───────────────────────────────────────────────────

// The square (PI1): as wide as its container. Pale grey shows while the photo
// loads, with no pulsing (PI3). overflow-hidden keeps the photo inside.
const frameStyles = "relative w-full overflow-hidden bg-muted";
const frameShapes = {
  square: "aspect-square",
  tall: "aspect-square sm:aspect-[4/5]",
};

// The photo fills the square, cropped to its centre, never stretched (PI1).
const photoStyles = "object-cover";

// The stand-in (PI3): an icon and "No photo", centred, in muted green grey
// (about 4.9:1 on the pale grey).
const fallbackStyles =
  "absolute inset-0 flex flex-col items-center justify-center gap-1 " +
  "text-xs text-muted-foreground";

const fallbackIconStyles = "size-8";

// ── Component ────────────────────────────────────────────────

export function ProductImage({
  src,
  alt,
  sizes = defaultSizes,
  preload = false,
  shape = "square",
  children,
  className,
}: ProductImageProps) {
  // Which photo address failed (PI4). Storing the address (not true/false)
  // means a new photo is tried automatically.
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const showPhoto = src !== undefined && src !== failedSrc;

  // When the photo is hidden from screen readers, the stand-in is too (PI6).
  const isDecorative = alt === "";

  const frameClasses = [frameStyles, frameShapes[shape], className]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={frameClasses}>
      {showPhoto && (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          preload={preload}
          onError={() => setFailedSrc(src)}
          className={photoStyles}
        />
      )}

      {!showPhoto && (
        <div className={fallbackStyles} aria-hidden={isDecorative || undefined}>
          <ImageOff className={fallbackIconStyles} aria-hidden="true" />
          <span>No photo</span>
        </div>
      )}

      {children}
    </div>
  );
}
