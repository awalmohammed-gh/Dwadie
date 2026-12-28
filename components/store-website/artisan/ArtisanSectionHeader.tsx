import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { artisanDots, artisanSectionHeadingStyles } from "@/components/store-website/artisan/artisanStyles";

// The heading of an Artisan homepage's section, with a line of dots that leads
// to its link, as in a handwritten price list.
//
// Server Component: no state.

type ArtisanSectionHeaderProps = {
  /** The section's aria-labelledby. */
  id: string;
  heading: string;
  link?: { label: string; href: string };
};

const rowStyles = "flex items-end gap-4 lg:gap-6";
const dotsStyles = `mb-3 min-w-4 flex-1 border-b-2 ${artisanDots} lg:mb-3.5`;
const linkStyles =
  "group inline-flex min-h-11 shrink-0 items-center gap-2 text-[15px] font-semibold " +
  "text-store-action transition-colors duration-150 hover:text-store-action-hover";
const arrowStyles =
  "size-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5";

export function ArtisanSectionHeader({ id, heading, link }: ArtisanSectionHeaderProps) {
  return (
    <div className={rowStyles}>
      <h2 id={id} className={`${artisanSectionHeadingStyles} py-1.5`}>
        {heading}
      </h2>
      {link !== undefined && (
        <>
          <span aria-hidden="true" className={dotsStyles} />
          <Link href={link.href} className={linkStyles}>
            {link.label}
            <ArrowRight aria-hidden="true" className={arrowStyles} />
          </Link>
        </>
      )}
    </div>
  );
}
