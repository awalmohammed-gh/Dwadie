import { authLinks, mainNavLinks } from "@/lib/navigation";
import type { FooterLink, FooterLinkGroupData, SocialLink } from "@/lib/types";

// Footer data (3.29 to 3.32). Kept here so the footer's parts stay data-driven.

/** The three link columns, in display order.
    "Explore" reuses the main navigation, so the two always match.
    Placeholder addresses: none of these pages exist yet, so they show
    "page not found". "How it works" jumps to that section of the seller page (/start-selling). */
export const footerLinkGroups: FooterLinkGroupData[] = [
  {
    title: "Explore",
    links: mainNavLinks,
  },
  {
    title: "For businesses",
    links: [
      authLinks.startSelling,
      authLinks.signIn,
      { label: "How it works", href: "/start-selling#how-it-works" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Help centre", href: "/help" },
    ],
  },
];

/** Legal links in the copyright row (3.31). Placeholder addresses. */
export const legalLinks: FooterLink[] = [
  { label: "Privacy policy", href: "/privacy" },
  { label: "Terms of service", href: "/terms" },
];

/** Dwadie's official social accounts (3.30). EMPTY ON PURPOSE: the brief says
    not to link to accounts that don't exist yet. Add each account here once
    it's real, e.g. { platform: "instagram", href: "https://www.instagram.com/…" }.
    While this is empty, the footer shows no social links at all. */
export const officialSocialLinks: SocialLink[] = [];

/** The year in the copyright line. Written out rather than read from the
    clock, because the homepage is built ahead of time and a clock reading
    would freeze at build time anyway. Update it each January. */
export const copyrightYear = 2026;
