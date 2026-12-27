import type { ReactNode } from "react";
import { ProductImage } from "@/components/marketplace/ProductImage";

// The large product photo on a product page (10.15, SV13): a square with
// 16px corners, as wide as its column. The approved ProductImage (4.10)
// unchanged: cropped to the centre, never stretched, and a "No photo"
// stand-in when there is none or it fails to load.
//
// No "use client" of its own: ProductImage inside runs in the browser.

type ProductMainImageProps = {
  /** The photo's address. Leave out for the "No photo" stand-in. */
  src?: string;
  /** What screen readers hear, e.g. "Ankara Dress, photo 1 of 3". */
  alt: string;
  /** The photo's shape. Defaults to a square. */
  shape?: "square" | "tall";
  /** Laid over the photo, e.g. the gallery's previous and next buttons. */
  children?: ReactNode;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// 16px corners, a light edge.
const imageStyles = "rounded-2xl border border-border";

// How wide the photo is shown: the whole screen on phones, about half the
// page from 1024px (at most 560px), so a small enough file loads.
const photoSizes = "(min-width: 1024px) 560px, 100vw";

export function ProductMainImage({
  src,
  alt,
  shape,
  children,
  className,
}: ProductMainImageProps) {
  let imageClasses = imageStyles;
  if (className) {
    imageClasses = `${imageStyles} ${className}`;
  }

  // preload: the main photo is the first big picture on the page.
  return (
    <ProductImage
      src={src}
      alt={alt}
      sizes={photoSizes}
      shape={shape}
      preload
      className={imageClasses}
    >
      {children}
    </ProductImage>
  );
}
