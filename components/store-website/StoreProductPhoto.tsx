"use client";

import { useState } from "react";
import Image from "next/image";
import { ImageOff } from "lucide-react";
import type { StoreProductCard } from "@/lib/types";

// A product's photo on a Tech or Artisan store, filling the frame it is placed in. A
// product without one, or whose photo fails to load, shows an icon instead.
//
// Client Component: it notices a photo that couldn't load.

type StoreProductPhotoProps = {
  card: StoreProductCard;
  /** How wide the photo is shown, for the browser to pick a file size. */
  imageSizes: string;
  /** The icon alone, for a frame too small for "No photo". */
  isSmall?: boolean;
  className?: string;
};

const noPhotoStyles =
  "absolute inset-0 flex flex-col items-center justify-center gap-1.5 text-xs " +
  "font-medium text-muted-foreground";

export function StoreProductPhoto({
  card,
  imageSizes,
  isSmall = false,
  className = "",
}: StoreProductPhotoProps) {
  const [failedSrc, setFailedSrc] = useState<string>();

  if (card.imageSrc === undefined || card.imageSrc === failedSrc) {
    return (
      <span aria-hidden="true" className={noPhotoStyles}>
        <ImageOff className={isSmall ? "size-5" : "size-7"} />
        {!isSmall && <span>No photo</span>}
      </span>
    );
  }
  return (
    <Image
      src={card.imageSrc}
      alt=""
      fill
      sizes={imageSizes}
      onError={() => setFailedSrc(card.imageSrc)}
      className={`object-cover ${className}`}
    />
  );
}
