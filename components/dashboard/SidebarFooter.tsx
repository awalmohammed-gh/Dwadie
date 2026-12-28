import { CircleHelp, UserRound } from "lucide-react";
import { PoweredByDwadie } from "@/components/dashboard/PoweredByDwadie";
import { SidebarNavigationItem } from "@/components/dashboard/SidebarNavigationItem";

// The bottom of the dashboard sidebar (7.5): Help and Account, then
// "Powered by Dwadie" under a line (18.6).
// Server Component: no state. Both are links, drawn like the sidebar's
// other links so the whole sidebar reads as one list (SN5).
//
// "Log out" is no longer here: it lives in the profile menu in the header.

// ── Styles ───────────────────────────────────────────────────

// mt-auto pushes the footer to the bottom of the sidebar. 14px from the
// sides, lined up with the page links above; no dividing line any more.
const footerStyles = "mt-auto px-3.5 pt-4 pb-2";

// 4px between the links.
const listStyles = "flex flex-col gap-1";

// Its words line up with the links' icons above.
const poweredByStyles = "mt-3 border-t border-border/70 px-3 pt-1";

type SidebarFooterProps = {
  /** The page "Account" opens. */
  accountHref: string;
};

export function SidebarFooter({ accountHref }: SidebarFooterProps) {
  return (
    <div className={footerStyles}>
      <ul aria-label="Help and account" className={listStyles}>
        <li>
          <SidebarNavigationItem
            label="Help"
            href="/help"
            icon={<CircleHelp />}
          />
        </li>
        <li>
          <SidebarNavigationItem
            label="Account"
            href={accountHref}
            icon={<UserRound />}
          />
        </li>
      </ul>
      <PoweredByDwadie className={poweredByStyles} />
    </div>
  );
}
