import { CircleHelp, LogOut, UserRound } from "lucide-react";
import { SidebarNavigationItem } from "@/components/dashboard/SidebarNavigationItem";
import { dashboardAccountLinks } from "@/lib/dashboard";

// The bottom of the dashboard sidebar (7.5): Help, Account and Log out,
// under a thin grey line.
// Server Component: no state. All three are links, drawn like the sidebar's
// other links so the whole sidebar reads as one list (SN5).
//
// "Log out" goes to the sign-in page until real accounts exist (DA2).

// ── Styles ───────────────────────────────────────────────────

// mt-auto pushes the footer to the bottom of the sidebar.
// The 1px grey line on top separates it from the pages above.
const footerStyles = "mt-auto border-t border-border px-4 py-4";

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
        <li>
          <SidebarNavigationItem
            label="Log out"
            href={dashboardAccountLinks.logOut}
            icon={<LogOut />}
          />
        </li>
      </ul>
    </div>
  );
}
