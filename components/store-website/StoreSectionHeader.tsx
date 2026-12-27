import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { sectionHeadingStyles } from "@/components/store-website/storeWebsiteStyles";

// The heading row of a store website section (16.17, 16.18): the
// section's heading on the left and, when given, a link such as "Shop all"
// on the right. Used by the homepage's sections so they line up.
//
// Server Component: no state.

type StoreSectionHeaderProps = {
  /** The heading's id, so the section can be named by it. */
  id: string;
  title: string;
  /** A short grey line under the heading. Optional. */
  description?: string;
  /** A link to more, e.g. { label: "Shop all", href: "/amasfashion/shop" }. */
  link?: {
    label: string;
    href: string;
    /** What it leads to, for screen readers, when several links on the page
        have the same words, e.g. "Electronics" after "Shop all". */
    about?: string;
  };
};

// Heading left, link right, lined up at the bottom; the link drops under
// the heading on narrow phones.
const rowStyles = "flex flex-wrap items-end justify-between gap-x-6 gap-y-2";

// The grey line under the heading.
const descriptionStyles = "mt-2 max-w-140 text-base leading-7 text-muted-foreground";

// The link: the store's colour, an arrow after it, in a 44px tall area.
const linkStyles =
  "inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold " +
  "text-store-primary transition-colors duration-150 hover:text-store-primary-hover";

export function StoreSectionHeader({ id, title, description, link }: StoreSectionHeaderProps) {
  return (
    <div className={rowStyles}>
      <div>
        <h2 id={id} className={sectionHeadingStyles}>
          {title}
        </h2>
        {description !== undefined && <p className={descriptionStyles}>{description}</p>}
      </div>

      {link !== undefined && (
        <Link href={link.href} className={linkStyles}>
          {link.label}
          {link.about !== undefined && <span className="sr-only"> {link.about}</span>}
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      )}
    </div>
  );
}
