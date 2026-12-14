import { CircleHelp, UserRound } from "lucide-react";
import { SidebarNavigationItem } from "@/components/dashboard/SidebarNavigationItem";
import { dashboardAccountLinks } from "@/lib/dashboard";

export function SidebarFooter() {
  return (
    <div className="mt-auto px-3.5 pt-4 pb-5">
      <ul aria-label="Help and account" className="flex flex-col gap-1">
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
