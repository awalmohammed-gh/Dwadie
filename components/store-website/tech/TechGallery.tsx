"use client";

import { useState } from "react";
import Image from "next/image";
import { ProductImage } from "@/components/marketplace/ProductImage";

// A product's photos on a Tech product page (19.1): the large one, with the
// others in a column on its left from 1024px and in a row under it below that.
// One photo has the whole space.
//
// Client Component: it remembers which photo is shown.

type TechGalleryProps = {
  /** The main photo first. */
  photos: string[];
  productName: string;
};

// ── Styles ───────────────────────────────────────────────────

const galleryStyles = "flex flex-col gap-3 lg:flex-row-reverse lg:items-start";

// As wide as the screen on phones.
const mainPhotoStyles = "bg-store-band max-sm:-mx-4 max-sm:w-auto! sm:rounded-lg lg:min-w-0 lg:flex-1";

// 4px of room around the photos, so the focus outline is not cut off.
const thumbnailsStyles =
  "-m-1 flex gap-2 overflow-x-auto p-1 [scrollbar-width:thin] lg:max-h-[34rem] lg:shrink-0 lg:flex-col " +
  "lg:overflow-x-hidden lg:overflow-y-auto";
const thumbnailStyles =
  "relative block size-16 overflow-hidden rounded-md border-2 bg-store-band transition-colors duration-150";
const shownStyles = "border-store-action";
const otherStyles = "border-transparent hover:border-foreground/30";

export function TechGallery({ photos, productName }: TechGalleryProps) {
  const [shownIndex, setShownIndex] = useState(0);
  const hasChoice = photos.length > 1;
  const alt = hasChoice
    ? `${productName}, photo ${shownIndex + 1} of ${photos.length}`
    : productName;

  return (
    <div className={galleryStyles}>
      <ProductImage
        src={photos[shownIndex]}
        alt={alt}
        sizes="(min-width: 1024px) 640px, 100vw"
        preload
        className={mainPhotoStyles}
      />

      {hasChoice && (
        <ul role="list" aria-label={`${productName} photos`} className={thumbnailsStyles}>
          {photos.map((photo, index) => (
            <li key={photo} className="shrink-0">
              <button
                type="button"
                aria-label={`Photo ${index + 1} of ${photos.length}`}
                aria-pressed={index === shownIndex}
                onClick={() => setShownIndex(index)}
                className={`${thumbnailStyles} ${index === shownIndex ? shownStyles : otherStyles}`}
              >
                <Image src={photo} alt="" fill sizes="64px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
