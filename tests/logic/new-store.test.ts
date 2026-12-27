import { expect, test } from "@playwright/test";
import { createStore } from "@/lib/mock-onboarding";
import {
  newStoreStorageKey,
  newStoreTasks,
  readSavedNewStore,
  saveNewStore,
  storeTasks,
  type NewStore,
} from "@/lib/new-store";
import { initialOnboardingValues, type OnboardingValues } from "@/lib/onboarding";
import { isOpen, openStorefronts, plannedCategories, sampleStorefronts } from "@/lib/storefront";
import { fakeStorage } from "./fake-storage";

// A store before its first product (17.37).

const values: OnboardingValues = {
  ...initialOnboardingValues,
  businessName: " Efua's Corner ",
  storeSlug: "efuascorner",
  category: "Beauty",
  sells: ["Fashion", "Beauty"],
  storeCategories: [
    { name: "Skincare", kind: "Beauty" },
    { name: "Gift Sets", kind: "Beauty" },
  ],
  templateId: "beauty",
  whatsappNumber: "024 123 4567",
  city: "Kumasi",
};

async function createdStore(changes: Partial<OnboardingValues> = {}): Promise<NewStore> {
  fakeStorage();
  expect(await createStore({ ...values, ...changes })).toEqual({ ok: true });
  const newStore = readSavedNewStore();
  if (newStore === null) {
    throw new Error("The new store wasn't kept.");
  }
  return newStore;
}

test("setup keeps what the vendor gave, and nothing else", async () => {
  const { store, templateId, willSell } = await createdStore();
  expect(store).toMatchObject({
    slug: "efuascorner",
    name: "Efua's Corner",
    location: "Kumasi, Ghana",
    description: "",
    whatsAppNumber: "+233 24 123 4567",
  });
  expect(store.logoSrc).toBeUndefined();
  expect(store.coverSrc).toBeUndefined();
  expect(templateId).toBe("beauty");
  expect(willSell).toEqual(["Skincare", "Gift Sets"]);
});

test("without categories, the kinds are shown, the main one first", async () => {
  expect((await createdStore({ storeCategories: [] })).willSell).toEqual(["Beauty", "Fashion"]);
  const other = { category: "Other", sells: ["Other"], storeCategories: [] };
  expect((await createdStore(other)).willSell).toEqual([]);
});

test("full storage is reported, not hidden", async () => {
  fakeStorage({}, true);
  expect((await createStore(values)).ok).toBe(false);
});

test("a broken saved store counts as none", async () => {
  const newStore = await createdStore();
  const outsidePicture = { ...newStore.store, logoSrc: "https://example.com/a.jpg" };
  const unusable = [
    "{oops",
    "null",
    JSON.stringify({ version: 99, newStore }),
    JSON.stringify({ version: 1 }),
    JSON.stringify({ version: 1, newStore: { ...newStore, store: outsidePicture } }),
    JSON.stringify({ version: 1, newStore: { ...newStore, templateId: "unknown" } }),
  ];
  for (const text of unusable) {
    fakeStorage({ [newStoreStorageKey]: text });
    expect(readSavedNewStore(), text).toBeNull();
  }
});

test("the to-do list ticks what is done", async () => {
  const newStore = await createdStore();
  const doneIn = (tasks: ReturnType<typeof storeTasks>) =>
    tasks.filter(({ done }) => done).map(({ id }) => id);
  expect(doneIn(newStoreTasks(newStore))).toEqual([]);

  const withLogo = { ...newStore, store: { ...newStore.store, logoSrc: "/logo.jpg" } };
  saveNewStore({ ...withLogo, linkShared: true });
  expect(doneIn(newStoreTasks(readSavedNewStore() ?? newStore))).toEqual(["logo", "share"]);

  const finished = storeTasks({
    productCount: 1,
    logoSrc: "/logo.jpg",
    coverSrc: "/cover.jpg",
    hasStory: true,
    hasDeliveryDetails: true,
    linkShared: true,
  });
  expect(finished.every(({ done }) => done)).toBe(true);
});

test("a store opens with its first product", () => {
  expect(openStorefronts()).toEqual(sampleStorefronts);
  const [firstStore] = sampleStorefronts;
  const empty = { ...firstStore!, slug: "efuascorner", category: "Beauty" };
  expect(isOpen(empty)).toBe(false);
  expect(plannedCategories(empty)).toEqual(["Beauty"]);
});
