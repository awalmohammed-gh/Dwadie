import type { Metadata } from "next";
import { InformationPage } from "@/components/layout/InformationPage";
import { aboutPage } from "@/lib/site-pages";

export const metadata: Metadata = {
  title: { absolute: aboutPage.title },
  description: aboutPage.summary,
};

export default function AboutPage() {
  return <InformationPage page={aboutPage} />;
}
