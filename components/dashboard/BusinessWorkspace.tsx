"use client";

import { useStorePictures } from "@/components/store-website/useStorePictures";
import { Avatar } from "@/components/ui/Avatar";

// The vendor's business, under the logo in the sidebar (7.2): a round
// picture, the business name and its category.
// Client Component: it shows the logo the vendor saved in this browser (17.18).

type BusinessWorkspaceProps = {
  /** The store's address part, e.g. "amasfashion". */
  storeSlug: string;
  /** e.g. "Ama's Fashion". */
  name: string;
  /** e.g. "Fashion". */
  category: string;
  /** The business logo. Leave out to show its initials. */
  logoSrc?: string;
};

// ── Styles ───────────────────────────────────────────────────

// A pale grey-green box (#F2F5F2), 16px below the logo bar, with the picture
// on the left and two lines of text (WS1). mx-3.5 lines its edges up with
// the navigation rows below.
const workspaceBox =
  "mx-3.5 mt-4 flex items-center gap-3 rounded-xl bg-[#f2f5f2] p-2.5";

// Without a logo: a 38px pale green circle (#E0ECE4) with dark green
// initials. Drawn here, not by Avatar, so its colours match this design.
const initialsCircle =
  "inline-flex size-9.5 shrink-0 items-center justify-center rounded-full " +
  "bg-[#e0ece4] font-heading text-xs font-bold text-primary";

// min-w-0 lets a long name shrink, so truncate can end it with "…".
const textColumn = "min-w-0";

// 13px bold name and 12px grey category.
const nameStyles = "truncate text-[13px] font-bold text-foreground";
const categoryStyles = "truncate text-xs text-muted-foreground";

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

export function BusinessWorkspace({
  storeSlug,
  name,
  category,
  logoSrc,
}: BusinessWorkspaceProps) {
  const pictures = useStorePictures(storeSlug, { logo: logoSrc });

  return (
    <div className={workspaceBox}>
      {/* Hidden from screen readers either way: the name is printed right
          next to it (WS2). */}
      {pictures.logo !== undefined ? (
        <Avatar name={name} src={pictures.logo} size="md" decorative />
      ) : (
        <span aria-hidden="true" className={initialsCircle}>
          {getInitials(name)}
        </span>
      )}

      <div className={textColumn}>
        <p className={nameStyles}>{name}</p>
        <p className={categoryStyles}>{category}</p>
      </div>
    </div>
  );
}
