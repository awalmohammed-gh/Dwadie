import type { Metadata } from "next";

// Settings shared by every admin page (Phase 15). It draws nothing of its
// own: each page wraps itself in AdminLayout, like the vendor dashboard's
// pages, so it can say which sidebar link is current (ADM3).
//
// The browser tab reads e.g. "Businesses | Dwadie admin", and search
// engines are asked not to list or follow these pages (ADM4).
//
// NOT SECURITY (ADM4): asking search engines to stay away hides nothing.
// Real access control must be checked on the server for every admin page
// and action, once accounts exist.

export const metadata: Metadata = {
  title: {
    default: "Dwadie admin",
    template: "%s | Dwadie admin",
  },
  robots: { index: false, follow: false },
};

export default function AdminRouteLayout({ children }: LayoutProps<"/admin">) {
  return children;
}
