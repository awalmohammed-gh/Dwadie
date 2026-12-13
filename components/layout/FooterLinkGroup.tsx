import Link from "next/link";
import type { FooterLink } from "@/lib/types";

// Server Component (3.29): no state or browser code.
// One titled column of footer links, built from data (lib/footer.ts).

type FooterLinkGroupProps = {
  /** The column's heading, e.g. "Company". */
  title: string;
  /** The links, in display order. */
  links: FooterLink[];
  /** For layout only (outer spacing), e.g. from the footer (3.32). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────
//   text-sm font-semibold → 14px, weight 600
//   text-surface          → white (on the #113F36 footer)
const titleStyles = "text-sm font-semibold text-surface";

//   mt-4      → 16px under the heading
//   space-y-3 → 12px between links
const listStyles = "mt-4 space-y-3";

//   rounded-sm                   → slightly rounded focus outline
//   text-sm text-primary-soft/80 → 14px muted light green (7.02 : 1 on #113F36)
//   underline-offset-4           → the hover underline sits 4px under the text
//   transition-colors duration-150
//   hover:text-surface hover:underline → white and underlined on hover
//   focus-visible:outline-accent → lime focus outline, which shows on dark green
const linkStyles =
  "rounded-sm text-sm text-primary-soft/80 underline-offset-4 " +
  "transition-colors duration-150 hover:text-surface hover:underline " +
  "focus-visible:outline-accent";

export function FooterLinkGroup({ title, links, className }: FooterLinkGroupProps) {
  // An <h2>: the footer sits outside the page's main content, so its column
  // headings start a new level rather than continuing the page's sections.
  // role="list" keeps the list announced in Safari, where removing the
  // bullets would hide it. Each address appears once per column, so it's a
  // stable key.
  return (
    <div className={className}>
      <h2 className={titleStyles}>{title}</h2>
      <ul role="list" className={listStyles}>
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className={linkStyles}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
