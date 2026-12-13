import type { ComponentProps } from "react";
import { CircleHelp, CreditCard, LogOut, UserRound } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { Dropdown } from "@/components/ui/Dropdown";
import { dashboardAccountLinks } from "@/lib/dashboard";

// The vendor's picture in the dashboard header (7.11). It opens a white menu
// of account links.
//
// Built from two approved components, the same way as the marketplace's
// account button (DH6):
//   - Avatar draws the picture
//   - Dropdown draws the menu, with its opening, closing and arrow keys
//
// No "use client": every row is a link, so nothing here runs a function, and
// the server can draw it. Dropdown itself runs in the browser.

type ProfileDropdownProps = {
  /** The vendor's name, e.g. "Ama Mensah". Used for the initials and the button's name. */
  name: string;
  /** Photo address. Leave out to show initials. */
  photoSrc?: string;
};

// The Dropdown's own row type, taken from its props.
type MenuRows = ComponentProps<typeof Dropdown>["items"];

// The menu (DH7). "Log out" goes to the sign-in page until real accounts
// exist (DA2), so it's a link like the others.
const profileRows: MenuRows = [
  {
    kind: "link",
    label: "Account settings",
    href: dashboardAccountLinks.account,
    icon: <UserRound />,
  },
  {
    kind: "link",
    label: "Subscription",
    href: dashboardAccountLinks.subscription,
    icon: <CreditCard />,
  },
  { kind: "link", label: "Help", href: dashboardAccountLinks.help, icon: <CircleHelp /> },
  { kind: "separator" },
  { kind: "link", label: "Log out", href: dashboardAccountLinks.logOut, icon: <LogOut /> },
];

export function ProfileDropdown({ name, photoSrc }: ProfileDropdownProps) {
  // Avatar's 40px "md" size inside Dropdown's 44px round button. The brief
  // asks for 36px, but Avatar's approved sizes are 32px and 40px, so 40px
  // keeps the button's 44px touch area and matches the marketplace (DH8).
  // decorative: the button's name already says who it is.
  const picture = <Avatar name={name} src={photoSrc} size="md" decorative />;

  // align="end": the menu lines up with the button's right edge, since the
  // button sits at the right of the header.
  return (
    <Dropdown
      label={`Account, ${name}`}
      triggerContent={picture}
      items={profileRows}
      align="end"
    />
  );
}
