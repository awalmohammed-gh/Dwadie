import { Avatar } from "@/components/ui/Avatar";

// The store's picture on its page (10.5, SV5): 64px on phones and 88px from
// 640px, inside a 4px white ring, so it stands out where it overlaps the
// cover photo. The approved Avatar's "profile" size: the store's logo, or
// its initials when there is none or it fails to load (SF2).
//
// Server Component: no state. Decorative: the store's name is the heading
// beside it, so screen readers hear the name once (AV6).

type StoreProfileAvatarProps = {
  /** The store's name, for the initials. */
  name: string;
  /** The logo's address. Leave out to show initials. */
  logoSrc?: string;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// The white ring: 4px of white round the picture, a soft shadow, a circle.
const ringStyles = "inline-flex rounded-full bg-surface p-1 shadow-sm";

export function StoreProfileAvatar({
  name,
  logoSrc,
  className,
}: StoreProfileAvatarProps) {
  let ringClasses = ringStyles;
  if (className) {
    ringClasses = `${ringStyles} ${className}`;
  }

  return (
    <span className={ringClasses}>
      <Avatar name={name} src={logoSrc} size="profile" decorative />
    </span>
  );
}
