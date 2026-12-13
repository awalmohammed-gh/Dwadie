import Image from "next/image";
import Link from "next/link";
import { MapPin } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import type { Business } from "@/lib/types";

// Server Component (BUT3): no state or browser code of its own. The hover
// effects are plain CSS; Avatar is already its own Client Component and is
// reused unchanged, as is Badge.
// One business on the landing page's featured businesses: cover photo,
// avatar, name, category, location and "Visit store". The grid of cards is
// the featured business grid (3.17).

type BusinessCardProps = {
  /** Everything the card shows, e.g. one entry of `sampleBusinesses`. */
  business: Business;
  /** For layout only (outer spacing or width), e.g. from the grid (3.17). */
  className?: string;
};

// ── Styles (BUT5) ────────────────────────────────────────────

// The card (BU2):
//   group                → lets hovering anywhere on the card change the
//                          cover and "Visit store"
//   flex h-full flex-col → fills its grid cell's height, top to bottom, so
//                          cards in a row are equally tall and their
//                          "Visit store" buttons line up
//   overflow-hidden      → clips the cover to the card's rounded corners
//   rounded-[0.875rem]   → 14px corners (Tailwind has no 14px radius). The
//                          keyboard focus outline follows them
//   border border-border → 1px #E2E8E3
//   bg-surface           → white. No shadow
const cardStyles =
  "group flex h-full flex-col overflow-hidden " +
  "rounded-[0.875rem] border border-border bg-surface";

//   relative aspect-video → holds the photo, 16:9 at any width
//   w-full                → full card width
//   overflow-hidden       → keeps the zoomed photo inside its frame
//   bg-primary-soft       → #E5EFE9 shows while the photo loads
const coverFrameStyles =
  "relative aspect-video w-full overflow-hidden bg-primary-soft";

// Same zoom as the category card (BU8):
//   object-cover                      → fills 16:9 without stretching
//   transition-transform duration-200 ease-out
//                                     → the zoom takes 200ms
//   motion-safe:group-hover:scale-103 → zooms to 1.03× while the card is
//                                       hovered, only on devices that can
//                                       really hover, and never when reduced
//                                       motion is requested
const coverPhotoStyles =
  "object-cover " +
  "transition-transform duration-200 ease-out " +
  "motion-safe:group-hover:scale-103";

// 12px in from the cover's top-left corner (BU6).
const verifiedBadgePosition = "absolute left-3 top-3";

//   flex flex-1 flex-col → fills the rest of the card's height
//   p-4                  → 16px padding
const bodyStyles = "flex flex-1 flex-col p-4";

// Takes up any spare height, so "Visit store" always sits at the bottom.
const detailsStyles = "flex-1";

// Avatar beside the name and category, 12px apart, centred vertically.
const identityRowStyles = "flex items-center gap-3";

// min-w-0 lets long names wrap instead of pushing the card wider.
const nameColumnStyles = "min-w-0";

//   text-base font-semibold → 16px, weight 600, 24px line height (BU5)
//   text-foreground         → #17221E (16.36 : 1 on white)
//   wrap-break-word         → a very long word breaks instead of sticking out
const nameStyles = "text-base font-semibold text-foreground wrap-break-word";

//   text-[0.8125rem]       → 13px (Tailwind has no 13px size)
//   leading-[1.125rem]     → 18px line height
//   text-muted-foreground  → #5B6C63 (5.57 : 1 on white)
const categoryStyles =
  "text-[0.8125rem] leading-[1.125rem] text-muted-foreground wrap-break-word";

// Same text as the category, plus:
//   mt-3                      → 12px below the avatar row
//   flex items-center gap-1.5 → pin icon 6px before the text
const locationStyles =
  "mt-3 flex items-center gap-1.5 " +
  "text-[0.8125rem] leading-[1.125rem] text-muted-foreground wrap-break-word";

// 14px pin that never squeezes.
const locationIconStyles = "size-3.5 shrink-0";

// Looks like the approved outline button, but it's part of the card's link,
// not a link of its own (BU1, BU4):
//   mt-4                         → 16px below the details
//   flex min-h-10 items-center justify-center
//                                → 40px tall, text centred
//   rounded-control              → 10px corners, as on buttons
//   border border-primary        → 1px #113F36
//   px-4                         → 16px side padding
//   text-sm font-semibold text-primary
//                                → 14px, weight 600, #113F36
//   transition-colors duration-150 group-hover:bg-muted
//                                → #EEF2ED fill while the card is hovered,
//                                  the same as the outline button's hover
const visitStoreStyles =
  "mt-4 flex min-h-10 items-center justify-center " +
  "rounded-control border border-primary px-4 " +
  "text-sm font-semibold text-primary " +
  "transition-colors duration-150 group-hover:bg-muted";

// How wide the cover is shown, so the browser picks a small enough file
// (BUT6). Matters once real photos are used: a .svg isn't resized by Next.js.
// Assumes the featured business grid (3.17): 4 columns with 20px gaps from
// 1024px (289px each from 1280px), 2 columns on tablets, 1 on phones.
// 3.17 must check this matches its final columns.
const businessCoverSizes =
  "(min-width: 1280px) 289px, " +
  "(min-width: 1024px) calc((100vw - 124px) / 4), " +
  "(min-width: 640px) 50vw, " +
  "100vw";

export function BusinessCard({ business, className }: BusinessCardProps) {
  const cardClasses = [cardStyles, className].filter(Boolean).join(" ");

  // One link for the whole card (BU1). Screen readers read its text:
  // name, category, location, "Visit store", and "Verified" when shown.
  return (
    <Link href={business.href} className={cardClasses}>
      <div className={coverFrameStyles}>
        {/* Empty alt text (BU7): the cover is decoration, because the card's
            text already says who the business is. Loads lazily (the default). */}
        <Image
          src={business.coverImageSrc}
          alt=""
          fill
          sizes={businessCoverSizes}
          className={coverPhotoStyles}
        />

        {/* Only for an explicit `verified: true` (BU6). */}
        {business.verified === true && (
          <Badge variant="brand" className={verifiedBadgePosition}>
            Verified
          </Badge>
        )}
      </div>

      <div className={bodyStyles}>
        <div className={detailsStyles}>
          <div className={identityRowStyles}>
            {/* 48px (BU3). Decorative: the name is printed beside it, so
                screen readers don't hear it twice. Shows initials until
                the business has a logo (logoSrc). */}
            <Avatar
              name={business.name}
              src={business.logoSrc}
              size="lg"
              decorative
            />
            <div className={nameColumnStyles}>
              <p className={nameStyles}>{business.name}</p>
              <p className={categoryStyles}>{business.category}</p>
            </div>
          </div>

          <p className={locationStyles}>
            <MapPin aria-hidden="true" className={locationIconStyles} />
            {business.location}
          </p>
        </div>

        <span className={visitStoreStyles}>Visit store</span>
      </div>
    </Link>
  );
}
