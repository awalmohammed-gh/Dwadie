"use client";

import { useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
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
  /** For layout only (outer spacing). */
  className?: string;
  marketplace?: boolean;
  overlay?: ReactNode;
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
  className,
  marketplace = false,
  overlay,
}: ProductGalleryProps) {
  const [shownIndex, setShownIndex] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const zoom = useRef<HTMLDialogElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);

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
      <div
        className={marketplace ? "touch-pan-y" : undefined}
        onTouchStart={marketplace && hasChoice ? (event) => {
          const point = event.touches[0];
          touch.current = point ? { x: point.clientX, y: point.clientY } : null;
        } : undefined}
        onTouchEnd={marketplace && hasChoice ? (event) => {
          const point = event.changedTouches[0];
          const start = touch.current;
          touch.current = null;
          if (!point || !start) return;
          const x = point.clientX - start.x;
          if (Math.abs(x) < 44 || Math.abs(x) <= Math.abs(point.clientY - start.y)) return;
          if (x < 0) showNext();
          else showPrevious();
        } : undefined}
      >
      <ProductMainImage src={currentPhoto} alt={mainAlt} className={marketplace ? "bg-[#f4eee5]! [&_img]:object-contain!" : undefined}>
        {overlay}
        {marketplace && currentPhoto && (
          <button type="button" aria-label="Zoom product photo" onClick={() => { zoom.current?.showModal(); setZoomOpen(true); }} className="absolute right-3 bottom-3 grid size-11 place-items-center rounded-full bg-surface text-primary shadow-sm hover:bg-primary-soft">
            <ZoomIn aria-hidden="true" className="size-5" />
          </button>
        )}
        {marketplace && hasChoice && (
          <span className="absolute bottom-3 left-3 rounded-full bg-surface/95 px-3 py-1 text-xs font-semibold text-primary" aria-live="polite">{shownIndex + 1} / {photoCount}</span>
        )}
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
      </div>

      {marketplace && currentPhoto && (
        <dialog ref={zoom} onClose={() => setZoomOpen(false)} aria-label={`Enlarged photo of ${productName}`} className="m-auto w-[min(94vw,56rem)] max-w-none rounded-2xl border border-border bg-surface p-3 backdrop:bg-foreground/70">
          <div className="relative h-[min(76dvh,48rem)]">
            {zoomOpen && <Image src={currentPhoto} alt={mainAlt} fill sizes="(min-width: 940px) 896px, 94vw" className="object-contain" />}
            <button type="button" aria-label="Close photo zoom" onClick={() => zoom.current?.close()} className="absolute top-0 right-0 grid size-11 place-items-center rounded-full border border-border bg-surface text-primary hover:bg-primary-soft">
              <X aria-hidden="true" className="size-5" />
            </button>
          </div>
        </dialog>
      )}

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
