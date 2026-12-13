import type { OnboardingValues } from "@/lib/onboarding";

// Pretend store creation for Phase 6. Nothing is sent anywhere: it waits
// about a second and a half, like a real server would, then answers that it
// worked. When the real backend exists, this function is replaced and the
// onboarding stays the same.

/** What creating a store answers. */
export type CreateStoreResult = { ok: true } | { ok: false; error: string };

const pretendDelay = 1500;

/** Create the store (6.19). The values are accepted but not kept. */
export async function createStore(values: OnboardingValues): Promise<CreateStoreResult> {
  await new Promise((resolve) => setTimeout(resolve, pretendDelay));
  // A real server would save these. Reading one here keeps the shape the
  // real function will have.
  if (values.storeSlug === "") {
    return { ok: false, error: "Choose a store link before creating your store." };
  }
  return { ok: true };
}
