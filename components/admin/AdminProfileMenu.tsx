import type { ComponentProps } from "react";
import { LogOut, Settings, Store } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { Dropdown } from "@/components/ui/Dropdown";
import { adminAccountLinks } from "@/lib/admin";

// The administrator in the admin header (15.4): their name and role, and a
// 40px picture that opens a menu of account actions.
//
// Built on the approved Dropdown (its round trigger holds the approved
// 40px Avatar) like the vendor's ProfileDropdown, with the admin's own
// rows (ADM12).
//
// No "use client": every row is a link, so the server can draw it.
// Dropdown and Avatar themselves run in the browser.

type AdminProfileMenuProps = {
  /** e.g. "Kwame Boateng". */
  name: string;
  /** e.g. "Platform administrator". */
  role: string;
  /** Photo address. Leave out to show initials. */
  photoSrc?: string;
};

// The Dropdown's own row type, taken from its props.
type MenuRows = ComponentProps<typeof Dropdown>["items"];

// "Log out" goes to the sign-in page until real accounts exist, like the
// vendor dashboard's.
const menuRows: MenuRows = [
  {
    kind: "link",
    label: "Admin settings",
    href: adminAccountLinks.settings,
    icon: <Settings />,
  },
  {
    kind: "link",
    label: "Back to marketplace",
    href: adminAccountLinks.marketplace,
    icon: <Store />,
  },
  { kind: "separator" },
  {
    kind: "link",
    label: "Log out",
    href: adminAccountLinks.logOut,
    icon: <LogOut />,
  },
];

// ── Styles ───────────────────────────────────────────────────

// The name and role beside the picture, 10px apart.
const wrapperStyles = "flex items-center gap-2.5";

// Right-aligned against the picture. Hidden on phones, where the header
// has no room; the button's own name still says who it is.
const nameBlock = "hidden text-right leading-tight sm:block";

// 14px semibold name, 12px grey role (5.57:1 on white).
const nameStyles = "text-sm font-semibold text-foreground";
const roleStyles = "text-xs text-muted-foreground";

export function AdminProfileMenu({ name, role, photoSrc }: AdminProfileMenuProps) {
  return (
    <div className={wrapperStyles}>
      <div className={nameBlock}>
        <p className={nameStyles}>{name}</p>
        <p className={roleStyles}>{role}</p>
      </div>

      {/* The picture is decorative: the button's name says who it is.
          align="end": the menu lines up with the button's right edge. */}
      <Dropdown
        label={`Account, ${name}`}
        triggerContent={<Avatar name={name} src={photoSrc} size="md" decorative />}
        items={menuRows}
        align="end"
      />
    </div>
  );
}
