"use client";

// Client Component (NLT1): highlighting the current area needs the page address,
// and usePathname() only works in the browser part of the app.
// The links are still in the HTML the server sends on first load.

import Link from "next/link";
import { usePathname } from "next/navigation";
import { isCurrentSection, mainNavLinks } from "@/lib/navigation";
import type { NavLink } from "@/lib/types";

type DesktopNavLinksProps = {
  /** The links to show. Left out, it shows the main navigation (mainNavLinks).
      The homepage passes its section links instead (3.36). */
  links?: NavLink[];
  /** Normally left out: the component reads the address itself.
      Set it only to preview a highlighted link (e.g. "/businesses") on the dev page. */
  currentPath?: string;
  className?: string;
};

// ── Styles (NLT5) ────────────────────────────────────────────

// One row, 32px between links (NL2).
const listStyles = "flex items-center gap-8";

// Every link: 40px tall with the text centred, 14px medium (NL2).
// rounded-sm gives the focus outline soft corners.
const linkBase =
  "inline-flex h-10 items-center rounded-sm text-sm font-medium " +
  "transition-colors duration-150";

// Normal link: #5B6C63, #113F36 on hover and press (NL2).
const normalStyles = "text-muted-foreground hover:text-primary active:text-primary";

// Current area: #113F36 with a 2px underline about 6px below the text (NL3).
// A real text underline (not a drawn bar) stays visible in high contrast mode (NL5).
// The weight stays medium, so the row never shifts when the highlight moves.
const currentStyles = "text-primary underline decoration-2 underline-offset-[6px]";

export function DesktopNavLinks({
  links = mainNavLinks,
  currentPath,
  className,
}: DesktopNavLinksProps) {
  // Hooks must run on every render, so the address is always read,
  // then replaced by currentPath when the preview passes one.
  const addressPath = usePathname();
  let pathname = addressPath;
  if (currentPath !== undefined) {
    pathname = currentPath;
  }

  return (
    // "Main" names the landmark; the mobile menu (3.6) uses the same name,
    // and only one of the two is ever shown (NL5).
    <nav aria-label="Main" className={className}>
      <ul className={listStyles}>
        {/* One list item per link. The href is unique and never changes,
            so it is the key React uses to tell the items apart (NLT4). */}
        {links.map((link) => {
          const isCurrent = isCurrentSection(pathname, link.href);

          let stateStyles = normalStyles;
          if (isCurrent) {
            stateStyles = currentStyles;
          }

          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isCurrent ? "page" : undefined}
                className={`${linkBase} ${stateStyles}`}
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
