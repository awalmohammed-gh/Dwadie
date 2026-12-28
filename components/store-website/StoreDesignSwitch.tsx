"use client";

import type { ReactNode } from "react";
import { useStoreTemplate } from "@/components/store-website/useStoreTemplate";
import type { StoreTemplateId } from "@/lib/types";

// Shows a page in the design of the store's template. A page that some templates
// share takes it as its children.
//
// Client Component: the vendor may have saved another design in this browser.

type StoreDesignSwitchProps = {
  storeSlug: string;
  /** The design the page was built with (websiteFor). */
  builtTemplateId: StoreTemplateId;
  /** Left out where Artisan shares the other designs' page. */
  artisan?: ReactNode;
  beauty: ReactNode;
  /** Left out where Boutique shares the other designs' page. */
  boutique?: ReactNode;
  /** Left out where Fragrance shares the other designs' page. */
  fragrance?: ReactNode;
  /** Left out where Fresh shares the other designs' page. */
  fresh?: ReactNode;
  /** Left out where Tech shares the other designs' page. */
  tech?: ReactNode;
  /** The page in the other designs. Left out where every template has its own. */
  children?: ReactNode;
};

export function StoreDesignSwitch({
  storeSlug,
  builtTemplateId,
  artisan,
  beauty,
  boutique,
  fragrance,
  fresh,
  tech,
  children,
}: StoreDesignSwitchProps) {
  const templateId = useStoreTemplate(storeSlug, builtTemplateId);
  if (templateId === "beauty") {
    return beauty;
  }
  if (templateId === "artisan" && artisan !== undefined) {
    return artisan;
  }
  if (templateId === "boutique" && boutique !== undefined) {
    return boutique;
  }
  if (templateId === "fragrance" && fragrance !== undefined) {
    return fragrance;
  }
  if (templateId === "fresh" && fresh !== undefined) {
    return fresh;
  }
  if (templateId === "tech" && tech !== undefined) {
    return tech;
  }
  return children;
}
