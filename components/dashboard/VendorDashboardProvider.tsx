"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { VendorDashboard } from "@/lib/vendor-dashboards";

// Gives every part of a dashboard page the shop it belongs to (18.5).
// app/dashboard/[storeSlug]/layout.tsx finds the shop from the address and
// puts this around its pages, so no part needs to know which shop is open.
//
// Client Component: context only works in the browser's parts.

const VendorDashboardContext = createContext<VendorDashboard | null>(null);

type VendorDashboardProviderProps = {
  dashboard: VendorDashboard;
  children: ReactNode;
};

export function VendorDashboardProvider({ dashboard, children }: VendorDashboardProviderProps) {
  return (
    <VendorDashboardContext.Provider value={dashboard}>
      {children}
    </VendorDashboardContext.Provider>
  );
}

/** The dashboard of the shop whose page is open. */
export function useVendorDashboard(): VendorDashboard {
  const dashboard = useContext(VendorDashboardContext);
  if (dashboard === null) {
    throw new Error("Put this part inside VendorDashboardProvider");
  }
  return dashboard;
}

/** Makes links to the open shop's dashboard pages: "/products" becomes
    "/dashboard/kojosgadgets/products". */
export function useDashboardHref(): (path: string) => string {
  const { business } = useVendorDashboard();
  return (path) => `${business.dashboardPath}${path}`;
}
