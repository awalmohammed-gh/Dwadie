"use client";

import { Suspense, type ReactNode } from "react";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { DashboardLayout } from "@/components/dashboard/DashboardLayout";
import { LoadingForm } from "@/components/dashboard/LoadingForm";
import {
  useDashboardHref,
  useVendorDashboard,
} from "@/components/dashboard/VendorDashboardProvider";
import { SettingsHeader } from "@/components/settings/SettingsHeader";
import { SettingsTab } from "@/components/settings/SettingsTab";
import { findWebsiteTab, websiteTabs, type WebsiteTabKey } from "@/lib/website-editor";

// The frame of every website editor tab (17.10): the dashboard around it
// with "Storefront" marked, the heading, links to the logo and colours and
// to the page being edited, the tabs, then the tab's own form.
//
// Client Component: the open shop's address reaches it through React context.

type WebsitePageLayoutProps = {
  /** The tab whose page this is. */
  currentTab: WebsiteTabKey;
  /** The tab's form. It may still be loading. */
  children: ReactNode;
};

// ── Styles ───────────────────────────────────────────────────

// The two links in a row under the heading, wrapping on phones.
const linksStyles = "mt-3 flex flex-wrap items-center gap-x-6 gap-y-1";

// Dark green, 14px, 44px tall to press.
const linkStyles =
  "inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-primary " +
  "underline-offset-4 hover:underline";

// TEMPORARY until there is a backend: a note that edits stay on this device.
const noteStyles = "text-sm text-muted-foreground";

// The tabs over a light line. The row scrolls sideways on phones.
const tabBarStyles = "mt-3 overflow-x-auto border-b border-border";
const tabListStyles = "flex gap-1";

const contentStyles = "mt-6";

export function WebsitePageLayout({ currentTab, children }: WebsitePageLayoutProps) {
  const { business } = useVendorDashboard();
  const dashboardHref = useDashboardHref();
  // The page of the shop's website this tab edits.
  const pageHref = `/${business.storeSlug}${findWebsiteTab(currentTab).publicPath}`;

  return (
    <DashboardLayout currentPage="storefront">
      <SettingsHeader
        title="Your website"
        description="The words and pictures customers see on your store's website."
      />
      <div className={linksStyles}>
        {/* noopener: the store's tab can't reach back into the dashboard. */}
        <a href={pageHref} target="_blank" rel="noopener noreferrer" className={linkStyles}>
          View this page
          <ExternalLink aria-hidden="true" className="size-3.5" />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        <Link href={dashboardHref("/settings/branding")} className={linkStyles}>
          Logo and colours
        </Link>
      </div>
      <p className={noteStyles}>For now, saved changes show only in this browser.</p>

      <nav aria-label="Your website" className={tabBarStyles}>
        <ul role="list" className={tabListStyles}>
          {websiteTabs.map((tab) => (
            <li key={tab.key}>
              <SettingsTab label={tab.label} href={dashboardHref(tab.path)} current={tab.key === currentTab} />
            </li>
          ))}
        </ul>
      </nav>

      <div className={contentStyles}>
        <Suspense fallback={<LoadingForm />}>{children}</Suspense>
      </div>
    </DashboardLayout>
  );
}
