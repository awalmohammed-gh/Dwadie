"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { NoNewStore } from "@/components/onboarding/NoNewStore";
import { useNewStore } from "@/components/onboarding/useNewStore";
import { StoreContainer } from "@/components/store-website/StoreContainer";
import { StoreOpeningSoon } from "@/components/store-website/StoreOpeningSoon";
import { newStoreDashboardHref, newStoreWebsiteHref } from "@/lib/new-store";

// The new store's website as customers will see it (17.37), under a line for
// the vendor with the way back to their dashboard.
//
// Client Component: the new store is kept in this browser.

type NewStoreWebsiteProps = {
  dwadieLinks: { label: string; href: string }[];
  headingFontClassName: string;
};

// The vendor's line: a pale tint of the store's colour, above the header.
const noticeStyles = "border-b border-primary/15 bg-primary-soft text-sm text-primary";
const noticeRowStyles =
  "flex flex-col gap-1 py-2 sm:flex-row sm:items-center sm:justify-between sm:gap-6";
const backLinkStyles =
  "inline-flex min-h-10 shrink-0 items-center gap-1.5 font-semibold underline-offset-4 " +
  "hover:underline";

export function NewStoreWebsite({ dwadieLinks, headingFontClassName }: NewStoreWebsiteProps) {
  const newStore = useNewStore();

  if (newStore === undefined) {
    return (
      <p role="status" className="px-4 py-8 text-sm text-muted-foreground">
        Loading your website…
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

  const { store, templateId, willSell } = newStore;
  return (
    <StoreOpeningSoon
      store={store}
      templateId={templateId}
      willSell={willSell}
      homeHref={newStoreWebsiteHref}
      dwadieLinks={dwadieLinks}
      headingFontClassName={headingFontClassName}
      notice={
        <aside aria-label="About this page" className={noticeStyles}>
          <StoreContainer className={noticeRowStyles}>
            <p>Customers see this page until you publish your first product.</p>
            <Link href={newStoreDashboardHref} className={backLinkStyles}>
              <ArrowLeft aria-hidden="true" className="size-4" />
              Back to your dashboard
            </Link>
          </StoreContainer>
        </aside>
      }
    />
  );
}
