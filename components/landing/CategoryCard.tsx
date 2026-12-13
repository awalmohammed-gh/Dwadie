import Image from "next/image";
import Link from "next/link";

// Server Component (CCT1): no state or browser code. The hover zoom is plain CSS.
// One category on the landing page's "Discover by category" row: a round
// picture with the category name underneath. The whole card is one link (CC1).
// The row of cards and the list of categories are the category list (3.15).

type CategoryCardProps = {
  /** Shown under the picture. It's also the link's name for screen readers. */
  name: string;
  /** The category's page. */
  href: string;
  /** Picture address. A placeholder until licensed category photos arrive (CC4). */
  imageSrc: string;
  /** For layout only (outer spacing), e.g. from the category list (3.15). */
  className?: string;
};

// ── Styles (CCT3) ────────────────────────────────────────────
//   group             → lets hovering anywhere on the card zoom the photo
//   flex flex-col     → picture above the name
//   items-center      → both centred
//   gap-2.5           → 10px between picture and name (CC3)
//   w-24 lg:w-30      → as wide as the picture: 96px, 120px from 1024px
//   rounded-xl        → 12px corners, so the keyboard focus outline (from the
//                       global styles) follows a rounded shape
const cardStyles =
  "group flex flex-col items-center gap-2.5 " +
  "w-24 lg:w-30 " +
  "rounded-xl";

//   relative block      → holds the photo, which fills it
//   size-24 lg:size-30  → 96 × 96px, 120 × 120px from 1024px (CC3)
//   rounded-full        → a circle (CC2)
//   overflow-hidden     → clips the photo to the circle, also while zoomed
//   bg-primary-soft     → #E5EFE9 shows while the photo loads
const pictureFrameStyles =
  "relative block size-24 lg:size-30 " +
  "rounded-full overflow-hidden bg-primary-soft";

//   object-cover                    → fills the circle without stretching
//   transition-transform duration-200 ease-out
//                                   → the zoom takes 200ms (CC6)
//   motion-safe:group-hover:scale-103
//                                   → zooms to 1.03× while the card is hovered
//                                     (CCT4). `motion-safe:` means the zoom only
//                                     exists when the device hasn't asked for
//                                     reduced motion. Tailwind 4 only applies
//                                     `group-hover` on devices that can really
//                                     hover, so a tap on a phone doesn't leave
//                                     the photo stuck zoomed in
const photoStyles =
  "object-cover " +
  "transition-transform duration-200 ease-out " +
  "motion-safe:group-hover:scale-103";

//   max-w-full             → never wider than the card
//   text-center            → centred under the picture
//   text-sm font-semibold  → 14px, weight 600, 20px line height (CC3)
//   text-foreground        → #17221E (15.31 : 1 on #F7F8F2)
//   text-balance           → long names wrap onto two even lines
//   wrap-break-word        → a very long single word breaks instead of
//                            sticking out of the card
const nameStyles =
  "max-w-full text-center " +
  "text-sm font-semibold text-foreground " +
  "text-balance wrap-break-word";

// How wide the picture is shown, so the browser picks a small enough file.
// Matters once real photos are used: a .svg isn't resized by Next.js.
const categoryImageSizes = "(min-width: 1024px) 120px, 96px";

export function CategoryCard({
  name,
  href,
  imageSrc,
  className,
}: CategoryCardProps) {
  const cardClasses = [cardStyles, className].filter(Boolean).join(" ");

  // Spans rather than divs: a link may only hold inline-type elements, and
  // flex lays them out as blocks anyway.
  return (
    <Link href={href} className={cardClasses}>
      <span className={pictureFrameStyles}>
        {/* Empty alt text (CC5): the photo is decoration, because the name is
            written right under it. Screen readers just hear the name.
            Loads lazily (the default): categories sit below the hero. */}
        <Image
          src={imageSrc}
          alt=""
          fill
          sizes={categoryImageSizes}
          className={photoStyles}
        />
      </span>
      <span className={nameStyles}>{name}</span>
    </Link>
  );
}
