import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StoreAboutView } from "@/components/store-website/StoreAboutView";
import { websiteFor } from "@/lib/store-website";
import { findStorefront } from "@/lib/storefront";

// A store's About page, for example /amasfashion/about (16.30). What it
// shows is in StoreAboutView.
//
// Server Component: it finds the store.

export const metadata: Metadata = {
  title: "About us",
};

export default async function StoreAboutPage({ params }: PageProps<"/[storeSlug]/about">) {
  const { storeSlug } = await params;
  const store = findStorefront(storeSlug);

  if (store === undefined) {
    notFound();
  }

  return <StoreAboutView store={store} builtWebsite={websiteFor(store)} />;
}
