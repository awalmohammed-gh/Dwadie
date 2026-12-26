import type { Metadata } from "next";
import { InformationPage } from "@/components/layout/InformationPage";
import { cookiesPage } from "@/lib/site-pages";

export const metadata: Metadata = {
  title: cookiesPage.title,
  description: cookiesPage.summary,
  // Not listed by search engines until the real text is in place.
  robots: { index: false },
};

export default function CookiesPage() {
  return <InformationPage page={cookiesPage} />;
}
