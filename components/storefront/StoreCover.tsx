import Image from "next/image";

// The wide photo across the top of a store page (10.4, SV3): 180px tall on
// phones and 300px from 1024px, the full page width. The vendor's own
// photo fills it, cropped to the centre and never stretched. Without a
// photo it is a plain pale green band, so the page still looks finished.
//
// Server Component: no state. Decorative (empty alt): the store's name is
// the page's heading just below it.

type StoreCoverProps = {
  /** The cover photo's address. Leave out for the plain band. */
  src?: string;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// 180px on phones, 240px from 640px, 300px from 1024px (SV3). relative:
// the photo fills it. Pale green behind, shown while the photo loads and
// when there is none.
const coverStyles =
  "relative h-45 w-full overflow-hidden bg-primary-soft sm:h-60 lg:h-75";

// The photo covers the whole band, cropped to its centre.
const photoStyles = "object-cover";

export function StoreCover({ src, className }: StoreCoverProps) {
  let coverClasses = coverStyles;
  if (className) {
    coverClasses = `${coverStyles} ${className}`;
  }

  return (
    <div className={coverClasses}>
      {src && (
        // preload: the cover is the first big picture on the page.
        <Image
          src={src}
          alt=""
          fill
          sizes="100vw"
          preload
          className={photoStyles}
        />
      )}
    </div>
  );
}
