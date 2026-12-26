import type { Metadata } from "next";

// Settings shared by every dashboard page (17.20). It draws nothing of its
// own: each page wraps itself in DashboardLayout, so it can say which
// sidebar link is current.
//
// Search engines are asked not to list these pages. NOT SECURITY: real
// access control comes with accounts.

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function DashboardRouteLayout({ children }: LayoutProps<"/dashboard">) {
  return children;
}
