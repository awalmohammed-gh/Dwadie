import type { Metadata } from "next";
import { InformationPage } from "@/components/layout/InformationPage";
import { contactPage } from "@/lib/site-pages";

export const metadata: Metadata = {
  title: contactPage.title,
  description: contactPage.summary,
};

export default function ContactPage() {
  return <InformationPage page={contactPage} />;
}
