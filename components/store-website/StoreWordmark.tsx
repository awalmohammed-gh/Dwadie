import Link from "next/link";
import { Avatar } from "@/components/ui/Avatar";

// The store's name as its mark at the left of a store website's header
// (16.45): the name in the serif heading font and the store's colour, like
// a shop sign, one link back to the store's homepage. A store with a logo
// shows it before the name; a store without one shows only the name (no
// initials circle, which looks unfinished beside a serif name).
//
// The marketplace's store pages keep the approved StoreLogo (10.1).
//
// Server Component: no state. The Avatar notices in the browser when the
// logo loads or fails (AVT1), so this doesn't have to.

type StoreWordmarkProps = {
  /** The store's name, e.g. "Bolga Weavers". */
  name: string;
  /** The logo's address. Leave out to show the name alone. */
  logoSrc?: string;
  /** The store's homepage. */
  href: string;
};

// ── Styles ───────────────────────────────────────────────────

// At least 44px tall so it's easy to tap, logo and name 10px apart.
// min-w-0 lets the name shrink inside the header row.
const linkStyles = "inline-flex min-h-11 min-w-0 items-center gap-2.5 rounded-sm";

// 20px semibold serif (24px from 1024px) in the store's colour. A long
// name ends with dots past 200px on phones and 360px from 640px.
const nameStyles =
  "truncate font-heading text-xl font-semibold text-store-primary " +
  "max-w-50 sm:max-w-90 lg:text-2xl";

export function StoreWordmark({ name, logoSrc, href }: StoreWordmarkProps) {
  return (
    <Link href={href} className={linkStyles}>
      {/* Decorative: the name is printed beside it, so screen readers hear
          the name once, as the link's name. 40px. */}
      {logoSrc !== undefined && <Avatar name={name} src={logoSrc} size="md" decorative />}
      <span className={nameStyles}>{name}</span>
    </Link>
  );
}
