"use client";

import { ChartNoAxesColumn } from "lucide-react";
import { DashboardFrame } from "@/components/dashboard/DashboardLayout";
import { DashboardPageTitle } from "@/components/dashboard/DashboardPageTitle";
import { NewStoreLinkCard } from "@/components/dashboard/NewStoreLinkCard";
import { StoreTaskList } from "@/components/dashboard/StoreTaskList";
import { NoNewStore } from "@/components/onboarding/NoNewStore";
import { markLinkShared, useNewStore } from "@/components/onboarding/useNewStore";
import { useCopyStoreLink } from "@/components/dashboard/useCopyStoreLink";
import type { DashboardBusiness } from "@/lib/dashboard";
import {
  newStoreDashboardHref,
  newStoreTasks,
  newStoreWebsiteHref,
  type NewStore,
} from "@/lib/new-store";
import { storeLink } from "@/lib/onboarding";
import { sampleStore } from "@/lib/sample-store";

// The first look at the dashboard (17.37): what to do before customers can
// shop, instead of charts with nothing in them.
//
//   phones and tablets  one column: the to-do list, the store link, visits
//   1024px+             the to-do list on the left (8 of 12), the rest beside it
//
// Client Component: the new store is kept in this browser.

// ── Styles ───────────────────────────────────────────────────

const pageStack = "flex flex-col gap-6";
const columnsGrid = "grid grid-cols-1 items-start gap-5 lg:grid-cols-12";
const wideColumn = "min-w-0 lg:col-span-8";
const narrowColumn = "flex min-w-0 flex-col gap-5 lg:col-span-4";

// Where the figures will be: a dashed box, so it reads as not there yet.
const visitsStyles =
  "flex items-start gap-3 rounded-xl border border-dashed border-input p-5 " +
  "text-[13.5px] leading-6 text-muted-foreground";

/** The new store, as the sidebar and header show a business. */
function toBusiness({ store }: NewStore): DashboardBusiness {
  return {
    name: store.name,
    category: store.category,
    storeSlug: store.slug,
    logoSrc: store.logoSrc,
    storeUrl: newStoreWebsiteHref,
    // Setup doesn't ask for the owner's own name.
    ownerName: store.name,
    unreadNotifications: 0,
    activity: [],
    // The other pages are still the example shop's (see the note below).
    dashboardPath: sampleStore.dashboardPath,
    homeHref: newStoreDashboardHref,
  };
}

export function FirstDayDashboard() {
  const newStore = useNewStore();

  if (newStore === undefined) {
    return (
      <p role="status" className="px-4 py-8 text-sm text-muted-foreground">
        Loading your dashboard…
      </p>
    );
  }
  if (newStore === null) {
    return (
      <main>
        <NoNewStore />
      </main>
    );
  }
  return <FirstDay newStore={newStore} />;
}

function FirstDay({ newStore }: { newStore: NewStore }) {
  const { store } = newStore;
  const { copyState, announcement, copyStoreLink } = useCopyStoreLink(`/${store.slug}`);

  async function shareLink() {
    if (await copyStoreLink()) {
      markLinkShared(newStore);
    }
  }

  return (
    <DashboardFrame currentPage="overview" business={toBusiness(newStore)}>
      <div className={pageStack}>
        <DashboardPageTitle
          title={`Welcome, ${store.name}`}
          description="Your store is set up. Here is what to do before customers can shop."
        />

        <div className={columnsGrid}>
          <div className={wideColumn}>
            <StoreTaskList
              tasks={newStoreTasks(newStore)}
              copyState={copyState}
              onCopyLink={shareLink}
            />
          </div>

          <div className={narrowColumn}>
            <NewStoreLinkCard
              linkText={storeLink(store.slug)}
              websiteHref={newStoreWebsiteHref}
              copyState={copyState}
              onCopyLink={shareLink}
            />
            <p className={visitsStyles}>
              <ChartNoAxesColumn aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
              Your store visits and WhatsApp clicks show here once your first product is
              published.
            </p>
          </div>
        </div>

        {/* TEMPORARY until the backend keeps stores. */}
        <p className="text-xs leading-5 text-muted-foreground">
          This is a preview, kept in this browser only. Your store link doesn&apos;t open for
          customers yet, and the other dashboard pages still show our example shop,
          Ama&apos;s Fashion.
        </p>

        {/* Both "Copy link" buttons are heard here. */}
        <span role="status" className="sr-only">
          {announcement}
        </span>
      </div>
    </DashboardFrame>
  );
}
