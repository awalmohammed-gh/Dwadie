import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  boutiqueArrowStyles,
  boutiqueSectionHeadingStyles,
} from "@/components/store-website/boutique/boutiqueStyles";

// The top of a section on a Boutique homepage: its heading on the left, and a
// link to the rest on the right.
//
// Server Component: no client state.

type BoutiqueSectionHeaderProps = {
  heading: string;
  headingId: string;
  linkLabel: string;
  linkHref: string;
};

const rowStyles = "mb-3 flex items-center justify-between gap-4 lg:mb-4";
const linkStyles =
  "group inline-flex min-h-11 shrink-0 items-center gap-2 text-[13px] font-semibold " +
  "text-store-action transition-colors duration-150 hover:text-store-action-hover lg:text-sm";
const linkWordsStyles = "border-b border-store-action/50 pb-0.5 group-hover:border-current";

export function BoutiqueSectionHeader({
  heading,
  headingId,
  linkLabel,
  linkHref,
}: BoutiqueSectionHeaderProps) {
  return (
    <div className={rowStyles}>
      <h2 id={headingId} className={boutiqueSectionHeadingStyles}>
        {heading}
      </h2>
      <Link href={linkHref} className={linkStyles}>
        <span className={linkWordsStyles}>{linkLabel}</span>
        <ArrowRight aria-hidden="true" strokeWidth={1.75} className={boutiqueArrowStyles} />
      </Link>
    </div>
  );
}
