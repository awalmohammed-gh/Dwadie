import Link from "next/link";
import { copyrightYear } from "@/lib/footer";
import type { FooterLink } from "@/lib/types";

// Server Component (3.31): no state or browser code.
// The footer's bottom row: a faint dividing line, the copyright line and
// the legal links. Side by side from 640px, stacked below that.

type FooterCopyrightProps = {
  /** Legal links, e.g. `legalLinks` from lib/footer.ts. */
  links: FooterLink[];
  /** For layout only (outer spacing), e.g. from the footer (3.32). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────
//   border-t border-primary-soft/15 → faint light-green line along the top
//   pt-6                  → 24px under the line
//   flex flex-col gap-3   → phones: copyright, then links, 12px apart
//   sm:flex-row sm:items-center sm:justify-between
//                         → from 640px: copyright left, links right
//   text-[0.8125rem]      → 13px (Tailwind has no 13px size)
//   text-primary-soft/80  → muted light green (7.02 : 1 on #113F36)
const rowStyles =
  "border-t border-primary-soft/15 pt-6 " +
  "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between " +
  "text-[0.8125rem] text-primary-soft/80";

//   flex flex-wrap gap-x-6 gap-y-2 → links in a row, 24px apart, wrapping
//                                    onto a new line (8px below) if needed
const linkListStyles = "flex flex-wrap gap-x-6 gap-y-2";

//   rounded-sm underline-offset-4 → focus outline and underline spacing
//   hover:text-surface hover:underline → white and underlined on hover
//   focus-visible:outline-accent  → lime focus outline on dark green
const linkStyles =
  "rounded-sm underline-offset-4 transition-colors duration-150 " +
  "hover:text-surface hover:underline focus-visible:outline-accent";

export function FooterCopyright({ links, className }: FooterCopyrightProps) {
  const rowClasses = [rowStyles, className].filter(Boolean).join(" ");

  // role="list" keeps the list announced in Safari.
  return (
    <div className={rowClasses}>
      <p>© {copyrightYear} Dwadie. All rights reserved.</p>
      <ul role="list" className={linkListStyles}>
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
