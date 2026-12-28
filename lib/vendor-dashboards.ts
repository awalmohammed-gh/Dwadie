import { adminToday, sampleAdminBusinesses, subscriptionStatus } from "@/lib/admin";
import { dashboardPathOf, formatCount, type Activity, type DashboardBusiness } from "@/lib/dashboard";
import { ghanaDialCode, storeLink } from "@/lib/onboarding";
import type { CategoryKinds } from "@/lib/product-details";
import { productKinds } from "@/lib/product-kinds";
import { stockLevel } from "@/lib/product-list";
import { sampleShopFigures, type SampleTraffic } from "@/lib/sample-shop-figures";
import { sampleStoreSlug } from "@/lib/sample-store";
import type {
  AccountSettingsValues,
  BusinessSettingsValues,
  SocialSettingsValues,
} from "@/lib/settings";
import type { ShopFigures } from "@/lib/shop-figures";
import { townOf } from "@/lib/store-website";
import {
  allCategories,
  allProducts,
  findStorefront,
  publishedProducts,
  sampleStorefronts,
  storefrontHref,
} from "@/lib/storefront";
import {
  addBillingPeriod,
  billingDescription,
  findPlan,
  isFreePlan,
  planPrice,
  sampleBillingHistory,
  type BillingRecord,
  type CurrentSubscription,
} from "@/lib/subscription";
import type {
  SampleShop,
  StorefrontStore,
  StorePictures,
  VendorCategory,
  VendorProduct,
} from "@/lib/types";

// One shop's dashboard (18.5): everything its pages show, and nothing of any
// other shop's. /dashboard/kojosgadgets shows Kojo's Gadgets.
//
// Read on the server only, by app/dashboard/[storeSlug]/layout.tsx: it holds
// every sample shop, and each page sends the browser just its own.
//
// SAMPLE DATA: the products, categories and websites are the ones the shops
// and the marketplace show. The owners and plans are the admin area's. The
// visits, clicks and activity are invented.
//
// NOT SECURITY: anyone can open any sample dashboard. The backend will check
// who is signed in and send only their shop.

export type VendorDashboard = {
  business: DashboardBusiness;
  /** For the greeting, e.g. "Kojo". */
  ownerFirstName: string;
  /** The store link as shown, e.g. "dwadie.co/kojosgadgets". */
  storeLink: string;
  /** The logo and cover the website was built with (17.18). */
  pictures: StorePictures;
  /** Every product, drafts and archived ones too. */
  products: VendorProduct[];
  categories: VendorCategory[];
  /** What the product form asks about each category. */
  categoryKinds: CategoryKinds;
  figures: ShopFigures;
  subscription: CurrentSubscription;
  /** Newest first. */
  payments: BillingRecord[];
  settings: {
    business: BusinessSettingsValues;
    social: SocialSettingsValues;
    account: AccountSettingsValues;
  };
};

/** The dashboard of the shop with this link, or undefined when there is none. */
export function findVendorDashboard(storeSlug: string): VendorDashboard | undefined {
  const store = findStorefront(storeSlug);
  return store === undefined ? undefined : dashboardOf(store);
}

/** The shops the shop menu lists. FOR CHECKING ONLY: a real vendor sees only
    their own shop, so this goes when the backend is connected. */
const sampleShops: SampleShop[] = sampleStorefronts.map(({ slug, name, category, logoSrc }) => ({
  slug,
  name,
  category,
  logoSrc,
}));

function dashboardOf(store: StorefrontStore): VendorDashboard {
  const products = allProducts(store);
  const categories = allCategories(store);
  const onSale = publishedProducts(store);
  const owner = ownerOf(store);
  const mainKind = mainKindOf(store, categories);

  const figures = sampleShopFigures(
    trafficByShop[store.slug] ?? usualTraffic,
    onSale.map((product) => ({
      id: product.id,
      name: product.name,
      imageSrc: product.images[0]?.url,
      isInStock: stockLevel(product) !== "out",
    })),
  );

  return {
    business: {
      name: store.name,
      category: store.category,
      storeSlug: store.slug,
      logoSrc: store.logoSrc,
      storeUrl: storefrontHref(store),
      ownerName: owner.name,
      unreadNotifications: 3,
      activity: sampleActivity(onSale, categories, figures),
      dashboardPath: dashboardPathOf(store.slug),
      sampleShops,
    },
    ownerFirstName: owner.name.split(" ")[0] ?? owner.name,
    storeLink: storeLink(store.slug),
    pictures: { logo: store.logoSrc, cover: store.coverSrc },
    products,
    categories,
    categoryKinds: { mainKind, categories },
    figures,
    subscription: owner.subscription,
    payments: samplePayments(store, owner.subscription),
    settings: {
      business: businessSettings(store, mainKind, categories),
      // No social accounts: only real, official accounts belong there (3.30).
      social: { whatsapp: "", instagram: "", facebook: "", tiktok: "" },
      account: { fullName: owner.name, email: owner.email, phone: "024 123 4567" },
    },
  };
}

// ── Owners and plans ─────────────────────────────────────────

type SampleOwner = {
  name: string;
  /** example.com addresses never reach a real inbox. */
  email: string;
  subscription: CurrentSubscription;
};

// The sample shops the admin area doesn't list. Invented people.
const otherOwners: Record<string, SampleOwner> = {
  hoodhub: {
    name: "Fiifi Quansah",
    email: "fiifi.quansah@example.com",
    subscription: {
      planId: "growth",
      period: "monthly",
      status: "Active",
      startedOn: "2026-10-05",
      renewsOn: "2027-01-05",
    },
  },
  scentatelier: {
    name: "Akosua Boadu",
    email: "akosua.boadu@example.com",
    subscription: {
      planId: "growth",
      period: "monthly",
      status: "Active",
      startedOn: "2026-11-20",
      renewsOn: "2026-12-20",
    },
  },
};

/** The shop's owner and plan, the same as in the admin area. */
function ownerOf(store: StorefrontStore): SampleOwner {
  const listed = sampleAdminBusinesses.find(({ name }) => name === store.name);
  if (listed === undefined) {
    const owner = otherOwners[store.slug];
    if (owner === undefined) {
      throw new Error(`No sample owner for ${store.slug}`);
    }
    return owner;
  }

  const { planId, period, startedOn, expiresOn } = listed.subscription;
  return {
    name: listed.ownerName,
    // The address that signs in on the sample sign-in page (lib/mock-auth.ts).
    email: store.slug === sampleStoreSlug ? "ama@example.com" : listed.ownerEmail,
    subscription: {
      planId,
      period,
      status: subscriptionStatus(expiresOn) === "expired" ? "Expired" : "Active",
      startedOn,
      renewsOn: expiresOn,
    },
  };
}

/** One payment for each month or year since the plan started. */
function samplePayments(
  store: StorefrontStore,
  { planId, period, startedOn, renewsOn }: CurrentSubscription,
): BillingRecord[] {
  if (store.slug === sampleStoreSlug) {
    return sampleBillingHistory;
  }

  const plan = findPlan(planId);
  if (isFreePlan(plan) || renewsOn === null) {
    return [];
  }

  const payments: BillingRecord[] = [];
  let date = startedOn;
  while (date < renewsOn && date <= adminToday) {
    // Invented, and different for each payment and shop.
    const number = 1000 + ((store.name.length * 613 + payments.length * 1777) % 9000);
    payments.unshift({
      reference: `DWD-${date.slice(2).replaceAll("-", "")}-${number}`,
      date,
      amount: planPrice(plan, period),
      description: billingDescription(plan, period),
      status: "Paid",
    });
    date = addBillingPeriod(date, period);
  }
  return payments;
}

// ── Visits and clicks ────────────────────────────────────────

const usualTraffic: SampleTraffic = {
  visits: 1,
  clicks: 1,
  daysAfterSaturday: 0,
  mainSource: "whatsapp",
};

const trafficByShop: Record<string, SampleTraffic> = {
  [sampleStoreSlug]: usualTraffic,
  amaskitchen: { visits: 0.45, clicks: 0.6, daysAfterSaturday: 6, mainSource: "marketplace" },
  kojosgadgets: { visits: 1.35, clicks: 0.9, daysAfterSaturday: 2, mainSource: "search" },
  bolgaweavers: { visits: 0.7, clicks: 0.55, daysAfterSaturday: 1, mainSource: "instagram" },
  abenasnaturals: { visits: 1.2, clicks: 1.3, daysAfterSaturday: 6, mainSource: "instagram" },
  goldcoastchocolate: { visits: 0.4, clicks: 0.4, daysAfterSaturday: 5, mainSource: "marketplace" },
  naaksbeads: { visits: 0.3, clicks: 0.35, daysAfterSaturday: 0, mainSource: "facebook" },
  kofissnacks: { visits: 0.8, clicks: 1.1, daysAfterSaturday: 6, mainSource: "whatsapp" },
  hoodhub: { visits: 0.9, clicks: 0.8, daysAfterSaturday: 0, mainSource: "instagram" },
  scentatelier: { visits: 1.1, clicks: 0.85, daysAfterSaturday: 1, mainSource: "instagram" },
};

/** What happened in the shop lately, from its own products and categories. */
function sampleActivity(
  onSale: VendorProduct[],
  categories: VendorCategory[],
  { days }: ShopFigures,
): Activity[] {
  const lastPosition = onSale.length - 1;
  const changedProduct = onSale[Math.min(2, lastPosition)];
  const newProduct = onSale[Math.min(3, lastPosition)];
  const newCategory = categories.at(-1);
  const visits = days.reduce((sum, { storeViews }) => sum + storeViews, 0);

  const activity: Activity[] = [];
  if (changedProduct !== undefined) {
    activity.push({
      id: "activity-price",
      kind: "edit",
      description: `Updated the price of ${changedProduct.name}`,
      time: "2026-12-11T09:15:00Z",
      timeLabel: "3 days ago",
    });
  }
  if (newProduct !== undefined) {
    activity.push({
      id: "activity-product",
      kind: "add",
      description: `Added a new product: ${newProduct.name}`,
      time: "2026-12-10T08:05:00Z",
      timeLabel: "4 days ago",
    });
  }
  if (newCategory !== undefined) {
    activity.push({
      id: "activity-category",
      kind: "category",
      description: `Created the category "${newCategory.name}"`,
      time: "2026-12-09T14:30:00Z",
      timeLabel: "5 days ago",
    });
  }
  activity.push({
    id: "activity-visits",
    kind: "views",
    description: `Your store passed ${formatCount(roundNumberBelow(visits))} visits this month`,
    time: "2026-12-08T18:00:00Z",
    timeLabel: "6 days ago",
  });
  return activity;
}

/** The last round number passed: 2,340 → 2,000 and 702 → 700. */
function roundNumberBelow(value: number): number {
  const size = 10 ** Math.floor(Math.log10(value));
  return Math.floor(value / size) * size;
}

// ── Settings ─────────────────────────────────────────────────

/** The kind of product the shop mostly sells (lib/product-kinds.ts). A
    perfume shop's own category isn't a kind, but its categories say Beauty. */
function mainKindOf(store: StorefrontStore, categories: VendorCategory[]): string {
  const isKind = productKinds.some(({ name }) => name === store.category);
  if (isKind) {
    return store.category;
  }
  return categories[0]?.marketplaceCategory ?? "Other";
}

// Each town's region, and a town for the shop that only names its region.
const placeByTown: Record<string, { region: string; city: string }> = {
  Accra: { region: "Greater Accra", city: "Accra" },
  Kumasi: { region: "Ashanti", city: "Kumasi" },
  Bolgatanga: { region: "Upper East", city: "Bolgatanga" },
  "Eastern Region": { region: "Eastern", city: "Koforidua" },
};

function businessSettings(
  store: StorefrontStore,
  mainKind: string,
  categories: VendorCategory[],
): BusinessSettingsValues {
  const otherKinds = categories.flatMap(({ marketplaceCategory }) => marketplaceCategory ?? []);
  const place = placeByTown[townOf(store.location)] ?? { region: "", city: "" };

  return {
    businessName: store.name,
    category: mainKind,
    sells: [...new Set([mainKind, ...otherKinds])],
    description: store.description,
    dialCode: ghanaDialCode,
    // An invented example, so the owner's test number is never printed.
    whatsappNumber: "24 123 4567",
    callNumber: "",
    ...place,
  };
}
