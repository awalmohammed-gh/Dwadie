import { saveNewStore, type NewStore } from "@/lib/new-store";
import { formatWhatsAppNumber, type OnboardingValues, type UploadedImage } from "@/lib/onboarding";
import { chosenKinds } from "@/lib/product-kinds";
import { logoLongestSide, preparePicture } from "@/lib/website-picture";

// Pretend store creation for Phase 6. Nothing is sent anywhere: it waits
// about a second and a half, like a real server would, then keeps the store
// in this browser (17.37), so the vendor can see its empty website and their
// to-do list. When the real backend exists, this function is replaced and
// the onboarding stays the same.

/** What creating a store answers. */
export type CreateStoreResult = { ok: true } | { ok: false; error: string };

const pretendDelay = 1500;

/** A chosen picture, ready to keep. */
async function pictureToKeep(
  image: UploadedImage | null,
  longestSide?: number,
): Promise<string | undefined> {
  if (image === null) {
    return undefined;
  }
  const file = await (await fetch(image.previewUrl)).blob();
  return preparePicture(file, longestSide);
}

/** What the store will sell, in the vendor's order: its categories, or its
    kinds when it starts with none. "Other" says nothing to a shopper. */
export function willSell(values: OnboardingValues): string[] {
  if (values.storeCategories.length > 0) {
    return values.storeCategories.map(({ name }) => name);
  }
  return chosenKinds(values)
    .map(({ name }) => name)
    .filter((name) => name !== "Other");
}

/** The new store, from what the vendor filled in. Nothing is made up: what
    was left empty stays empty. */
async function newStoreFrom(values: OnboardingValues): Promise<NewStore> {
  return {
    store: {
      slug: values.storeSlug,
      name: values.businessName.trim(),
      logoSrc: await pictureToKeep(values.logo, logoLongestSide),
      coverSrc: await pictureToKeep(values.cover),
      category: values.category,
      location: `${values.city.trim()}, Ghana`,
      description: values.description.trim(),
      verified: false,
      whatsAppNumber: formatWhatsAppNumber(values.dialCode, values.whatsappNumber),
      socialLinks: [],
    },
    templateId: values.templateId,
    willSell: willSell(values),
    linkShared: false,
  };
}

/** Create the store (6.19). */
export async function createStore(values: OnboardingValues): Promise<CreateStoreResult> {
  await new Promise((resolve) => setTimeout(resolve, pretendDelay));
  if (values.storeSlug === "") {
    return { ok: false, error: "Choose a store link before creating your store." };
  }
  if (!saveNewStore(await newStoreFrom(values))) {
    return {
      ok: false,
      error: "This browser couldn't keep your store. Try smaller photos, or none for now.",
    };
  }
  return { ok: true };
}
