import { ProductImage } from "@/components/marketplace/ProductImage";

// A cart item's photo (11.4): a square, 64px on phones and 80px from
// 640px, with 8px corners. It reuses the approved ProductImage, so a
// missing or broken photo shows the same "No photo" stand-in (PI3).
//
// Decorative for screen readers: the product's name is read right beside
// it (PI6), so hearing it twice would only slow the shopper down.
//
// Server Component: no state of its own (ProductImage notices a broken
// photo in the browser).

type CartThumbnailProps = {
  /** The product's photo. Leave out for the "No photo" stand-in. */
  src?: string;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// The fixed square that holds the photo: 64px, 80px from 640px, 8px
// corners that clip the photo, never shrinking beside long names.
const frameStyles = "size-16 shrink-0 overflow-hidden rounded-lg sm:size-20";

// The photo file to load: 80px wide is the most it is shown at.
const photoSizes = "80px";

export function CartThumbnail({ src, className }: CartThumbnailProps) {
  let frameClasses = frameStyles;
  if (className !== undefined) {
    frameClasses = `${frameStyles} ${className}`;
  }

  return (
    <div className={frameClasses}>
      <ProductImage src={src} alt="" sizes={photoSizes} />
    </div>
  );
}
