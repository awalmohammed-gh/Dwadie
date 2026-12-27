import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  beautyArrowStyles,
  beautyHeaderRow,
  beautyHeadingStyles,
  beautyTextLinkStyles,
} from "@/components/store-website/beauty/beautyStyles";

// The top of a Beauty section (17.35): its heading, and a link to more on the
// right when there is one.
//
// Server Component: no client state.

type BeautySectionHeaderProps = {
  id: string;
  heading: string;
  link?: { label: string; href: string };
};

export function BeautySectionHeader({ id, heading, link }: BeautySectionHeaderProps) {
  return (
    <div className={beautyHeaderRow}>
      <h2 id={id} className={beautyHeadingStyles}>
        {heading}
      </h2>
      {link !== undefined && (
        <Link href={link.href} className={beautyTextLinkStyles}>
          {link.label}
          <ArrowRight aria-hidden="true" className={beautyArrowStyles} />
        </Link>
      )}
    </div>
  );
}
