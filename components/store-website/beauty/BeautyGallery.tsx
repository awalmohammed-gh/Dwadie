"use client";

import { useState } from "react";
import Image from "next/image";
import { ProductImage } from "@/components/marketplace/ProductImage";

// A product's photos on a Beauty product page (17.35): the large one, with
// the others in a row of equal squares under it. One photo alone has no row.
//
// Client Component: it remembers which photo is shown.

type BeautyGalleryProps = {
  /** The main photo first. */
  photos: string[];
  productName: string;
};

// ── Styles ───────────────────────────────────────────────────

const mainPhotoStyles = "rounded-xl bg-store-band lg:aspect-[8/7]!";

const rowStyles = "mt-3 grid grid-cols-4 gap-3 lg:mt-4 lg:gap-4";
const thumbnailStyles =
  "relative block aspect-square w-full overflow-hidden rounded-xl bg-store-band " +
  "outline-offset-[3px] transition-opacity duration-150";
const shownStyles = "ring-2 ring-store-primary ring-offset-2 ring-offset-store-page";
const otherStyles = "opacity-80 hover:opacity-100";

export function BeautyGallery({ photos, productName }: BeautyGalleryProps) {
  const [shownIndex, setShownIndex] = useState(0);
  const hasChoice = photos.length > 1;
  const alt = hasChoice
    ? `${productName}, photo ${shownIndex + 1} of ${photos.length}`
    : productName;

  return (
    <div>
      <ProductImage
        src={photos[shownIndex]}
        alt={alt}
        sizes="(min-width: 1024px) 640px, 100vw"
        preload
        className={mainPhotoStyles}
      />

      {hasChoice && (
        <ul role="list" aria-label={`${productName} photos`} className={rowStyles}>
          {photos.map((photo, index) => (
            <li key={photo}>
              <button
                type="button"
                aria-label={`Photo ${index + 1} of ${photos.length}`}
                aria-pressed={index === shownIndex}
                onClick={() => setShownIndex(index)}
                className={`${thumbnailStyles} ${index === shownIndex ? shownStyles : otherStyles}`}
              >
                <Image src={photo} alt="" fill sizes="160px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
