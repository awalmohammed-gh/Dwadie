// Site navigation data and helpers (NLT2).
// Kept here once, so the desktop row (3.2) and the mobile menu (3.6) always match.

import type { NavLink } from "@/lib/types";

/** The four main links, in display order (NL1). Used by the desktop row (3.2)
    and, later, the mobile menu (3.6).
    Placeholder addresses: these pages don't exist yet, so they show "page not found". */
export const mainNavLinks: NavLink[] = [
  { label: "Explore", href: "/explore" },
  { label: "Businesses", href: "/businesses" },
  { label: "Categories", href: "/categories" },
  { label: "Pricing", href: "/pricing" },
];

/** The two account actions (NA2). Used by AuthActions in the desktop navbar (3.4)
    and the mobile menu (3.6).
    Named entries instead of a list, because each action has its own look and position.
    Placeholder addresses: these pages don't exist yet, so they show "page not found". */
export const authLinks = {
  signIn: { label: "Sign in", href: "/sign-in" },
  startSelling: { label: "Start selling", href: "/sign-up" },
};

/** The hero's second action (HC3), used by HeroActions (3.11). Same address as
    the "Businesses" main link above, with a longer label. If that address ever
    changes, change both.
    Placeholder address: the page doesn't exist yet, so it shows "page not found". */
export const exploreBusinessesLink: NavLink = {
  label: "Explore businesses",
  href: "/businesses",
};

/** The homepage navbar's links (3.36, R2): each one jumps to a section of the
    homepage. "/#…" (NBT3) is the same form as the footer's "/#how-it-works".
    Each "#…" is the id on that section's <section> element, in
    app/_components/. If a section's id changes, change its link here too.
    They are never highlighted as the current page: isCurrentSection() below
    only matches whole pages, and these are places on one page. */
export const landingSectionLinks: NavLink[] = [
  { label: "Features", href: "/#features" },
  { label: "How it works", href: "/#how-it-works" },
  { label: "Pricing", href: "/#pricing" },
  { label: "FAQ", href: "/#faq" },
];

/** True when `pathname` is the link's own page or a page inside it (NL3).
    "/businesses" and "/businesses/hood-hub" match "/businesses"; "/businesses-guide" doesn't. */
export function isCurrentSection(pathname: string, href: string): boolean {
  if (pathname === href) {
    return true;
  }
  // The "/" after href is what stops "/businesses-guide" from matching.
  return pathname.startsWith(href + "/");
}
