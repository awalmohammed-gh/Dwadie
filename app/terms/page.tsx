import type { Metadata } from "next";
import { InformationPage } from "@/components/layout/InformationPage";
import { termsPage } from "@/lib/site-pages";

export const metadata: Metadata = {
  title: termsPage.title,
  description: termsPage.summary,
  // Not listed by search engines until the real text is in place.
  robots: { index: false },
};

export default function TermsPage() {
  return <InformationPage page={termsPage} />;
}
