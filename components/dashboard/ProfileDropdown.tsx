import type { ComponentProps } from "react";
import { CircleHelp, CreditCard, LogOut, UserRound } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { Dropdown } from "@/components/ui/Dropdown";

// The vendor's picture in the dashboard header (7.11). It opens a white menu
// of account links.
//
// Built on the approved Dropdown, which draws the menu with its opening,
// closing and arrow keys (DH6). The picture is the approved Avatar when there
// is a photo, and otherwise a pale green circle with initials, matching the
// sidebar's business box.
//
// No "use client": every row is a link, so nothing here runs a function, and
// the server can draw it. Dropdown itself runs in the browser.

type ProfileDropdownProps = {
  /** The vendor's name, e.g. "Ama Mensah". Used for the initials and the button's name. */
  name: string;
  /** What the shop's dashboard links start with. */
  dashboardPath: string;
  /** Photo address. Leave out to show initials. */
  photoSrc?: string;
};

// The Dropdown's own row type, taken from its props.
type MenuRows = ComponentProps<typeof Dropdown>["items"];

// The menu (DH7). "Log out" goes to the sign-in page until real accounts
// exist (DA2), so it's a link like the others. It is the only way to log out
// now that the sidebar footer no longer has it.
function profileRows(dashboardPath: string): MenuRows {
  return [
    {
      kind: "link",
      label: "Account settings",
      href: `${dashboardPath}/settings/account`,
      icon: <UserRound />,
    },
    {
      kind: "link",
      label: "Subscription",
      href: `${dashboardPath}/subscription`,
      icon: <CreditCard />,
    },
    { kind: "link", label: "Help", href: "/help", icon: <CircleHelp /> },
    { kind: "separator" },
    { kind: "link", label: "Log out", href: "/sign-in", icon: <LogOut /> },
  ];
}

// ── Styles ───────────────────────────────────────────────────

// Without a photo: a 36px pale green circle (#E0ECE4) with dark green
// initials, inside Dropdown's 44px round button.
const initialsCircle =
  "inline-flex size-9 items-center justify-center rounded-full bg-[#e0ece4] " +
  "font-heading text-xs font-bold text-primary";

// Two letters for the circle: the first letters of the first and last words
// ("Ama Mensah" → "AM"), or the first two letters of a one-word name.
// "A" (for account) if the name is empty.
function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const first = parts[0];
  const last = parts[parts.length - 1];
  if (!first) return "A";
  if (parts.length === 1 || !last) return first.slice(0, 2).toUpperCase();
  return `${first.charAt(0)}${last.charAt(0)}`.toUpperCase();
}

export function ProfileDropdown({ name, dashboardPath, photoSrc }: ProfileDropdownProps) {
  // Both pictures are decorative: the button's name already says who it is.
  const picture = photoSrc ? (
    <Avatar name={name} src={photoSrc} size="md" decorative />
  ) : (
    <span aria-hidden="true" className={initialsCircle}>
      {getInitials(name)}
    </span>
  );

  // align="end": the menu lines up with the button's right edge, since the
  // button sits at the right of the header.
  return (
    <Dropdown
      label={`Account, ${name}`}
      triggerContent={picture}
      items={profileRows(dashboardPath)}
      align="end"
    />
  );
}
