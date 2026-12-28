"use client";

import { Check, CircleAlert, Copy, Share2 } from "lucide-react";
import {
  arrowStyles,
  iconTileStyles,
  labelStyles,
  rowStyles,
} from "@/components/dashboard/quickActionStyles";
import { useCopyStoreLink } from "@/components/dashboard/useCopyStoreLink";
import { useVendorDashboard } from "@/components/dashboard/VendorDashboardProvider";

// The quick action "Share store link": looks like the other shortcuts, but
// copies the store's link, ready to paste into a chat or a post, instead of
// opening a page.
//
// Client Component: it uses the clipboard and shows whether it worked.

type ShareStoreLinkItemProps = {
  label: string;
};

export function ShareStoreLinkItem({ label }: ShareStoreLinkItemProps) {
  const { business } = useVendorDashboard();
  const { copyState, announcement, copyStoreLink } = useCopyStoreLink(business.storeUrl);

  let words = label;
  let resultIcon = <Copy aria-hidden="true" className={arrowStyles} />;
  if (copyState === "copied") {
    words = "Store link copied";
    resultIcon = <Check aria-hidden="true" className={arrowStyles} />;
  }
  if (copyState === "failed") {
    words = "Couldn't copy the link";
    resultIcon = <CircleAlert aria-hidden="true" className={arrowStyles} />;
  }

  return (
    <>
      <button type="button" onClick={copyStoreLink} className={`${rowStyles} w-full text-left`}>
        <span aria-hidden="true" className={iconTileStyles}>
          <Share2 />
        </span>
        <span className={labelStyles}>{words}</span>
        {resultIcon}
      </button>

      {/* Always on the page, so screen readers read each result. */}
      <span role="status" className="sr-only">
        {announcement}
      </span>
    </>
  );
}
