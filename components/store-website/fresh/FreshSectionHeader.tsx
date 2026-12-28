import Link from "next/link";
import {
  freshLinkStyles,
  freshSectionHeadingStyles,
} from "@/components/store-website/fresh/freshStyles";

// The heading of a Fresh homepage's section, with a link on the right.
//
// Server Component: no state.

type FreshSectionHeaderProps = {
  /** The section's aria-labelledby. */
  id: string;
  heading: string;
  link: { label: string; href: string };
};

export function FreshSectionHeader({ id, heading, link }: FreshSectionHeaderProps) {
  return (
    <div className="flex items-end justify-between gap-4">
      <h2 id={id} className={`${freshSectionHeadingStyles} py-1.5 text-balance`}>
        {heading}
      </h2>
      <Link href={link.href} className={freshLinkStyles}>
        {link.label}
      </Link>
    </div>
  );
}
