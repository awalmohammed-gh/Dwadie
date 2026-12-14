import { checkEmail } from "@/lib/auth-validation";
import { formatCount } from "@/lib/dashboard";
import {
  subscriptionPlans,
  type BillingPeriod,
  type PlanId,
} from "@/lib/subscription";
import type { HomeCategoryId } from "@/lib/types";

// Everything the super-admin area (Phase 15) knows apart from how it looks:
// its pages, the administrator, the businesses, users and subscriptions, the
// plans, the platform settings, and the helpers that filter, count and
// check them. Plain values and functions, no React.
//
// MOCK DATA (ADM5): every business, person, date and amount here is
// invented. The first eight businesses are the marketplace's sample shops.
// Email addresses use example.com, which can never reach anyone.
//
// NOT SECURITY (ADM4): nothing in this file decides who may open the admin
// pages. Real access control must be checked on the server for every admin
// page and every admin action, once accounts exist. Until then anyone who
// types /admin sees these sample pages, and no action changes real data.

// ── Pages ────────────────────────────────────────────────────

export type AdminPageKey =
  | "overview"
  | "businesses"
  | "users"
  | "plans"
  | "subscriptions"
  | "settings";

export type AdminPage = {
  key: AdminPageKey;
  label: string;
  href: string;
};

/** The sidebar's links, top to bottom (ADM1). */
export const adminPages: AdminPage[] = [
  { key: "overview", label: "Overview", href: "/admin" },
  { key: "businesses", label: "Businesses", href: "/admin/businesses" },
  { key: "users", label: "Users", href: "/admin/users" },
  { key: "plans", label: "Plans", href: "/admin/plans" },
  { key: "subscriptions", label: "Subscriptions", href: "/admin/subscriptions" },
  { key: "settings", label: "Settings", href: "/admin/settings" },
];

/** A page's name, for the header's "Admin / Businesses" trail. */
export function adminPageLabel(key: AdminPageKey): string {
  const page = adminPages.find((adminPage) => adminPage.key === key);
  if (page === undefined) {
    throw new Error(`No admin page called ${key}`);
  }
  return page.label;
}

// ── The administrator ────────────────────────────────────────

/** The signed-in administrator shown in the header (ADM11). Invented. */
export const sampleAdministrator = {
  name: "Kwame Boateng",
  role: "Platform administrator",
  email: "kwame.boateng@example.com",
};

/** Where the profile menu's rows go (ADM12). "Log out" goes to the
    sign-in page until real accounts exist, as in the vendor dashboard. */
export const adminAccountLinks = {
  settings: "/admin/settings",
  marketplace: "/marketplace",
  logOut: "/sign-in",
};

// ── Dates ────────────────────────────────────────────────────

/** The day the sample data is measured from, as YYYY-MM-DD. Fixed, so the
    pages built ahead of time and the browser always show the same
    statuses. Replace with the real date when real data arrives. */
export const adminToday = "2026-12-14";

/** A subscription ending within this many days is "Expiring soon". */
export const expiringSoonDays = 14;

/** Whole days from one YYYY-MM-DD date to another: 3 from the 14th to
    the 17th, -3 the other way. Worked out in UTC, so time zones and
    summer time never change the answer. */
export function daysBetween(fromIsoDate: string, toIsoDate: string): number {
  const millisecondsPerDay = 24 * 60 * 60 * 1000;
  const from = Date.parse(`${fromIsoDate}T00:00:00Z`);
  const to = Date.parse(`${toIsoDate}T00:00:00Z`);
  return Math.round((to - from) / millisecondsPerDay);
}

/** "14 Dec 2026" from "2026-12-14": short enough for a table cell. */
export function formatShortDate(isoDate: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${isoDate}T00:00:00Z`));
}

// ── Statuses (ADM9) ──────────────────────────────────────────

/** The approved Badge's colours that the statuses use. */
export type AdminBadgeVariant = "success" | "warning" | "error" | "neutral";

export type StatusDetails = {
  label: string;
  badge: AdminBadgeVariant;
};

export type AdminBusinessStatus = "active" | "pending" | "suspended";

export const businessStatusDetails: Record<AdminBusinessStatus, StatusDetails> = {
  active: { label: "Active", badge: "success" },
  pending: { label: "Pending review", badge: "warning" },
  suspended: { label: "Suspended", badge: "error" },
};

export type AdminSubscriptionStatus = "active" | "expiring" | "expired";

// Expired is grey, not red: red is kept for suspensions and other things
// an administrator did on purpose.
export const subscriptionStatusDetails: Record<AdminSubscriptionStatus, StatusDetails> = {
  active: { label: "Active", badge: "success" },
  expiring: { label: "Expiring soon", badge: "warning" },
  expired: { label: "Expired", badge: "neutral" },
};

export type AdminUserStatus = "active" | "unverified" | "suspended";

export const userStatusDetails: Record<AdminUserStatus, StatusDetails> = {
  active: { label: "Active", badge: "success" },
  unverified: { label: "Email not verified", badge: "warning" },
  suspended: { label: "Suspended", badge: "error" },
};

// ── Businesses ───────────────────────────────────────────────

export type AdminBusinessCategory = Exclude<HomeCategoryId, "All">;

/** The categories, in the marketplace's order, for the category filter. */
export const adminBusinessCategories: AdminBusinessCategory[] = [
  "Fashion",
  "Beauty",
  "Food & Drinks",
  "Groceries",
  "Electronics",
  "Home & Living",
  "Arts & Crafts",
];

export type AdminBusinessSubscription = {
  planId: PlanId;
  period: BillingPeriod;
  /** When this plan started, as YYYY-MM-DD. */
  startedOn: string;
  /** When the paid time runs out, as YYYY-MM-DD. Null for the free plan,
      which never runs out. */
  expiresOn: string | null;
};

export type AdminBusiness = {
  /** Also the store's own part of its web address. */
  id: string;
  name: string;
  /** One short line about what it sells. */
  description: string;
  category: AdminBusinessCategory;
  location: string;
  ownerName: string;
  ownerEmail: string;
  status: AdminBusinessStatus;
  /** Why it was suspended, for suspended businesses only. */
  suspensionReason?: string;
  /** When the business was created, as YYYY-MM-DD. */
  joinedOn: string;
  /** How many products are in the store now. */
  productCount: number;
  subscription: AdminBusinessSubscription;
};

/** A plan with no end date: the free Starter plan. */
function freePlan(startedOn: string): AdminBusinessSubscription {
  return { planId: "starter", period: "monthly", startedOn, expiresOn: null };
}

/** 24 invented businesses, oldest first (ADM5). */
export const sampleAdminBusinesses: AdminBusiness[] = [
  {
    // The vendor dashboard's own sample business: same owner, plan and dates.
    id: "amasfashion",
    name: "Ama's Fashion",
    description: "African prints and ready-to-wear",
    category: "Fashion",
    location: "Accra",
    ownerName: "Ama Mensah",
    ownerEmail: "ama.mensah@example.com",
    status: "active",
    joinedOn: "2025-08-12",
    productCount: 48,
    subscription: {
      planId: "growth",
      period: "monthly",
      startedOn: "2026-09-12",
      expiresOn: "2027-01-12",
    },
  },
  {
    id: "amas-kitchen",
    name: "Ama's Kitchen",
    description: "Ghanaian food",
    category: "Food & Drinks",
    location: "Kumasi",
    ownerName: "Ama Owusu",
    ownerEmail: "ama.owusu@example.com",
    status: "active",
    joinedOn: "2025-09-03",
    productCount: 8,
    subscription: freePlan("2025-09-03"),
  },
  {
    id: "kojos-gadgets",
    name: "Kojo's Gadgets",
    description: "Electronics accessories",
    category: "Electronics",
    location: "Accra",
    ownerName: "Kojo Asante",
    ownerEmail: "kojo.asante@example.com",
    status: "active",
    joinedOn: "2025-07-21",
    productCount: 86,
    subscription: {
      planId: "growth",
      period: "yearly",
      startedOn: "2026-02-10",
      expiresOn: "2027-02-10",
    },
  },
  {
    id: "bolga-weavers",
    name: "Bolga Weavers",
    description: "Artisan baskets",
    category: "Arts & Crafts",
    location: "Bolgatanga",
    ownerName: "Aduko Ayamga",
    ownerEmail: "aduko.ayamga@example.com",
    status: "active",
    joinedOn: "2025-10-15",
    productCount: 42,
    subscription: {
      planId: "growth",
      period: "monthly",
      startedOn: "2026-06-24",
      expiresOn: "2026-12-24",
    },
  },
  {
    id: "abenas-naturals",
    name: "Abena's Naturals",
    description: "Natural skincare and oils",
    category: "Beauty",
    location: "Accra",
    ownerName: "Abena Darko",
    ownerEmail: "abena.darko@example.com",
    status: "active",
    joinedOn: "2025-11-02",
    productCount: 130,
    subscription: {
      planId: "business",
      period: "monthly",
      startedOn: "2026-03-02",
      expiresOn: "2027-01-02",
    },
  },
  {
    id: "gold-coast-chocolate",
    name: "Gold Coast Chocolate",
    description: "Ghanaian chocolate and cocoa",
    category: "Groceries",
    location: "Eastern Region",
    ownerName: "Kwabena Ofori",
    ownerEmail: "kwabena.ofori@example.com",
    status: "active",
    joinedOn: "2026-01-19",
    productCount: 35,
    subscription: {
      planId: "business",
      period: "yearly",
      startedOn: "2026-01-19",
      expiresOn: "2027-01-19",
    },
  },
  {
    id: "naa-ks-beads",
    name: "Naa K's Beads",
    description: "Handmade bead jewellery",
    category: "Arts & Crafts",
    location: "Kumasi",
    ownerName: "Naa Korkoi Lamptey",
    ownerEmail: "naa.lamptey@example.com",
    status: "active",
    joinedOn: "2026-02-08",
    productCount: 9,
    subscription: freePlan("2026-02-08"),
  },
  {
    id: "kofis-snacks",
    name: "Kofi's Snacks",
    description: "Ghanaian snacks and treats",
    category: "Groceries",
    location: "Accra",
    ownerName: "Kofi Mensah",
    ownerEmail: "kofi.mensah@example.com",
    status: "active",
    joinedOn: "2026-03-14",
    productCount: 61,
    subscription: {
      planId: "growth",
      period: "monthly",
      startedOn: "2026-04-14",
      expiresOn: "2026-11-14",
    },
  },
  {
    id: "esis-hair-studio",
    name: "Esi's Hair Studio",
    description: "Wigs and hair care",
    category: "Beauty",
    location: "Accra",
    ownerName: "Esi Quaye",
    ownerEmail: "esi.quaye@example.com",
    status: "active",
    joinedOn: "2026-04-02",
    productCount: 27,
    subscription: {
      planId: "growth",
      period: "monthly",
      startedOn: "2026-04-02",
      expiresOn: "2027-01-02",
    },
  },
  {
    id: "yaws-phone-repairs",
    name: "Yaw's Phone Repairs",
    description: "Phone parts and repairs",
    category: "Electronics",
    location: "Kumasi",
    ownerName: "Yaw Boakye",
    ownerEmail: "yaw.boakye@example.com",
    status: "suspended",
    suspensionReason:
      "Customers reported phones sold as new that had been used before.",
    joinedOn: "2026-04-21",
    productCount: 12,
    subscription: {
      planId: "growth",
      period: "monthly",
      startedOn: "2026-04-21",
      expiresOn: "2026-12-21",
    },
  },
  {
    id: "adwoa-home-decor",
    name: "Adwoa Home Decor",
    description: "Cushions, throws and wall art",
    category: "Home & Living",
    location: "Accra",
    ownerName: "Adwoa Sarpong",
    ownerEmail: "adwoa.sarpong@example.com",
    status: "active",
    joinedOn: "2026-05-06",
    productCount: 74,
    subscription: {
      planId: "growth",
      period: "yearly",
      startedOn: "2026-05-06",
      expiresOn: "2027-05-06",
    },
  },
  {
    id: "tamale-shea-butter",
    name: "Tamale Shea Butter",
    description: "Raw shea butter",
    category: "Beauty",
    location: "Tamale",
    ownerName: "Fatima Iddrisu",
    ownerEmail: "fatima.iddrisu@example.com",
    status: "active",
    joinedOn: "2026-05-29",
    productCount: 8,
    subscription: freePlan("2026-05-29"),
  },
  {
    id: "kente-corner",
    name: "Kente Corner",
    description: "Handwoven kente cloth",
    category: "Fashion",
    location: "Kumasi",
    ownerName: "Kwaku Agyeman",
    ownerEmail: "kwaku.agyeman@example.com",
    status: "active",
    joinedOn: "2026-06-17",
    productCount: 145,
    subscription: {
      planId: "business",
      period: "monthly",
      startedOn: "2026-06-17",
      expiresOn: "2026-12-17",
    },
  },
  {
    id: "fresh-farm-eggs",
    name: "Fresh Farm Eggs",
    description: "Farm eggs by the crate",
    category: "Groceries",
    location: "Eastern Region",
    ownerName: "Joseph Tetteh",
    ownerEmail: "joseph.tetteh@example.com",
    status: "active",
    joinedOn: "2026-07-04",
    productCount: 4,
    subscription: freePlan("2026-07-04"),
  },
  {
    id: "akuas-bakery",
    name: "Akua's Bakery",
    description: "Bread, cakes and pastries",
    category: "Food & Drinks",
    location: "Accra",
    ownerName: "Akua Frimpong",
    ownerEmail: "akua.frimpong@example.com",
    status: "active",
    joinedOn: "2026-07-22",
    productCount: 33,
    subscription: {
      planId: "growth",
      period: "monthly",
      startedOn: "2026-07-22",
      expiresOn: "2026-10-22",
    },
  },
  {
    id: "takoradi-fish-market",
    name: "Takoradi Fish Market",
    description: "Smoked and dried fish",
    category: "Groceries",
    location: "Takoradi",
    ownerName: "Ekow Arthur",
    ownerEmail: "ekow.arthur@example.com",
    status: "suspended",
    suspensionReason:
      "Several customers paid for orders that were never delivered.",
    joinedOn: "2026-08-09",
    productCount: 9,
    subscription: freePlan("2026-08-09"),
  },
  {
    id: "mawuli-prints",
    name: "Mawuli Prints",
    description: "Screen-printed shirts and bags",
    category: "Arts & Crafts",
    location: "Ho",
    ownerName: "Mawuli Agbeko",
    ownerEmail: "mawuli.agbeko@example.com",
    status: "active",
    joinedOn: "2026-08-30",
    productCount: 52,
    subscription: {
      planId: "growth",
      period: "monthly",
      startedOn: "2026-08-30",
      expiresOn: "2026-12-30",
    },
  },
  {
    id: "nanas-sneakers",
    name: "Nana's Sneakers",
    description: "Sneakers and sportswear",
    category: "Fashion",
    location: "Accra",
    ownerName: "Nana Yeboah",
    ownerEmail: "nana.yeboah@example.com",
    status: "active",
    joinedOn: "2026-09-12",
    productCount: 96,
    subscription: {
      planId: "growth",
      period: "monthly",
      startedOn: "2026-09-12",
      expiresOn: "2027-01-12",
    },
  },
  {
    id: "cape-coast-coconut-oil",
    name: "Cape Coast Coconut Oil",
    description: "Cold-pressed coconut oil",
    category: "Beauty",
    location: "Cape Coast",
    ownerName: "Araba Mensah",
    ownerEmail: "araba.mensah@example.com",
    status: "active",
    joinedOn: "2026-10-03",
    productCount: 6,
    subscription: freePlan("2026-10-03"),
  },
  {
    id: "efuas-pottery",
    name: "Efua's Pottery",
    description: "Clay pots and bowls",
    category: "Home & Living",
    location: "Kumasi",
    ownerName: "Efua Annan",
    ownerEmail: "efua.annan@example.com",
    status: "active",
    joinedOn: "2026-10-25",
    productCount: 22,
    subscription: {
      planId: "growth",
      period: "monthly",
      startedOn: "2026-10-25",
      expiresOn: "2026-12-25",
    },
  },
  {
    id: "volta-furniture",
    name: "Volta Furniture",
    description: "Handmade wooden furniture",
    category: "Home & Living",
    location: "Ho",
    ownerName: "Selorm Kpodo",
    ownerEmail: "selorm.kpodo@example.com",
    status: "active",
    joinedOn: "2026-11-05",
    productCount: 40,
    subscription: {
      planId: "business",
      period: "monthly",
      startedOn: "2026-11-05",
      expiresOn: "2027-01-05",
    },
  },
  {
    id: "tech-hub-gadgets",
    name: "Tech Hub Gadgets",
    description: "Laptops and accessories",
    category: "Electronics",
    location: "Accra",
    ownerName: "Daniel Owusu-Ansah",
    ownerEmail: "daniel.owusuansah@example.com",
    status: "pending",
    joinedOn: "2026-12-08",
    productCount: 0,
    subscription: freePlan("2026-12-08"),
  },
  {
    id: "sika-jewellery",
    name: "Sika Jewellery",
    description: "Gold-plated jewellery",
    category: "Fashion",
    location: "Accra",
    ownerName: "Gifty Amponsah",
    ownerEmail: "gifty.amponsah@example.com",
    status: "pending",
    joinedOn: "2026-12-10",
    productCount: 0,
    subscription: freePlan("2026-12-10"),
  },
  {
    id: "asante-smoothies",
    name: "Asante Smoothies",
    description: "Fresh fruit smoothies",
    category: "Food & Drinks",
    location: "Kumasi",
    ownerName: "Kwesi Asante",
    ownerEmail: "kwesi.asante@example.com",
    status: "pending",
    joinedOn: "2026-12-12",
    productCount: 3,
    subscription: freePlan("2026-12-12"),
  },
];

/** The business with this id, or undefined if there is none. */
export function findAdminBusiness(id: string): AdminBusiness | undefined {
  return sampleAdminBusinesses.find((business) => business.id === id);
}

/** Newest first: the order the businesses table shows. */
export function businessesNewestFirst(businesses: AdminBusiness[]): AdminBusiness[] {
  return [...businesses].sort((first, second) =>
    second.joinedOn.localeCompare(first.joinedOn),
  );
}

// ── Subscriptions ────────────────────────────────────────────

/** Where a subscription stands on a given day (ADM9). The free plan never
    runs out, so it is always active. */
export function subscriptionStatus(
  expiresOn: string | null,
  today: string = adminToday,
): AdminSubscriptionStatus {
  if (expiresOn === null) {
    return "active";
  }
  const daysLeft = daysBetween(today, expiresOn);
  if (daysLeft < 0) {
    return "expired";
  }
  if (daysLeft <= expiringSoonDays) {
    return "expiring";
  }
  return "active";
}

/** The plan's name, e.g. "Growth". */
export function planName(planId: PlanId): string {
  const plan = subscriptionPlans.find((subscriptionPlan) => subscriptionPlan.id === planId);
  if (plan === undefined) {
    throw new Error(`No plan with the id ${planId}`);
  }
  return plan.name;
}

/** What one month of a subscription is worth in cedis: the monthly price,
    or a twelfth of the yearly price (ADM8). */
export function monthlyValue(planId: PlanId, period: BillingPeriod): number {
  const plan = subscriptionPlans.find((subscriptionPlan) => subscriptionPlan.id === planId);
  if (plan === undefined) {
    throw new Error(`No plan with the id ${planId}`);
  }
  if (period === "yearly") {
    return plan.yearlyPrice / 12;
  }
  return plan.monthlyPrice;
}

/** "Monthly" or "Yearly", for table cells. */
export function periodLabel(period: BillingPeriod): string {
  if (period === "yearly") {
    return "Yearly";
  }
  return "Monthly";
}

// ── Platform figures (15.8, ADM8) ────────────────────────────

export type PlatformMetrics = {
  registeredBusinesses: number;
  /** Paid plans that haven't expired, at businesses that aren't suspended. */
  activeSubscriptions: number;
  /** The monthly value of those subscriptions, in cedis. */
  monthlyRevenue: number;
  pendingReview: number;
};

export function platformMetrics(
  businesses: AdminBusiness[],
  today: string = adminToday,
): PlatformMetrics {
  let activeSubscriptions = 0;
  let monthlyRevenue = 0;
  let pendingReview = 0;

  for (const business of businesses) {
    if (business.status === "pending") {
      pendingReview += 1;
    }

    const { planId, period, expiresOn } = business.subscription;
    const isPaid = monthlyValue(planId, period) > 0;
    const hasExpired = subscriptionStatus(expiresOn, today) === "expired";
    const isSuspended = business.status === "suspended";

    if (isPaid && !hasExpired && !isSuspended) {
      activeSubscriptions += 1;
      monthlyRevenue += monthlyValue(planId, period);
    }
  }

  return {
    registeredBusinesses: businesses.length,
    activeSubscriptions,
    monthlyRevenue,
    pendingReview,
  };
}

/** Revenue for the overview's big figure, to the nearest cedi with
    thousands commas: 1234.17 → "GH₵1,234". */
export function formatRevenue(amount: number): string {
  return `GH₵${formatCount(Math.round(amount))}`;
}

// ── Users ────────────────────────────────────────────────────

export type AdminUser = {
  id: string;
  name: string;
  email: string;
  /** The business they own, or null if they haven't made one yet. */
  businessId: string | null;
  status: AdminUserStatus;
  /** When the account was made, as YYYY-MM-DD. */
  joinedOn: string;
};

/** People who have an account but no business yet. Invented. */
const usersWithoutBusiness: AdminUser[] = [
  {
    id: "user-kwame-ntim",
    name: "Kwame Ntim",
    email: "kwame.ntim@example.com",
    businessId: null,
    status: "active",
    joinedOn: "2026-10-19",
  },
  {
    id: "user-kojo-antwi",
    name: "Kojo Antwi",
    email: "kojo.antwi@example.com",
    businessId: null,
    status: "active",
    joinedOn: "2026-11-28",
  },
  {
    id: "user-ewurama-badu",
    name: "Ewurama Badu",
    email: "ewurama.badu@example.com",
    businessId: null,
    status: "unverified",
    joinedOn: "2026-12-11",
  },
  {
    id: "user-yaa-konadu",
    name: "Yaa Konadu",
    email: "yaa.konadu@example.com",
    businessId: null,
    status: "unverified",
    joinedOn: "2026-12-13",
  },
];

/** The owner's account for each business: suspended with the business,
    active otherwise. */
function ownerAccount(business: AdminBusiness): AdminUser {
  let status: AdminUserStatus = "active";
  if (business.status === "suspended") {
    status = "suspended";
  }
  return {
    id: `user-${business.id}`,
    name: business.ownerName,
    email: business.ownerEmail,
    businessId: business.id,
    status,
    joinedOn: business.joinedOn,
  };
}

/** Every account, newest first: 24 owners and 4 people with no business. */
export const sampleAdminUsers: AdminUser[] = [
  ...sampleAdminBusinesses.map(ownerAccount),
  ...usersWithoutBusiness,
].sort((first, second) => second.joinedOn.localeCompare(first.joinedOn));

// ── Searching, filtering and pages (ADM7) ────────────────────

/** How many rows each table shows at once. */
export const rowsPerPage = 10;

/** Anything with a get() like the address's URLSearchParams. */
type QueryReader = { get: (name: string) => string | null };

/** "all" or one of the allowed values; anything else counts as "all". */
function readChoice<Choice extends string>(
  text: string | null,
  allowed: readonly Choice[],
): Choice | "all" {
  for (const choice of allowed) {
    if (choice === text) {
      return choice;
    }
  }
  return "all";
}

/** A whole page number of 1 or more; anything else counts as 1. */
function readPage(text: string | null): number {
  const page = Number(text);
  if (Number.isInteger(page) && page >= 1) {
    return page;
  }
  return 1;
}

/** The search words without spaces at the ends. */
function readQuery(text: string | null): string {
  return (text ?? "").trim();
}

/** Whether any of the texts contains the search words, ignoring case. */
function matchesQuery(query: string, texts: string[]): boolean {
  const lowerQuery = query.toLowerCase();
  return texts.some((text) => text.toLowerCase().includes(lowerQuery));
}

/** An address with only the settings that differ from the defaults, so a
    plain list stays a plain address: "/admin/businesses". */
function hrefWith(path: string, settings: [string, string][]): string {
  const params = new URLSearchParams();
  for (const [name, value] of settings) {
    params.set(name, value);
  }
  const query = params.toString();
  if (query === "") {
    return path;
  }
  return `${path}?${query}`;
}

/** The address's settings that are not the default. */
function changedSettings(
  query: string,
  choices: [string, string][],
  page: number,
): [string, string][] {
  const settings: [string, string][] = [];
  if (query !== "") {
    settings.push(["q", query]);
  }
  for (const [name, value] of choices) {
    if (value !== "all") {
      settings.push([name, value]);
    }
  }
  if (page > 1) {
    settings.push(["page", String(page)]);
  }
  return settings;
}

export type PageOfRows<Row> = {
  rows: Row[];
  /** The page shown, moved back inside the list if it was past the end. */
  currentPage: number;
  totalPages: number;
  /** "Showing 11 to 20 of 24": counting from 1; both 0 when empty. */
  firstRowNumber: number;
  lastRowNumber: number;
  totalRows: number;
};

/** One page of rows. A page past the end shows the last page. */
export function pageOfRows<Row>(allRows: Row[], page: number): PageOfRows<Row> {
  const totalPages = Math.max(1, Math.ceil(allRows.length / rowsPerPage));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const start = (currentPage - 1) * rowsPerPage;
  const rows = allRows.slice(start, start + rowsPerPage);

  let firstRowNumber = 0;
  if (rows.length > 0) {
    firstRowNumber = start + 1;
  }

  return {
    rows,
    currentPage,
    totalPages,
    firstRowNumber,
    lastRowNumber: start + rows.length,
    totalRows: allRows.length,
  };
}

// Businesses

export const businessStatusOrder: AdminBusinessStatus[] = ["active", "pending", "suspended"];

export type BusinessFilters = {
  query: string;
  category: AdminBusinessCategory | "all";
  status: AdminBusinessStatus | "all";
  plan: PlanId | "all";
  page: number;
};

export const noBusinessFilters: BusinessFilters = {
  query: "",
  category: "all",
  status: "all",
  plan: "all",
  page: 1,
};

const planIds = subscriptionPlans.map((plan) => plan.id);

export function readBusinessFilters(params: QueryReader): BusinessFilters {
  return {
    query: readQuery(params.get("q")),
    category: readChoice(params.get("category"), adminBusinessCategories),
    status: readChoice(params.get("status"), businessStatusOrder),
    plan: readChoice(params.get("plan"), planIds),
    page: readPage(params.get("page")),
  };
}

export function businessesHref(filters: BusinessFilters): string {
  const settings = changedSettings(
    filters.query,
    [
      ["category", filters.category],
      ["status", filters.status],
      ["plan", filters.plan],
    ],
    filters.page,
  );
  return hrefWith("/admin/businesses", settings);
}

/** Businesses that match every filter. The search looks at the business's
    name, owner, owner's email and town. */
export function filterBusinesses(
  businesses: AdminBusiness[],
  filters: BusinessFilters,
): AdminBusiness[] {
  return businesses.filter((business) => {
    if (filters.category !== "all" && business.category !== filters.category) {
      return false;
    }
    if (filters.status !== "all" && business.status !== filters.status) {
      return false;
    }
    if (filters.plan !== "all" && business.subscription.planId !== filters.plan) {
      return false;
    }
    if (filters.query === "") {
      return true;
    }
    return matchesQuery(filters.query, [
      business.name,
      business.ownerName,
      business.ownerEmail,
      business.location,
    ]);
  });
}

// Users

export const userStatusOrder: AdminUserStatus[] = ["active", "unverified", "suspended"];

export type UserFilters = {
  query: string;
  status: AdminUserStatus | "all";
  page: number;
};

export const noUserFilters: UserFilters = { query: "", status: "all", page: 1 };

export function readUserFilters(params: QueryReader): UserFilters {
  return {
    query: readQuery(params.get("q")),
    status: readChoice(params.get("status"), userStatusOrder),
    page: readPage(params.get("page")),
  };
}

export function usersHref(filters: UserFilters): string {
  const settings = changedSettings(filters.query, [["status", filters.status]], filters.page);
  return hrefWith("/admin/users", settings);
}

/** The business's name for a user, or undefined if they have none. */
export function userBusinessName(user: AdminUser): string | undefined {
  if (user.businessId === null) {
    return undefined;
  }
  return findAdminBusiness(user.businessId)?.name;
}

/** Users that match the filters. The search looks at the name, the email
    and the business's name. */
export function filterUsers(users: AdminUser[], filters: UserFilters): AdminUser[] {
  return users.filter((user) => {
    if (filters.status !== "all" && user.status !== filters.status) {
      return false;
    }
    if (filters.query === "") {
      return true;
    }
    return matchesQuery(filters.query, [
      user.name,
      user.email,
      userBusinessName(user) ?? "",
    ]);
  });
}

// Subscriptions

export const subscriptionStatusOrder: AdminSubscriptionStatus[] = [
  "active",
  "expiring",
  "expired",
];

export type AdminSubscriptionRowData = {
  businessId: string;
  businessName: string;
  planId: PlanId;
  period: BillingPeriod;
  startedOn: string;
  expiresOn: string | null;
  status: AdminSubscriptionStatus;
};

/** One row per business, the soonest end date first and the free plans
    (no end date) last, so what needs attention is at the top. */
export function subscriptionRows(
  businesses: AdminBusiness[],
  today: string = adminToday,
): AdminSubscriptionRowData[] {
  const rows = businesses.map((business) => ({
    businessId: business.id,
    businessName: business.name,
    planId: business.subscription.planId,
    period: business.subscription.period,
    startedOn: business.subscription.startedOn,
    expiresOn: business.subscription.expiresOn,
    status: subscriptionStatus(business.subscription.expiresOn, today),
  }));

  return rows.sort((first, second) => {
    if (first.expiresOn === null && second.expiresOn === null) {
      return first.businessName.localeCompare(second.businessName);
    }
    if (first.expiresOn === null) {
      return 1;
    }
    if (second.expiresOn === null) {
      return -1;
    }
    return first.expiresOn.localeCompare(second.expiresOn);
  });
}

export type SubscriptionFilters = {
  query: string;
  plan: PlanId | "all";
  status: AdminSubscriptionStatus | "all";
  page: number;
};

export const noSubscriptionFilters: SubscriptionFilters = {
  query: "",
  plan: "all",
  status: "all",
  page: 1,
};

export function readSubscriptionFilters(params: QueryReader): SubscriptionFilters {
  return {
    query: readQuery(params.get("q")),
    plan: readChoice(params.get("plan"), planIds),
    status: readChoice(params.get("status"), subscriptionStatusOrder),
    page: readPage(params.get("page")),
  };
}

export function subscriptionsHref(filters: SubscriptionFilters): string {
  const settings = changedSettings(
    filters.query,
    [
      ["plan", filters.plan],
      ["status", filters.status],
    ],
    filters.page,
  );
  return hrefWith("/admin/subscriptions", settings);
}

export function filterSubscriptions(
  rows: AdminSubscriptionRowData[],
  filters: SubscriptionFilters,
): AdminSubscriptionRowData[] {
  return rows.filter((row) => {
    if (filters.plan !== "all" && row.planId !== filters.plan) {
      return false;
    }
    if (filters.status !== "all" && row.status !== filters.status) {
      return false;
    }
    if (filters.query === "") {
      return true;
    }
    return matchesQuery(filters.query, [row.businessName]);
  });
}

// ── Suspending (15.17) ───────────────────────────────────────

export const suspensionReasonMinLength = 10;
export const suspensionReasonMaxLength = 500;

/** The reason box's message, or undefined when the reason will do. */
export function checkSuspensionReason(reason: string): string | undefined {
  const length = reason.trim().length;
  if (length === 0) {
    return "Enter the reason for suspending this business.";
  }
  if (length < suspensionReasonMinLength) {
    return `Write at least ${suspensionReasonMinLength} characters, so the owner understands why.`;
  }
  if (length > suspensionReasonMaxLength) {
    return `Keep the reason to ${suspensionReasonMaxLength} characters or fewer.`;
  }
  return undefined;
}

// ── Plans (15.20 to 15.27, ADM10) ────────────────────────────

export type PlanFeatureKey = "featuredListing" | "visitInsights" | "verifiedBadge" | "prioritySupport";

export type PlanFeatureDetails = {
  key: PlanFeatureKey;
  /** The switch's label, from the landing page's pricing. */
  label: string;
  /** The grey line under the switch. */
  description: string;
};

/** The features a plan can switch on, in the pricing section's order. */
export const planFeatures: PlanFeatureDetails[] = [
  {
    key: "featuredListing",
    label: "Featured in category listings",
    description: "The business can appear at the top of its marketplace category.",
  },
  {
    key: "visitInsights",
    label: "Store visit insights",
    description: "The owner sees the Analytics page with views and WhatsApp clicks.",
  },
  {
    key: "verifiedBadge",
    label: "Verified business badge",
    description: "A badge on the storefront once the business has been checked.",
  },
  {
    key: "prioritySupport",
    label: "Priority support",
    description: "Questions from the business are answered first.",
  },
];

export type PlanFeatureFlags = Record<PlanFeatureKey, boolean>;

export type ManagedPlan = {
  id: string;
  name: string;
  /** In cedis, for one billing period. 0 for a free plan. */
  price: number;
  period: BillingPeriod;
  /** The most products a store can have, or null for no limit. */
  productLimit: number | null;
  features: PlanFeatureFlags;
};

/** The three plans from Phase 13 at their monthly prices, with the
    features the pricing section lists for each. */
export const sampleManagedPlans: ManagedPlan[] = [
  {
    id: "starter",
    name: "Starter",
    price: 0,
    period: "monthly",
    productLimit: 10,
    features: {
      featuredListing: false,
      visitInsights: false,
      verifiedBadge: false,
      prioritySupport: false,
    },
  },
  {
    id: "growth",
    name: "Growth",
    price: 49,
    period: "monthly",
    productLimit: 100,
    features: {
      featuredListing: true,
      visitInsights: true,
      verifiedBadge: false,
      prioritySupport: false,
    },
  },
  {
    id: "business",
    name: "Business",
    price: 129,
    period: "monthly",
    productLimit: null,
    features: {
      featuredListing: true,
      visitInsights: true,
      verifiedBadge: true,
      prioritySupport: true,
    },
  },
];

/** "GH₵49 / month", "GH₵490 / year" or "Free". */
export function managedPlanPriceText(plan: ManagedPlan): string {
  if (plan.price === 0) {
    return "Free";
  }
  let suffix = "month";
  if (plan.period === "yearly") {
    suffix = "year";
  }
  // Whole cedis without decimals, other amounts with two: GH₵49, GH₵24.50.
  let amount = plan.price.toFixed(2);
  if (Number.isInteger(plan.price)) {
    amount = String(plan.price);
  }
  return `GH₵${amount} / ${suffix}`;
}

/** "Up to 100 products" or "Unlimited products". */
export function managedPlanLimitText(plan: ManagedPlan): string {
  if (plan.productLimit === null) {
    return "Unlimited products";
  }
  return `Up to ${formatCount(plan.productLimit)} products`;
}

/** What the plan form's boxes hold. Numbers stay as typed text until the
    form is saved, so a half-typed "4." isn't lost. */
export type PlanFormValues = {
  name: string;
  price: string;
  period: BillingPeriod;
  productLimit: string;
  unlimitedProducts: boolean;
  features: PlanFeatureFlags;
};

export const emptyPlanFormValues: PlanFormValues = {
  name: "",
  price: "",
  period: "monthly",
  productLimit: "",
  unlimitedProducts: false,
  features: {
    featuredListing: false,
    visitInsights: false,
    verifiedBadge: false,
    prioritySupport: false,
  },
};

export function planToFormValues(plan: ManagedPlan): PlanFormValues {
  let productLimit = "";
  if (plan.productLimit !== null) {
    productLimit = String(plan.productLimit);
  }
  return {
    name: plan.name,
    price: String(plan.price),
    period: plan.period,
    productLimit,
    unlimitedProducts: plan.productLimit === null,
    features: { ...plan.features },
  };
}

/** The finished plan from checked form values. Only call it once
    checkPlanForm finds no mistakes. */
export function formValuesToPlan(values: PlanFormValues, id: string): ManagedPlan {
  let productLimit: number | null = null;
  if (!values.unlimitedProducts) {
    productLimit = Number(values.productLimit);
  }
  return {
    id,
    name: values.name.trim(),
    price: Number(values.price),
    period: values.period,
    productLimit,
    features: { ...values.features },
  };
}

export const planNameMaxLength = 40;
export const largestPlanPrice = 100000;
export const largestProductLimit = 100000;

/** At most two digits after the point, no signs or letters: "49", "49.5",
    "49.50". */
const moneyPattern = /^\d+(\.\d{1,2})?$/;

/** Only digits: "100". */
const wholeNumberPattern = /^\d+$/;

/** Each box's message or undefined, by name attribute, in page order.
    `otherPlanNames` are the other plans' names, which must not be reused. */
export function checkPlanForm(
  values: PlanFormValues,
  otherPlanNames: string[],
): Record<string, string | undefined> {
  return {
    name: checkPlanName(values.name, otherPlanNames),
    price: checkPlanPrice(values.price),
    productLimit: checkProductLimit(values.productLimit, values.unlimitedProducts),
  };
}

export function checkPlanName(name: string, otherPlanNames: string[]): string | undefined {
  const trimmed = name.trim();
  if (trimmed === "") {
    return "Enter a plan name.";
  }
  if (trimmed.length > planNameMaxLength) {
    return `Keep the name to ${planNameMaxLength} characters or fewer.`;
  }
  const lowerName = trimmed.toLowerCase();
  const isTaken = otherPlanNames.some((other) => other.trim().toLowerCase() === lowerName);
  if (isTaken) {
    return "Another plan already has this name.";
  }
  return undefined;
}

export function checkPlanPrice(price: string): string | undefined {
  const trimmed = price.trim();
  if (trimmed === "") {
    return "Enter a price. Use 0 for a free plan.";
  }
  if (!moneyPattern.test(trimmed)) {
    return "Enter the price in cedis with up to 2 decimal places, like 49 or 49.50.";
  }
  if (Number(trimmed) > largestPlanPrice) {
    return `Enter a price of GH₵${formatCount(largestPlanPrice)} or less.`;
  }
  return undefined;
}

export function checkProductLimit(limit: string, unlimited: boolean): string | undefined {
  if (unlimited) {
    return undefined;
  }
  const trimmed = limit.trim();
  if (trimmed === "") {
    return "Enter the most products a store can have, or choose Unlimited.";
  }
  if (!wholeNumberPattern.test(trimmed) || Number(trimmed) < 1) {
    return "Enter a whole number of 1 or more.";
  }
  if (Number(trimmed) > largestProductLimit) {
    return `Enter ${formatCount(largestProductLimit)} or fewer, or choose Unlimited.`;
  }
  return undefined;
}

/** An id for a new plan from its name: "Growth Plus" → "growth-plus".
    Adds a number when another plan already uses it. */
export function newPlanId(name: string, existingIds: string[]): string {
  const base =
    name
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "plan";

  let id = base;
  let number = 2;
  while (existingIds.includes(id)) {
    id = `${base}-${number}`;
    number += 1;
  }
  return id;
}

// ── Platform settings (15.30) ────────────────────────────────

export type PlatformSettingsValues = {
  platformName: string;
  supportEmail: string;
  allowNewBusinesses: boolean;
  reviewNewBusinesses: boolean;
  reminderDays: string;
  graceDays: string;
};

/** Invented starting values. */
export const initialPlatformSettings: PlatformSettingsValues = {
  platformName: "Dwadie",
  supportEmail: "support@example.com",
  allowNewBusinesses: true,
  reviewNewBusinesses: true,
  reminderDays: "7",
  graceDays: "3",
};

/** A whole number of days from `smallest` to `largest`. */
function checkDays(
  text: string,
  smallest: number,
  largest: number,
): string | undefined {
  const trimmed = text.trim();
  if (trimmed === "") {
    return `Enter a number of days from ${smallest} to ${largest}.`;
  }
  const days = Number(trimmed);
  if (!wholeNumberPattern.test(trimmed) || days < smallest || days > largest) {
    return `Enter a whole number of days from ${smallest} to ${largest}.`;
  }
  return undefined;
}

/** Each box's message or undefined, by name attribute, in page order. */
export function checkPlatformSettings(
  values: PlatformSettingsValues,
): Record<string, string | undefined> {
  let platformName: string | undefined;
  if (values.platformName.trim() === "") {
    platformName = "Enter the platform's name.";
  }

  let supportEmail = checkEmail(values.supportEmail);
  if (values.supportEmail.trim() === "") {
    supportEmail = "Enter the email address businesses can write to for help.";
  }

  return {
    platformName,
    supportEmail,
    reminderDays: checkDays(values.reminderDays, 1, 30),
    graceDays: checkDays(values.graceDays, 0, 14),
  };
}
