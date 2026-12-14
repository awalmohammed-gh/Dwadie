import { CircleHelp, UserRound } from "lucide-react";
import { SidebarNavigationItem } from "@/components/dashboard/SidebarNavigationItem";
import { dashboardAccountLinks } from "@/lib/dashboard";

// The bottom of the dashboard sidebar (7.5): Help and Account.
// Server Component: no state. Both are links, drawn like the sidebar's
// other links so the whole sidebar reads as one list (SN5).
//
// "Log out" is no longer here: it lives in the profile menu in the header.

// ── Styles ───────────────────────────────────────────────────

// mt-auto pushes the footer to the bottom of the sidebar. 14px from the
// sides, lined up with the page links above; no dividing line any more.
const footerStyles = "mt-auto px-3.5 pt-4 pb-5";

// 4px between the links.
const listStyles = "flex flex-col gap-1";

export function SidebarFooter() {
  return (
    <div className={footerStyles}>
      <ul aria-label="Help and account" className={listStyles}>
        <li>
          <SidebarNavigationItem
            label="Help"
            href={dashboardAccountLinks.help}
            icon={<CircleHelp />}
          />
        </li>
        <li>
          <SidebarNavigationItem
            label="Account"
            href={dashboardAccountLinks.account}
            icon={<UserRound />}
          />
        </li>
      </ul>
    </div>
  );
}
