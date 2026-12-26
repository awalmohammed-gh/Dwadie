"use client";

// The photos on a marketplace product page: a large 4:3 photo with a row of
// small ones under it. Used by MarketplaceProductDetails.
//
// The large photo always shows whole. One that isn't 4:3 stands on a blurred
// copy of itself, stretched so its colours carry on past the photo's edges:
// a square photo has no empty bars beside it.
//
// Changing the photo: the small photos, a sideways swipe on a touch screen,
// or arrows that show when a mouse is over the photo. The magnifier opens
// the photo larger.

import { useRef, useState, type ReactNode, type TouchEvent } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ImageOff, X, ZoomIn } from "lucide-react";

type MarketplaceProductGalleryProps = {
  /** The photo addresses, the main photo first. */
  photos: string[];
  productName: string;
  /** Laid over the large photo: the discount and the heart. */
  overlay?: ReactNode;
  /** For layout only (outer spacing). */
  className?: string;
};

// A swipe is at least this far sideways, in pixels; less is a tap.
const shortestSwipe = 44;

// ── Styles ───────────────────────────────────────────────────

// group: the buttons inside show when the mouse is over this box.
const frameStyles =
  "group relative aspect-4/3 touch-pan-y overflow-hidden rounded-2xl bg-sand";

const backdropStyles = "scale-110 object-fill blur-xl";

const noPhotoStyles =
  "absolute inset-0 flex flex-col items-center justify-center gap-2 " +
  "text-sm text-muted-foreground";

// With a mouse, the arrows and magnifier wait until it is over the photo or
// the keyboard reaches them.
const showOnHover =
  "transition-opacity [@media(hover:hover)]:opacity-0 " +
  "group-hover:opacity-100 group-focus-within:opacity-100";

const roundButtonStyles =
  "absolute grid size-11 place-items-center rounded-full bg-surface/95 text-forest " +
  "shadow-sm hover:bg-surface";

// Touch screens swipe instead, so the arrows are only for a mouse.
const arrowStyles =
  `${roundButtonStyles} ${showOnHover} top-1/2 -translate-y-1/2 [@media(hover:none)]:hidden`;

// "2 / 4", for touch screens, where there are no arrows.
const countStyles =
  "absolute bottom-3 left-3 rounded-full bg-surface/95 px-3 py-1 " +
  "text-xs font-semibold text-forest tabular-nums [@media(hover:hover)]:hidden";

// Four small photos fill the row; more scroll sideways. The padding leaves
// room for the ring round the chosen one, and the margin takes it back.
const thumbnailRowStyles =
  "-mx-1 mt-2 grid auto-cols-[calc((100%-1.875rem)/4)] grid-flow-col gap-2.5 p-1 " +
  "overflow-x-auto overscroll-x-contain [scrollbar-width:none] " +
  "sm:mt-3 sm:auto-cols-[calc((100%-3rem)/4)] sm:gap-4";

const thumbnailStyles =
  "relative block aspect-5/4 w-full overflow-hidden rounded-xl bg-sand";

// The chosen photo: a lime ring inside a dark green one, as on the colours.
const chosenThumbnailStyles =
  "shadow-[0_0_0_2px_var(--color-accent),0_0_0_4px_var(--color-forest)]";
const otherThumbnailStyles = "opacity-85 hover:opacity-100";

const zoomDialogStyles =
  "m-auto w-[min(94vw,64rem)] max-w-none rounded-2xl bg-surface p-3 backdrop:bg-foreground/75";

export function MarketplaceProductGallery({
  photos,
  productName,
  overlay,
  className,
}: MarketplaceProductGalleryProps) {
  const [shownIndex, setShownIndex] = useState(0);
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [failedPhoto, setFailedPhoto] = useState<string>();
  const zoomDialog = useRef<HTMLDialogElement>(null);
  const swipeStart = useRef<{ x: number; y: number }>(undefined);

  const photoCount = photos.length;
  const hasChoice = photoCount > 1;
  const photo = photos[shownIndex];
  const showsPhoto = photo !== undefined && photo !== failedPhoto;

  let photoAlt = productName;
  if (hasChoice) {
    photoAlt = `${productName}, photo ${shownIndex + 1} of ${photoCount}`;
  }

  // Past the last photo comes the first, and before the first the last.
  function move(step: 1 | -1) {
    setShownIndex((shownIndex + step + photoCount) % photoCount);
  }

  function startSwipe(event: TouchEvent) {
    const finger = event.touches[0];
    if (finger) {
      swipeStart.current = { x: finger.clientX, y: finger.clientY };
    }
  }

  function endSwipe(event: TouchEvent) {
    const finger = event.changedTouches[0];
    const start = swipeStart.current;
    swipeStart.current = undefined;
    if (!hasChoice || !finger || !start) {
      return;
    }
    const sideways = finger.clientX - start.x;
    const upOrDown = finger.clientY - start.y;
    if (Math.abs(sideways) < shortestSwipe || Math.abs(sideways) <= Math.abs(upOrDown)) {
      return;
    }
    if (sideways < 0) {
      move(1);
    } else {
      move(-1);
    }
  }

  function openZoom() {
    zoomDialog.current?.showModal();
    setIsZoomOpen(true);
  }

  return (
    <div className={className}>
      <div className={frameStyles} onTouchStart={startSwipe} onTouchEnd={endSwipe}>
        {showsPhoto ? (
          <>
            <Image src={photo} alt="" fill sizes="64px" loading="eager" className={backdropStyles} />
            <Image
              src={photo}
              alt={photoAlt}
              fill
              preload
              sizes="(min-width: 1280px) 690px, (min-width: 768px) 55vw, 100vw"
              onError={() => setFailedPhoto(photo)}
              className="object-contain"
            />
          </>
        ) : (
          <p className={noPhotoStyles}>
            <ImageOff aria-hidden="true" className="size-8" />
            No photo
          </p>
        )}

        {overlay}

        {hasChoice && (
          <>
            <button type="button" aria-label="Previous photo" onClick={() => move(-1)} className={`${arrowStyles} left-3`}>
              <ChevronLeft aria-hidden="true" className="size-5" />
            </button>
            <button type="button" aria-label="Next photo" onClick={() => move(1)} className={`${arrowStyles} right-3`}>
              <ChevronRight aria-hidden="true" className="size-5" />
            </button>
            <span aria-hidden="true" className={countStyles}>{shownIndex + 1} / {photoCount}</span>
          </>
        )}
        {showsPhoto && (
          <button type="button" aria-label="Zoom product photo" onClick={openZoom} className={`${roundButtonStyles} ${showOnHover} right-3 bottom-3`}>
            <ZoomIn aria-hidden="true" className="size-5" />
          </button>
        )}
      </div>

      {hasChoice && (
        <ul role="list" aria-label={`${productName} photos`} className={thumbnailRowStyles}>
          {photos.map((address, index) => {
            const isShown = index === shownIndex;
            let ringStyles = otherThumbnailStyles;
            if (isShown) {
              ringStyles = chosenThumbnailStyles;
            }
            return (
              <li key={address}>
                <button
                  type="button"
                  aria-label={`Photo ${index + 1} of ${photoCount}`}
                  aria-pressed={isShown}
                  onClick={() => setShownIndex(index)}
                  className={`${thumbnailStyles} ${ringStyles}`}
                >
                  <Image src={address} alt="" fill sizes="(min-width: 1024px) 160px, 25vw" className="object-cover" />
                </button>
              </li>
            );
          })}
        </ul>
      )}

      {showsPhoto && (
        <dialog
          ref={zoomDialog}
          onClose={() => setIsZoomOpen(false)}
          aria-label={`Enlarged photo of ${productName}`}
          className={zoomDialogStyles}
        >
          <div className="relative h-[min(80dvh,48rem)]">
            {isZoomOpen && (
              <Image src={photo} alt={photoAlt} fill sizes="(min-width: 1090px) 1000px, 94vw" className="object-contain" />
            )}
            <button
              type="button"
              aria-label="Close photo zoom"
              onClick={() => zoomDialog.current?.close()}
              className={`${roundButtonStyles} top-0 right-0 border border-border`}
            >
              <X aria-hidden="true" className="size-5" />
            </button>
          </div>
        </dialog>
      )}
    </div>
  );
}
