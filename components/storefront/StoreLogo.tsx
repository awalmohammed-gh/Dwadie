import Link from "next/link";
import { Avatar } from "@/components/ui/Avatar";

// The store's own mark at the left of the store navbar (10.1): the store's
// logo with its name beside it, one link back to the store's home page.
// Shoppers on a store page see the shop's brand here, not Dwadie's.
//
// Server Component (SFT2): no state. The Avatar inside notices in the
// browser when the logo loads or fails (AVT1), so this doesn't have to.

type StoreLogoProps = {
  /** The store's name, e.g. "Hood Hub". Printed beside the logo, and
      used for the initials when there is no logo (SF2). */
  name: string;
  /** The logo's address. Leave out to show initials (SF2). */
  logoSrc?: string;
  /** The store's home page (SF4). */
  href: string;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles (SFT5) ────────────────────────────────────────────

// At least 44px tall so it's easy to tap, logo and name centred and 10px
// apart. Small rounded corners for the site's green focus outline, like
// the approved Logo. min-w-0 lets the name shrink inside a navbar row.
const linkStyles =
  "inline-flex min-h-11 min-w-0 items-center gap-2.5 rounded-sm";

// 16px semibold heading font in dark green (SF3). A long name ends with
// dots past 180px on phones and past 320px from 640px, so it can't push
// the navbar links aside.
const nameStyles =
  "truncate font-heading text-base font-semibold text-primary " +
  "max-w-45 sm:max-w-80";

export function StoreLogo({ name, logoSrc, href, className }: StoreLogoProps) {
  let classes = linkStyles;
  if (className) {
    classes = `${linkStyles} ${className}`;
  }

  return (
    <Link href={href} className={classes}>
      {/* Decorative: the name is printed beside it, so screen readers hear
          the name once, as the link's name (SF4, AV6). 40px (SF1). */}
      <Avatar name={name} src={logoSrc} size="md" decorative />
      <span className={nameStyles}>{name}</span>
    </Link>
  );
}
