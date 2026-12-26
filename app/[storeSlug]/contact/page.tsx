import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StoreContactView } from "@/components/store-website/StoreContactView";
import { websiteFor } from "@/lib/store-website";
import { findStorefront } from "@/lib/storefront";

// A store's Contact page, for example /amasfashion/contact (16.31). What it
// shows is in StoreContactView.
//
// Server Component: it finds the store.

export async function generateMetadata({
  params,
}: PageProps<"/[storeSlug]/contact">): Promise<Metadata> {
  const { storeSlug } = await params;
  const store = findStorefront(storeSlug);
  if (store === undefined) {
    return { title: "Store not found" };
  }

  return {
    title: "Contact",
    description: `How to reach ${store.name} in ${store.location}. ${websiteFor(store).contact.responseTime}`,
  };
}

export default async function StoreContactPage({ params }: PageProps<"/[storeSlug]/contact">) {
  const { storeSlug } = await params;
  const store = findStorefront(storeSlug);

  if (store === undefined) {
    notFound();
  }

  return <StoreContactView store={store} builtWebsite={websiteFor(store)} />;
}
