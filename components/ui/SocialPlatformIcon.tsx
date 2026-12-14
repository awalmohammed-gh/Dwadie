import type { ReactNode } from "react";
import type { SocialPlatform } from "@/lib/types";

// The outline icon for a social platform: WhatsApp, Instagram, Facebook or
// TikTok. Moved here unchanged from FooterSocialLinks (3.30) when the store
// page (10.10, 10.26) needed the same icons (SVT2).
//
// The installed icon set (lucide-react 1.x) has no brand icons, so these
// four are drawn here, in the same outline style: 24 × 24 grid, 2px line,
// rounded ends. Simple outlines, not the platforms' official logo files.
//
// Server Component: no state. Always hidden from screen readers: the link
// or button around it gives the name.

type SocialPlatformIconProps = {
  platform: SocialPlatform;
  /** The icon's size, e.g. "size-5" for 20px. */
  className: string;
};

/** The shared outline settings every icon below uses. */
function OutlineIcon({
  className,
  children,
}: {
  className: string;
  children: ReactNode;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  );
}

export function SocialPlatformIcon({
  platform,
  className,
}: SocialPlatformIconProps) {
  // A speech bubble with a tail, for WhatsApp.
  if (platform === "whatsapp") {
    return (
      <OutlineIcon className={className}>
        <path d="M3 21l1.7-4.6A8.5 8.5 0 1 1 7.6 19.3Z" />
      </OutlineIcon>
    );
  }

  // A rounded square, a lens and a dot, for Instagram.
  if (platform === "instagram") {
    return (
      <OutlineIcon className={className}>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <path d="M17.5 6.5h.01" />
      </OutlineIcon>
    );
  }

  // A lowercase "f", for Facebook.
  if (platform === "facebook") {
    return (
      <OutlineIcon className={className}>
        <path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V10H6.5v3.5H9V21h3.5v-7.5H15l.5-3.5h-3V7a1 1 0 0 1 1-1H15Z" />
      </OutlineIcon>
    );
  }

  // A music note, for TikTok.
  return (
    <OutlineIcon className={className}>
      <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5" />
      <path d="M14 3a4.5 4.5 0 0 0 4.5 4.5" />
    </OutlineIcon>
  );
}
