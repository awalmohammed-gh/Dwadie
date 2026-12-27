"use client";

import type { ReactNode } from "react";
import { useStoreTemplate } from "@/components/store-website/useStoreTemplate";
import type { StoreTemplateId } from "@/lib/types";

// Shows a page's Beauty design in a Beauty store, and the design the other
// templates share everywhere else (17.35).
//
// Client Component: the vendor may have saved another design in this browser.

type StoreDesignSwitchProps = {
  storeSlug: string;
  /** The design the page was built with (websiteFor). */
  builtTemplateId: StoreTemplateId;
  beauty: ReactNode;
  /** The page in the other designs. */
  children: ReactNode;
};

export function StoreDesignSwitch({
  storeSlug,
  builtTemplateId,
  beauty,
  children,
}: StoreDesignSwitchProps) {
  const templateId = useStoreTemplate(storeSlug, builtTemplateId);
  return templateId === "beauty" ? beauty : children;
}
