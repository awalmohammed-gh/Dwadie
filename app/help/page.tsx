import type { Metadata } from "next";
import { InformationPage } from "@/components/layout/InformationPage";
import { helpPage } from "@/lib/site-pages";

export const metadata: Metadata = {
  title: helpPage.title,
  description: helpPage.summary,
};

export default function HelpPage() {
  return <InformationPage page={helpPage} />;
}
