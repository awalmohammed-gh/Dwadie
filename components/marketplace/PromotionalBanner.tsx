import Image from "next/image";

// A green promotional banner for the marketplace (4.9): a short message on
// the left and a photo on the right. 240px tall from 768px, 180px on phones.
//
// Server Component (PB5): no state. The copy and the photo are props, so a
// later promotion can change them. Nothing is claimed beyond the copy given:
// no discounts, dates or offers (PB3).
//
// No button and not a link (PB4): a 48px button doesn't fit the 180px phone
// banner with a two-line heading, and there are no pages to go to yet.

type PromotionalBannerProps = {
  /** The heading, e.g. "Discover something local." */
  title: string;
  /** The line under the heading, e.g. "Shop Ghanaian businesses." */
  description: string;
  /** Photo address, e.g. a file in public/images. */
  imageSrc: string;
  /** Describe the photo only if it carries meaning. Defaults to "": the
      photo is decorative and the heading carries the message (PB6). */
  imageAlt?: string;
  /** Load the photo first, when the banner is the biggest thing at the top
      of the page (PB5). Next.js 16's `preload`, which replaced `priority`. */
  preloadImage?: boolean;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// The banner (PB1): dark green with 16px corners, 180px tall on phones and
// 240px from 768px. flex puts the text and the photo side by side.
// overflow-hidden cuts the photo to the rounded corners.
const bannerStyles =
  "relative flex h-45 overflow-hidden rounded-2xl bg-primary md:h-60";

// Text area (PB2): the left 60% on phones, 55% from 768px, centred top to
// bottom. 20px side padding on phones, 40px from 768px.
const textAreaStyles =
  "flex w-3/5 flex-col justify-center gap-1 px-5 md:w-[55%] md:gap-2 md:px-10";

// Heading: white bold heading font (about 12:1 on the green), 20px on phones,
// 30px from 768px.
const titleStyles =
  "font-heading text-xl leading-7 font-bold text-surface md:text-3xl md:leading-9";

// Line under it: pale green (about 10:1), 14px on phones, 16px from 768px.
const descriptionStyles = "text-sm leading-5 text-primary-soft md:text-base md:leading-6";

// Photo area (PB2): the right 40% on phones, 45% from 768px, full height.
// relative → the photo fills it (Image's `fill`).
const photoAreaStyles = "relative w-2/5 md:w-[45%]";

// Cropped to fill the area, never stretched.
const photoStyles = "object-cover";

// The join (PB2): the green fades into the photo over its first 48px, so
// there is no hard edge.
const fadeStyles =
  "pointer-events-none absolute inset-y-0 left-0 w-12 bg-linear-to-r from-primary to-transparent";

// What width the photo is shown at, so the browser picks a small enough file:
// 45% of the banner's widest (1216px) from 1280px, 45% of the screen from
// 768px, and 40% on phones.
const photoSizes = "(min-width: 1280px) 548px, (min-width: 768px) 45vw, 40vw";

export function PromotionalBanner({
  title,
  description,
  imageSrc,
  imageAlt = "",
  preloadImage = false,
  className,
}: PromotionalBannerProps) {
  return (
    <div className={[bannerStyles, className].filter(Boolean).join(" ")}>
      <div className={textAreaStyles}>
        <h2 className={titleStyles}>{title}</h2>
        <p className={descriptionStyles}>{description}</p>
      </div>

      <div className={photoAreaStyles}>
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          sizes={photoSizes}
          preload={preloadImage}
          className={photoStyles}
        />
        <div aria-hidden="true" className={fadeStyles} />
      </div>
    </div>
  );
}
