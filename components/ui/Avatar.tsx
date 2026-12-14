"use client";

// Client Component (AVT1): it must react in the browser when the photo loads or fails (AV5).

import { useState } from "react";
import Image from "next/image";
import { User } from "lucide-react";
import type { AvatarSize } from "@/lib/types";

type AvatarProps = {
  /** Person's or business's name. Used for the initials and for screen readers. */
  name: string;
  /** Photo address. Leave out to show initials. */
  src?: string;
  /** Defaults to "md" (40px). */
  size?: AvatarSize;
  /** Set when the name is printed next to the avatar, so it isn't read twice (AV6). */
  decorative?: boolean;
  /** For layout only (outer spacing). */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// Circle with a 1px light ring (AV2), pale grey inside, dark green initials
// in the heading font (AV3). overflow-hidden crops the photo to the circle.
const wrapperStyles =
  "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full " +
  "border border-border bg-muted align-middle select-none " +
  "font-heading font-semibold text-primary";

// The photo covers the whole circle, cropped to its centre, never stretched (AV2).
const photoStyles = "absolute inset-0 size-full object-cover";

// Person icon for an empty name (AV4).
const iconColour = "text-muted-foreground";

// One entry per size (AV1): circle size, initials size, icon size,
// and the pixel size next/image uses to pick a small enough photo.
const sizeStyles: Record<
  AvatarSize,
  { box: string; text: string; icon: string; pixels: number }
> = {
  sm: { box: "size-8", text: "text-xs", icon: "size-4", pixels: 32 },
  md: { box: "size-10", text: "text-sm", icon: "size-5", pixels: 40 },
  lg: { box: "size-12", text: "text-base", icon: "size-6", pixels: 48 },
  xl: { box: "size-16", text: "text-2xl", icon: "size-8", pixels: 64 },
  // The store page's profile picture (10.5, SV5): 64px on phones, 88px from
  // 640px. The photo file is picked for the larger size.
  profile: {
    box: "size-16 sm:size-22",
    text: "text-2xl sm:text-[1.75rem]",
    icon: "size-8 sm:size-10",
    pixels: 88,
  },
};

// ── Initials (AV4) ───────────────────────────────────────────

// The first whole character of a word, or "" if there is no word.
// Array.from splits by whole characters, so letters that JavaScript stores
// as two parts are not cut in half (word[0] would cut them).
function firstCharacter(word: string | undefined): string {
  if (word === undefined) {
    return "";
  }
  return Array.from(word)[0] ?? "";
}

// "Ama Mensah" → "AM", "Kwame Osei Boateng" → "KB", "Dwadie" → "D", "  " → "".
function getInitials(name: string): string {
  // Split on any run of spaces, and drop empty pieces.
  const words = name.trim().split(/\s+/).filter(Boolean);

  if (words.length === 0) {
    return "";
  }

  const firstLetter = firstCharacter(words[0]);

  if (words.length === 1) {
    return firstLetter.toUpperCase();
  }

  const lastLetter = firstCharacter(words[words.length - 1]);
  return (firstLetter + lastLetter).toUpperCase();
}

// ── Component ────────────────────────────────────────────────

export function Avatar({
  name,
  src,
  size = "md",
  decorative = false,
  className,
}: AvatarProps) {
  // Which photo address finished loading, and which one failed (AVT3).
  // Storing the address (not true/false) means a new photo is tried automatically.
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const showPhoto = src !== undefined && src !== failedSrc;
  // Initials show while there is no photo, while it loads, and if it fails (AV5).
  const showInitials = src === undefined || src !== loadedSrc;

  const initials = getInitials(name);
  const sizing = sizeStyles[size];

  const wrapperClasses = [wrapperStyles, sizing.box, sizing.text, className]
    .filter(Boolean)
    .join(" ");

  // Screen readers (AVT4): announce the name once, whatever is showing.
  // Decorative avatars are hidden, because the name is printed next to them.
  let accessibilityProps: {
    role?: "img";
    "aria-label"?: string;
    "aria-hidden"?: true;
  };
  if (decorative) {
    accessibilityProps = { "aria-hidden": true };
  } else {
    const label = name.trim() || "User";
    accessibilityProps = { role: "img", "aria-label": label };
  }

  return (
    <span className={wrapperClasses} {...accessibilityProps}>
      {showInitials && (
        <span aria-hidden="true">
          {initials || (
            <User className={`${sizing.icon} ${iconColour}`} />
          )}
        </span>
      )}

      {showPhoto && (
        <Image
          src={src}
          // Empty alt: the wrapper already gives the name.
          alt=""
          width={sizing.pixels}
          height={sizing.pixels}
          onLoad={() => setLoadedSrc(src)}
          onError={() => setFailedSrc(src)}
          className={photoStyles}
        />
      )}
    </span>
  );
}
