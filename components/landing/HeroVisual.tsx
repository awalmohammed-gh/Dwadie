import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";

// Server Component (HVT1): no state or browser code of its own.
// next/image and the icon work on the server; Avatar is already its own
// Client Component and is reused unchanged.
// The picture beside the hero text (HV1 to HV6): a photo with a small
// "storefront" card over its bottom-left corner, showing Dwadie in use.

type HeroVisualProps = {
  /** For layout only, e.g. from the hero section (3.13). */
  className?: string;
};

// ── Image data (HVT2) ────────────────────────────────────────

// Placeholder (HV1): replace `src` with the licensed photo and `alt` with a
// real description of it. Nothing else needs to change.
// The alt text says it's a placeholder, so screen-reader users know too (HV5).
const heroPhoto = {
  src: "/placeholders/hero-photo.svg",
  alt: "Placeholder image: a Ghanaian small-business owner in their shop",
};

// How wide the picture appears at each screen width (HV3). The browser uses
// this to download a small enough copy of the real photo. Matches the planned
// hero columns (3.13); if those change, change this too:
//   from 1280px  → a 584px column
//   from 1024px  → half of (screen − 64px page padding − 48px column gap)
//   below 1024px → full width
// (The SVG placeholder is served as-is, so this only starts saving data once
// the real photo replaces it.)
const heroImageSizes =
  "(min-width: 1280px) 584px, (min-width: 1024px) calc((100vw - 112px) / 2), 100vw";

// ── Styles (HVT4) ────────────────────────────────────────────

// The frame (HV2):
//   relative               → next/image's `fill` needs a positioned parent
//   aspect-4/3 w-full      → 4:3 at every width, as wide as its column
//   overflow-hidden        → clips the image and the card, so nothing sticks out
//   rounded-[1.25rem]      → 20px corners
//   bg-primary-soft        → #E5EFE9 shows while the image loads
const frameStyles =
  "relative aspect-4/3 w-full overflow-hidden rounded-[1.25rem] bg-primary-soft";

// Covers the whole frame and crops the edges, instead of stretching.
const photoStyles = "object-cover";

// The storefront card (HV4, HV6):
//   absolute bottom-4 left-4 → 16px from the frame's bottom and left edges
//   max-w-60                 → at most 240px wide
//   rounded-[0.875rem]       → 14px corners
//   border border-border     → 1px #E2E8E3 line
//   bg-surface p-3           → white, 12px padding. No shadow, no gradient.
const cardStyles =
  "absolute bottom-4 left-4 max-w-60 rounded-[0.875rem] " +
  "border border-border bg-surface p-3";

// Avatar beside the two text lines.
const cardRowStyles = "flex items-center gap-3";

// 14px semibold, #17221E.
const businessNameStyles = "text-sm font-semibold text-foreground";

// 12px, #5B6C63.
const businessDetailsStyles = "text-xs text-muted-foreground";

// The order pill: 8px below the row, #113F36 on #E5EFE9 (9.99 : 1).
const orderPillStyles =
  "mt-2 inline-flex items-center gap-1.5 rounded-full bg-primary-soft px-2.5 py-1 " +
  "text-xs font-semibold text-primary";

// 14px chat-bubble icon that doesn't shrink.
const orderIconStyles = "size-3.5 shrink-0";

export function HeroVisual({ className }: HeroVisualProps) {
  const frameClasses = [frameStyles, className].filter(Boolean).join(" ");

  return (
    <div className={frameClasses}>
      {/* fill: the image takes the frame's size and shape, so space is reserved
          before it loads and nothing on the page jumps.
          loading="eager" + fetchPriority="high": the hero picture is usually the
          largest thing on screen when the page opens, so it loads straight away
          instead of lazily (HV3). Next.js 16 replaced the old `priority` option. */}
      <Image
        src={heroPhoto.src}
        alt={heroPhoto.alt}
        fill
        sizes={heroImageSizes}
        loading="eager"
        fetchPriority="high"
        className={photoStyles}
      />

      {/* Illustration only (HV5): hidden from screen readers, because it shows
          invented sample data that would confuse people if read out. */}
      <div aria-hidden="true" className={cardStyles}>
        <div className={cardRowStyles}>
          {/* Sample data (HV4): an invented business, not a real one. */}
          <Avatar name="Ama's Kitchen" decorative />
          <div>
            <p className={businessNameStyles}>Ama&apos;s Kitchen</p>
            <p className={businessDetailsStyles}>Food · Kumasi</p>
          </div>
        </div>

        {/* Sample data (HV4). */}
        <p className={orderPillStyles}>
          <MessageCircle aria-hidden="true" className={orderIconStyles} />
          New order on WhatsApp
        </p>
      </div>
    </div>
  );
}
