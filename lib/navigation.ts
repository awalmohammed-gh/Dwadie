// Site navigation data and helpers (NLT2).
// Kept here once, so the desktop row (3.2) and the mobile menu (3.6) always match.

import type { NavLink } from "@/lib/types";

/** The four main links, in display order (NL1). Used by the desktop row (3.2)
    and, later, the mobile menu (3.6).
    Placeholder addresses: these pages don't exist yet, so they show "page not found". */
export const mainNavLinks: NavLink[] = [
  { label: "Explore", href: "/" },
  { label: "Businesses", href: "/#discover-businesses" },
  { label: "Categories", href: "/marketplace" },
  { label: "Pricing", href: "/start-selling#pricing" },
];

/** The two account actions (NA2). Used by AuthActions in the desktop navbar (3.4)
    and the mobile menu (3.6).
    Named entries instead of a list, because each action has its own look and position. */
export const authLinks = {
  signIn: { label: "Sign in", href: "/sign-in" },
  startSelling: { label: "Start selling", href: "/sign-up" },
};

/** The seller landing hero's second action (HC3), used by HeroActions (3.11):
    takes visitors back to the main marketplace homepage (/). */
export const exploreBusinessesLink: NavLink = {
  label: "Explore marketplace",
  href: "/",
};

/** The seller landing page (/start-selling) navbar's section links (3.36, R2):
    each one jumps to a section on /start-selling. */
export const landingSectionLinks: NavLink[] = [
  { label: "Features", href: "/start-selling#features" },
  { label: "How it works", href: "/start-selling#how-it-works" },
  { label: "Pricing", href: "/start-selling#pricing" },
  { label: "FAQ", href: "/start-selling#faq" },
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
