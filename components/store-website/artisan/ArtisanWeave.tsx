import { useId } from "react";

// The woven strip along the top of an Artisan store's order card (17.55): the
// zigzag of a basket's band, in the store's own colours.
//
// Only decoration, so screen readers skip it.

export function ArtisanWeave() {
  // Its own name, because Next.js keeps the page before this one hidden.
  const patternId = useId();

  return (
    <svg aria-hidden="true" className="block h-4 w-full">
      <defs>
        <pattern id={patternId} width="20" height="16" patternUnits="userSpaceOnUse">
          <rect width="20" height="16" className="fill-store-primary" />
          <path d="M0 16 10 5 20 16Z" className="fill-store-accent" />
          <path d="M-2 14.2 10 1 22 14.2" strokeWidth="2.5" className="fill-none stroke-store-band" />
        </pattern>
      </defs>
      <rect width="100%" height="16" fill={`url(#${patternId})`} />
    </svg>
  );
}
