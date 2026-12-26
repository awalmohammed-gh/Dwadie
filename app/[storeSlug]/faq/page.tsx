import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StoreFaqView } from "@/components/store-website/StoreFaqView";
import { websiteFor } from "@/lib/store-website";
import { findStorefront } from "@/lib/storefront";

// A store's questions and answers, for example /amasfashion/faq (16.32).
// What it shows is in StoreFaqView.
//
// Server Component: it finds the store.

export async function generateMetadata({
  params,
}: PageProps<"/[storeSlug]/faq">): Promise<Metadata> {
  const { storeSlug } = await params;
  const store = findStorefront(storeSlug);
  if (store === undefined) {
    return { title: "Store not found" };
  }

  return {
    title: "Questions and answers",
    description: `Answers to the questions shoppers ask ${store.name}.`,
  };
}

export default async function StoreFaqPage({ params }: PageProps<"/[storeSlug]/faq">) {
  const { storeSlug } = await params;
  const store = findStorefront(storeSlug);

  if (store === undefined) {
    notFound();
  }

  return <StoreFaqView store={store} builtWebsite={websiteFor(store)} />;
}
