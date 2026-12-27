import type { Metadata } from "next";
import { FirstDayDashboard } from "@/components/dashboard/FirstDayDashboard";

// The dashboard of a vendor who has just set up their store (17.37):
// /dashboard/welcome.
//
// TEMPORARY address until there are accounts: then /dashboard shows this for
// a store with no products, and the usual overview for the others.

export const metadata: Metadata = {
  title: "Welcome",
};

export default function WelcomePage() {
  return <FirstDayDashboard />;
}
