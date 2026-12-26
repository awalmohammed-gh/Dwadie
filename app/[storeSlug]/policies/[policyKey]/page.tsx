import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StorePolicyView } from "@/components/store-website/StorePolicyView";
import { websiteFor } from "@/lib/store-website";
import { findStorefront, sampleStorefronts } from "@/lib/storefront";
import type { StorefrontStore, StorePolicy } from "@/lib/types";

// One of a store's four policies, for example /amasfashion/policies/returns
// (16.33): delivery, returns, payment and privacy. What it shows is in
// StorePolicyView.
//
// Server Component: it finds the store and the policy.

/** The policy with this key on the store's website, or undefined. */
function findPolicy(store: StorefrontStore, policyKey: string): StorePolicy | undefined {
  return websiteFor(store).policies.find((policy) => policy.key === policyKey);
}

// Builds every policy page of every sample store ahead of time.
export function generateStaticParams() {
  return sampleStorefronts.flatMap((store) =>
    websiteFor(store).policies.map((policy) => ({
      storeSlug: store.slug,
      policyKey: policy.key,
    })),
  );
}

// The browser tab reads "Returns and exchanges | Ama's Fashion".
export async function generateMetadata({
  params,
}: PageProps<"/[storeSlug]/policies/[policyKey]">): Promise<Metadata> {
  const { storeSlug, policyKey } = await params;
  const store = findStorefront(storeSlug);
  if (store === undefined) {
    return { title: "Policy not found" };
  }

  const policy = findPolicy(store, policyKey);
  if (policy === undefined) {
    return { title: "Policy not found" };
  }

  return { title: policy.title, description: policy.summary };
}

export default async function StorePolicyPage({
  params,
}: PageProps<"/[storeSlug]/policies/[policyKey]">) {
  const { storeSlug, policyKey } = await params;

  const store = findStorefront(storeSlug);
  if (store === undefined) {
    notFound();
  }

  const policy = findPolicy(store, policyKey);
  if (policy === undefined) {
    notFound();
  }

  return (
    <StorePolicyView store={store} builtWebsite={websiteFor(store)} policyKey={policy.key} />
  );
}
