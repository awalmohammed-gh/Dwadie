import type { ComponentProps } from "react";
import { CircleHelp, CreditCard, LogOut, UserRound } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { Dropdown } from "@/components/ui/Dropdown";
import { dashboardAccountLinks } from "@/lib/dashboard";

type ProfileDropdownProps = {
  /** The vendor's name, e.g. "Ama Mensah". Used for the initials and the button's name. */
  name: string;
  /** Photo address. Leave out to show initials. */
  photoSrc?: string;
};

type MenuRows = ComponentProps<typeof Dropdown>["items"];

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
  {
    kind: "link",
    label: "Help",
    href: dashboardAccountLinks.help,
    icon: <CircleHelp />,
  },
  { kind: "separator" },
  {
    kind: "link",
    label: "Log out",
    href: dashboardAccountLinks.logOut,
    icon: <LogOut />,
  },
];

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const first = parts[0];
  const last = parts[parts.length - 1];
  if (!first) return "A";
  if (parts.length === 1 || !last) return first.slice(0, 2).toUpperCase();
  return `${first.charAt(0)}${last.charAt(0)}`.toUpperCase();
}

export function ProfileDropdown({ name, photoSrc }: ProfileDropdownProps) {
  const picture = photoSrc ? (
    <Avatar name={name} src={photoSrc} size="md" decorative />
  ) : (
    <span
      aria-hidden="true"
      className="inline-flex size-9 items-center justify-center rounded-full bg-[#e0ece4] font-heading text-xs font-bold text-primary"
    >
      {getInitials(name)}
    </span>
  );

  return (
    <Dropdown
      label={`Account, ${name}`}
      triggerContent={picture}
      items={profileRows}
      align="end"
    />
  );
}
