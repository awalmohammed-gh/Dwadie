"use client";

import { Download, Plus } from "lucide-react";
import Link from "next/link";
import { useDashboardHref } from "@/components/dashboard/VendorDashboardProvider";

// The Products page's heading (8.1, 18.1): the title, the number of products,
// downloading the list and adding a product.

type ProductsPageHeaderProps = {
  totalCount: number;
  /** Downloads the list. Left out when it is empty: the button then can't be pressed. */
  onDownload?: () => void;
};

// Phones: under the heading, sharing the width. From 640px: beside it.
const buttonStyles =
  "inline-flex h-11 items-center justify-center gap-2 rounded-control border px-4 text-sm " +
  "font-semibold whitespace-nowrap transition-colors duration-150 max-sm:flex-1";
const outlineStyles = "border-input bg-surface text-foreground enabled:hover:bg-muted disabled:opacity-45";
const solidStyles = "border-transparent bg-primary text-surface hover:bg-primary-hover";

export function ProductsPageHeader({ totalCount, onDownload }: ProductsPageHeaderProps) {
  const dashboardHref = useDashboardHref();
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
      <div>
        <h1 className="font-heading text-[1.75rem] leading-9 font-bold tracking-[-0.02em] text-foreground">
          Products
        </h1>
        <p className="mt-0.5 text-sm text-muted-foreground tabular-nums">
          {totalCount} {totalCount === 1 ? "product" : "products"}
        </p>
      </div>

      <div className="flex gap-2.5 max-sm:w-full">
        <button
          type="button"
          onClick={onDownload}
          disabled={onDownload === undefined}
          className={`${buttonStyles} ${outlineStyles}`}
        >
          <Download aria-hidden="true" className="size-4.5" />
          Download list
        </button>
        <Link href={dashboardHref("/products/new")} className={`${buttonStyles} ${solidStyles}`}>
          <Plus aria-hidden="true" className="size-4.5" />
          Add product
        </Link>
      </div>
    </div>
  );
}
