"use client";

// The marketplace header's account button (4.5). A round 44px button with
// the shopper's 40px picture: their photo or initials when signed in, a grey
// person icon when signed out. It opens a small account menu.
//
// Built from two approved components (CA6):
//   - Avatar draws the 40px picture (with no name it draws the person icon)
//   - Dropdown draws the menu, with its opening, closing and arrow keys
//
// Client Component: the menu's Sign out row runs a function (onSignOut).
//
// Shoppers have no accounts of their own yet, so "Sign in" and "Create
// account" open the site's one sign in and sign up (CA4). The signed in rows'
// pages don't exist yet; no page passes a customer, so nobody sees them. The
// rows are suggestions for the project owner to confirm (CA3).

import type { ComponentProps } from "react";
import { LogIn, LogOut, Package, Settings, UserPlus } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { Dropdown } from "@/components/ui/Dropdown";

type Customer = {
  /** e.g. "Ama Mensah". Used for the initials and the button's name. */
  name: string;
  /** Photo address. Leave out to show initials. */
  photoSrc?: string;
};

type CustomerAccountButtonProps = {
  /** The signed-in shopper. Leave out when nobody is signed in. */
  customer?: Customer;
  /** Runs when "Sign out" is chosen. */
  onSignOut?: () => void;
  /** For layout only (outer spacing). */
  className?: string;
};

// The Dropdown's own row type, taken from its props, so this file doesn't
// need a copy of it.
type MenuRows = ComponentProps<typeof Dropdown>["items"];

// The orders and settings addresses are placeholders (CA4).
const accountLinks = {
  signIn: "/sign-in",
  createAccount: "/sign-up",
  orders: "/account/orders",
  settings: "/account/settings",
};

// The menu when nobody is signed in (CA3).
const signedOutRows: MenuRows = [
  { kind: "link", label: "Sign in", href: accountLinks.signIn, icon: <LogIn /> },
  {
    kind: "link",
    label: "Create account",
    href: accountLinks.createAccount,
    icon: <UserPlus />,
  },
];

export function CustomerAccountButton({
  customer,
  onSignOut,
  className,
}: CustomerAccountButtonProps) {
  // Signed out: "Account" and an empty name, which makes Avatar draw the grey
  // person icon. Signed in: "Account, Ama Mensah" and their photo or initials.
  let label = "Account";
  let avatarName = "";
  let photoSrc: string | undefined;
  let rows = signedOutRows;

  if (customer !== undefined) {
    label = `Account, ${customer.name}`;
    avatarName = customer.name;
    photoSrc = customer.photoSrc;

    // The menu when signed in (CA3). Sign out is an action, after a line.
    rows = [
      { kind: "link", label: "My orders", href: accountLinks.orders, icon: <Package /> },
      {
        kind: "link",
        label: "Account settings",
        href: accountLinks.settings,
        icon: <Settings />,
      },
      { kind: "separator" },
      {
        kind: "action",
        label: "Sign out",
        icon: <LogOut />,
        onSelect: () => onSignOut?.(),
      },
    ];
  }

  // 40px picture (Avatar's "md" size). decorative: the button's label already
  // names it, so screen readers don't hear the name twice (CA5).
  const picture = <Avatar name={avatarName} src={photoSrc} size="md" decorative />;

  // align="end": the menu lines up with the button's right edge, since the
  // button sits at the right of the header (CA2).
  return (
    <Dropdown
      label={label}
      triggerContent={picture}
      items={rows}
      align="end"
      className={className}
    />
  );
}
