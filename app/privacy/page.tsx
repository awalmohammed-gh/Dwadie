import type { Metadata } from "next";
import { InformationPage } from "@/components/layout/InformationPage";
import { privacyPage } from "@/lib/site-pages";

export const metadata: Metadata = {
  title: privacyPage.title,
  description: privacyPage.summary,
  // Not listed by search engines until the real text is in place.
  robots: { index: false },
};

export default function PrivacyPage() {
  return <InformationPage page={privacyPage} />;
}
