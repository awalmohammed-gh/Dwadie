import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StoreAboutView } from "@/components/store-website/StoreAboutView";
import { shortText } from "@/lib/link-preview";
import { websiteFor } from "@/lib/store-website";
import { findStorefront } from "@/lib/storefront";

// A store's About page, for example /amasfashion/about (16.30). What it
// shows is in StoreAboutView.
//
// Server Component: it finds the store.

export async function generateMetadata({
  params,
}: PageProps<"/[storeSlug]/about">): Promise<Metadata> {
  const { storeSlug } = await params;
  const store = findStorefront(storeSlug);
  if (store === undefined) {
    return { title: "Store not found" };
  }

  return {
    title: "About us",
    description: shortText(websiteFor(store).story.paragraphs[0] ?? store.description),
  };
}

export default async function StoreAboutPage({ params }: PageProps<"/[storeSlug]/about">) {
  const { storeSlug } = await params;
  const store = findStorefront(storeSlug);

  if (store === undefined) {
    notFound();
  }

  return <StoreAboutView store={store} builtWebsite={websiteFor(store)} />;
}
