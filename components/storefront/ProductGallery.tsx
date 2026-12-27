"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ProductMainImage } from "@/components/storefront/ProductMainImage";
import { ProductThumbnail } from "@/components/storefront/ProductThumbnail";

// A product's photos (10.17, SV13): the large photo (10.15) with a row of
// thumbnails (10.16) under it, and previous and next buttons over the photo.
// The thumbnails' row scrolls sideways when it doesn't fit, and the
// buttons let a thumb step through the photos on a phone.
//
// With one photo there is nothing to choose: just the large photo.
//
// Client Component: it remembers which photo is shown.

type ProductGalleryProps = {
  /** The photo addresses, the main photo first. */
  photos: string[];
  /** The product's name, for what screen readers hear. */
  productName: string;
  /** The large photo's shape. Defaults to a square. */
  photoShape?: "square" | "tall";
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// The previous and next buttons: 40px white circles with a soft shadow,
// vertically centred over the photo, 12px from its sides. z-10: above
// the photo.
const arrowStyles =
  "absolute top-1/2 z-10 inline-flex size-10 -translate-y-1/2 items-center " +
  "justify-center rounded-full bg-surface/90 text-foreground shadow-md " +
  "transition-colors duration-150 hover:bg-surface";
const previousPosition = "left-3";
const nextPosition = "right-3";

// The thumbnails: one row, 8px apart, 12px under the photo, scrolling
// sideways when they don't fit. 4px of room so the focus outline shows.
const thumbnailRow = "mt-3 flex gap-2 overflow-x-auto overscroll-x-none p-1 [scrollbar-width:thin]";

export function ProductGallery({
  photos,
  productName,
  photoShape,
  className,
}: ProductGalleryProps) {
  const [shownIndex, setShownIndex] = useState(0);

  const photoCount = photos.length;
  const hasChoice = photoCount > 1;
  const currentPhoto = photos[shownIndex];

  // Wraps round: "previous" on the first photo shows the last, and "next"
  // on the last shows the first.
  function showPrevious() {
    if (shownIndex === 0) {
      setShownIndex(photoCount - 1);
    } else {
      setShownIndex(shownIndex - 1);
    }
  }
  function showNext() {
    if (shownIndex === photoCount - 1) {
      setShownIndex(0);
    } else {
      setShownIndex(shownIndex + 1);
    }
  }

  let mainAlt = productName;
  if (hasChoice) {
    mainAlt = `${productName}, photo ${shownIndex + 1} of ${photoCount}`;
  }

  return (
    <div className={className}>
      <ProductMainImage src={currentPhoto} alt={mainAlt} shape={photoShape}>
        {hasChoice && (
          <>
            <button
              type="button"
              aria-label="Previous photo"
              onClick={showPrevious}
              className={`${arrowStyles} ${previousPosition}`}
            >
              <ChevronLeft aria-hidden="true" className="size-5" />
            </button>
            <button
              type="button"
              aria-label="Next photo"
              onClick={showNext}
              className={`${arrowStyles} ${nextPosition}`}
            >
              <ChevronRight aria-hidden="true" className="size-5" />
            </button>
          </>
        )}
      </ProductMainImage>

      {hasChoice && (
        <ul role="list" aria-label={`${productName} photos`} className={thumbnailRow}>
          {photos.map((photo, index) => (
            <li key={photo} className="shrink-0">
              <ProductThumbnail
                src={photo}
                label={`Photo ${index + 1} of ${photoCount}`}
                selected={index === shownIndex}
                onSelect={() => setShownIndex(index)}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
