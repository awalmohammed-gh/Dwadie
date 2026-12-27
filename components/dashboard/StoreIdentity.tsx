"use client";

import Link from "next/link";
import { useStorePictures } from "@/components/store-website/useStorePictures";
import { Avatar } from "@/components/ui/Avatar";
import type { DashboardBusiness } from "@/lib/dashboard";

// The vendor's own store at the top of their dashboard: its logo and name,
// where Dwadie's logo used to be (18.6). A store without a logo has its
// initials. It leads to the dashboard's first page.
//
//   phones and tablets → in the header, beside the menu button
//   1024px and wider   → at the top of the sidebar, with what the store sells
//
// Client Component: it shows the logo the vendor saved in this browser (17.18).

type StoreIdentityProps = {
  business: DashboardBusiness;
  /** Also show what the store sells, under its name. */
  showCategory?: boolean;
};

// ── Styles ───────────────────────────────────────────────────

const linkStyles = "flex min-h-11 min-w-0 items-center gap-2.5 rounded-lg";

// Without a logo: a 40px pale green circle with dark green initials.
const initialsCircle =
  "inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-[#e0ece4] " +
  "font-heading text-[13px] font-bold text-primary";

// A long name goes on to a second line, and then ends with "…".
const nameStyles =
  "line-clamp-2 font-heading text-[15px] leading-[1.15rem] font-bold tracking-[-0.01em] " +
  "wrap-break-word text-foreground";
const categoryStyles = "block truncate text-xs leading-4 text-muted-foreground";

// Two letters for the circle: the first letters of the first two words
// ("Ama's Fashion" → "AF"), or the first two letters of a one-word name.
// Punctuation such as the apostrophe is dropped first. "S" (for store) if
// nothing is left.
function getInitials(name: string): string {
  const [first, second] = name
    .replace(/[^a-zA-Z0-9\s]/g, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (!first) return "S";
  if (!second) return first.slice(0, 2).toUpperCase();
  return `${first.charAt(0)}${second.charAt(0)}`.toUpperCase();
}

export function StoreIdentity({ business, showCategory = false }: StoreIdentityProps) {
  const { name, category, storeSlug, logoSrc, homeHref = "/dashboard" } = business;
  const pictures = useStorePictures(storeSlug, { logo: logoSrc });

  return (
    <Link href={homeHref} className={linkStyles}>
      {/* The name is printed beside the picture, so only the name is read out. */}
      {pictures.logo !== undefined ? (
        <Avatar name={name} src={pictures.logo} size="md" decorative />
      ) : (
        <span aria-hidden="true" className={initialsCircle}>
          {getInitials(name)}
        </span>
      )}

      <span className="min-w-0">
        <span className={nameStyles}>{name}</span>
        {showCategory && <span className={categoryStyles}>{category}</span>}
        <span className="sr-only"> dashboard</span>
      </span>
    </Link>
  );
}
