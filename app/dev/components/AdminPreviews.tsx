"use client";

// Preview only, not part of the component library.
//
// The Phase 15 previews on /dev/components: each part of the super-admin
// area with its cases, and links to the real pages. The lists that keep
// their search in the address (businesses, users, subscriptions) are only
// linked, because here they would change this preview page's address.

import { useState, type ReactNode } from "react";
import { AdminBrand } from "@/components/admin/AdminBrand";
import { AdminBusinessActions } from "@/components/admin/AdminBusinessActions";
import {
  AdminBusinessFilters,
  type BusinessFilterChoices,
} from "@/components/admin/AdminBusinessFilters";
import { AdminBusinessSearch } from "@/components/admin/AdminBusinessSearch";
import { AdminBusinessTable } from "@/components/admin/AdminBusinessTable";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { AdminNavigationItem } from "@/components/admin/AdminNavigationItem";
import { AdminProfileMenu } from "@/components/admin/AdminProfileMenu";
import { AdminSidebarContent } from "@/components/admin/AdminSidebarContent";
import { AdminSubscriptionRow } from "@/components/admin/AdminSubscriptionRow";
import { AdminTableFooter } from "@/components/admin/AdminTableFooter";
import { BusinessDetailsHeader } from "@/components/admin/BusinessDetailsHeader";
import { BusinessDetailsPanel } from "@/components/admin/BusinessDetailsPanel";
import { BusinessSubscriptionPanel } from "@/components/admin/BusinessSubscriptionPanel";
import { CreatePlanForm } from "@/components/admin/CreatePlanForm";
import { EditPlanForm } from "@/components/admin/EditPlanForm";
import { PlanDurationField } from "@/components/admin/PlanDurationField";
import { PlanFeatureToggle } from "@/components/admin/PlanFeatureToggle";
import { PlanLimitField } from "@/components/admin/PlanLimitField";
import { PlanManagementCard } from "@/components/admin/PlanManagementCard";
import { PlanNameField } from "@/components/admin/PlanNameField";
import { PlanPriceField } from "@/components/admin/PlanPriceField";
import { PlatformMetricCard } from "@/components/admin/PlatformMetricCard";
import { PlatformMetricsGrid } from "@/components/admin/PlatformMetricsGrid";
import { PlatformSettingsPanel } from "@/components/admin/PlatformSettingsPanel";
import { SuspendBusinessDialog } from "@/components/admin/SuspendBusinessDialog";
import { UserTableRow } from "@/components/admin/UserTableRow";
import {
  tableBase,
  tableBodyGroup,
  tableHead,
  tableHeadCell,
  tablePanel,
} from "@/components/admin/adminTableStyles";
import { MobileSidebarDrawer } from "@/components/dashboard/MobileSidebarDrawer";
import { Button } from "@/components/ui/Button";
import { ButtonLink } from "@/components/ui/ButtonLink";
import {
  checkPlanName,
  checkPlanPrice,
  checkProductLimit,
  findAdminBusiness,
  platformMetrics,
  sampleAdminBusinesses,
  sampleAdminUsers,
  sampleAdministrator,
  sampleManagedPlans,
  subscriptionRows,
  type AdminBusiness,
  type AdminBusinessStatus,
} from "@/lib/admin";
import type { BillingPeriod } from "@/lib/subscription";
import { Banknote, Building2, LayoutDashboard, Settings } from "lucide-react";
import {
  caseLabelStyles,
  caseStrip,
  casesGrid,
  phaseHeadingStyles,
  previewNoteStyles,
  sectionDescriptionStyles,
  sectionStyles,
  sectionTitleStyles,
  wideFrame,
} from "./storefront-preview-styles";

// ── Styles ───────────────────────────────────────────────────

// A forest-green strip the width of the admin sidebar.
const forestStrip = "mt-6 w-62 max-w-full rounded-xl bg-primary text-surface";

// The whole sidebar in a fixed-height box, as on a short laptop screen.
const sidebarBox = "mt-6 h-140 w-62 max-w-full overflow-y-auto rounded-xl bg-primary text-surface";

// A cream area like the admin pages' background.
const creamArea = "mt-6 rounded-xl bg-cream p-4 sm:p-6";

// Parts at a form column's width.
const columnWidth = "max-w-xl";

// Buttons that open dialogs, in a row.
const buttonRow = "mt-6 flex flex-wrap gap-3";

// Cards side by side, like the Plans page.
const planGrid = "mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3";

// ── Placeholder content (preview only) ───────────────────────

/** A sample business that must exist. */
function sampleBusiness(id: string): AdminBusiness {
  const business = findAdminBusiness(id);
  if (business === undefined) {
    throw new Error(`No sample business ${id}`);
  }
  return business;
}

const amasFashion = sampleBusiness("amasfashion");
const kenteCorner = sampleBusiness("kente-corner");
const yawsRepairs = sampleBusiness("yaws-phone-repairs");
const techHub = sampleBusiness("tech-hub-gadgets");
const akuasBakery = sampleBusiness("akuas-bakery");
const freshFarm = sampleBusiness("fresh-farm-eggs");

// One business of each status for the rows.
const statusExamples = [kenteCorner, techHub, yawsRepairs];

// One user of each status: active owner, unverified, suspended owner.
const userExamples = sampleAdminUsers.filter(
  (user) =>
    user.id === "user-kente-corner" ||
    user.id === "user-yaa-konadu" ||
    user.id === "user-yaws-phone-repairs" ||
    user.id === "user-kojo-antwi",
);

// One subscription of each status, and a free plan.
const subscriptionExamples = subscriptionRows(sampleAdminBusinesses).filter(
  (row) =>
    row.businessId === "akuas-bakery" ||
    row.businessId === "kente-corner" ||
    row.businessId === "kojos-gadgets" ||
    row.businessId === "fresh-farm-eggs",
);

type PreviewSectionProps = {
  title: string;
  description: string;
  children: ReactNode;
};

/** One titled section, like the preview page's own. */
function PreviewSection({ title, description, children }: PreviewSectionProps) {
  return (
    <section className={sectionStyles}>
      <h2 className={sectionTitleStyles}>{title}</h2>
      <p className={sectionDescriptionStyles}>{description}</p>
      {children}
    </section>
  );
}

export function AdminPreviews() {
  // 15.9 and 15.10
  const [searchText, setSearchText] = useState("");
  const [filterChoices, setFilterChoices] = useState<BusinessFilterChoices>({
    category: "all",
    status: "all",
    plan: "all",
  });

  // 15.16 and 15.17
  const [actionStatus, setActionStatus] = useState<AdminBusinessStatus>("active");
  const [suspendOpen, setSuspendOpen] = useState(false);
  const [lastAction, setLastAction] = useState("Nothing done yet");

  // 15.21 to 15.25
  const [planName, setPlanName] = useState("");
  const [planPrice, setPlanPrice] = useState("49.555");
  const [planPeriod, setPlanPeriod] = useState<BillingPeriod>("monthly");
  const [planLimit, setPlanLimit] = useState("100");
  const [unlimited, setUnlimited] = useState(false);
  const [prioritySupport, setPrioritySupport] = useState(true);

  // 15.26 and 15.27
  const [planForm, setPlanForm] = useState<"none" | "create" | "edit">("none");
  const [planFormSession, setPlanFormSession] = useState(0);
  const [lastPlanSave, setLastPlanSave] = useState("Nothing saved yet");

  function openPlanForm(kind: "create" | "edit") {
    setPlanFormSession(planFormSession + 1);
    setPlanForm(kind);
  }

  const growthPlan = sampleManagedPlans.find((plan) => plan.id === "growth");
  if (growthPlan === undefined) {
    throw new Error("No sample Growth plan");
  }

  return (
    <>
      <h2 className={phaseHeadingStyles}>Phase 15: Super admin</h2>

      <PreviewSection
        title="Admin brand (15.1)"
        description="The white wordmark with a small Admin workspace label, 68px tall. The wordmark leads to the admin overview."
      >
        <div className={forestStrip}>
          <AdminBrand />
        </div>
      </PreviewSection>

      <PreviewSection
        title="Admin navigation item (15.2)"
        description="44px rows with a white icon and label. The current page has a lighter green surface, bold text and a lime bar."
      >
        <ul className={`${forestStrip} flex flex-col gap-1 p-3`}>
          <li>
            <AdminNavigationItem label="Overview" href="#admin-nav" icon={<LayoutDashboard />} />
          </li>
          <li>
            <AdminNavigationItem
              label="Businesses (current page)"
              href="#admin-nav"
              icon={<Building2 />}
              selected
            />
          </li>
          <li>
            <AdminNavigationItem label="Settings" href="#admin-nav" icon={<Settings />} />
          </li>
        </ul>
      </PreviewSection>

      <PreviewSection
        title="Admin sidebar (15.3)"
        description="248px of forest green: the brand, the six pages and a note that access isn't checked yet. Shown here in a short box, so it scrolls."
      >
        <div className={sidebarBox}>
          <AdminSidebarContent currentPage="users" />
        </div>
      </PreviewSection>

      <PreviewSection
        title="Admin profile menu (15.4)"
        description="The administrator's name and role (from 640px) beside a 40px picture that opens Admin settings, Back to marketplace and Log out."
      >
        <div className={`${caseStrip} mt-6 items-end`}>
          <AdminProfileMenu name={sampleAdministrator.name} role={sampleAdministrator.role} />
        </div>
      </PreviewSection>

      <PreviewSection
        title="Admin header (15.5)"
        description="68px and white. Below 1024px: menu button, logo and an Admin badge; from 1024px: the Admin / page trail. The administrator on the right."
      >
        <div className={wideFrame}>
          <AdminHeader
            mobileNavigation={
              <MobileSidebarDrawer label="Admin menu" tone="forest">
                <AdminSidebarContent currentPage="overview" />
              </MobileSidebarDrawer>
            }
            pageLabel="Overview"
            administratorName={sampleAdministrator.name}
            administratorRole={sampleAdministrator.role}
          />
        </div>
      </PreviewSection>

      <PreviewSection
        title="Admin layout (15.6)"
        description="The whole admin frame, separate from the vendor dashboard: forest-green sidebar, white header, cream content. It needs the whole screen."
      >
        <div className={buttonRow}>
          <ButtonLink href="/admin" variant="outline">
            Open the admin overview
          </ButtonLink>
          <ButtonLink href="/admin/businesses/kente-corner" variant="outline">
            Open a business
          </ButtonLink>
        </div>
      </PreviewSection>

      <PreviewSection
        title="Platform metric card (15.7)"
        description="A white card: 13px label, compact icon, 30px figure and an optional note."
      >
        <dl className={casesGrid}>
          <PlatformMetricCard
            label="Registered businesses"
            value="1,204"
            icon={<Building2 />}
            note="With a note"
          />
          <PlatformMetricCard label="Platform revenue" value="GH₵870" icon={<Banknote />} />
        </dl>
      </PreviewSection>

      <PreviewSection
        title="Platform metrics grid (15.8)"
        description="Registered businesses, active subscriptions and platform revenue, from the sample businesses."
      >
        <div className={creamArea}>
          <PlatformMetricsGrid metrics={platformMetrics(sampleAdminBusinesses)} />
        </div>
      </PreviewSection>

      <PreviewSection
        title="Admin business search (15.9)"
        description="A 44px search box. The clear button appears once something is typed and puts the keyboard back in the box."
      >
        <div className={`${columnWidth} mt-6`}>
          <AdminBusinessSearch value={searchText} onChange={setSearchText} />
        </div>
        <p className={previewNoteStyles}>Typed: {searchText === "" ? "nothing" : searchText}</p>
      </PreviewSection>

      <PreviewSection
        title="Admin business filters (15.10)"
        description="Category, business status and subscription, each the approved Select with All first."
      >
        <AdminBusinessFilters value={filterChoices} onChange={setFilterChoices} className="mt-6" />
        <p className={previewNoteStyles}>
          Chosen: {filterChoices.category}, {filterChoices.status}, {filterChoices.plan}
        </p>
      </PreviewSection>

      <PreviewSection
        title="Admin business row and table (15.11 and 15.12)"
        description="One business of each status in the white bordered table, with the count and pages under it. Narrow the window below 768px to see each row as a card."
      >
        <AdminBusinessTable
          businesses={statusExamples}
          caption="Sample businesses, one of each status"
          className="mt-6"
          footer={
            <AdminTableFooter
              firstRowNumber={11}
              lastRowNumber={13}
              totalRows={23}
              rowsName="businesses"
              currentPage={2}
              totalPages={3}
              getPageHref={(page) => `#business-page-${page}`}
              paginationLabel="Sample business pages"
            />
          }
        />
        <p className={caseLabelStyles + " mt-6"}>No matches:</p>
        <AdminBusinessTable
          businesses={[]}
          caption="No businesses"
          className="mt-2"
          emptyAction={<Button variant="outline">Clear search and filters</Button>}
        />
        <div className={buttonRow}>
          <ButtonLink href="/admin/businesses" variant="outline">
            Open the businesses page
          </ButtonLink>
        </div>
      </PreviewSection>

      <PreviewSection
        title="Business details header (15.13)"
        description="Back link, picture, name, status and the public storefront link. Only the sample shop has a storefront page; the others show the address as text."
      >
        <div className={creamArea}>
          <BusinessDetailsHeader
            name={amasFashion.name}
            category={amasFashion.category}
            location={amasFashion.location}
            status="active"
            storefrontAddress="dwadie.co/amasfashion"
            storefrontHref="/amasfashion"
          />
        </div>
        <div className={creamArea}>
          <BusinessDetailsHeader
            name={yawsRepairs.name}
            category={yawsRepairs.category}
            location={yawsRepairs.location}
            status="suspended"
            storefrontAddress="dwadie.co/yaws-phone-repairs"
          />
        </div>
      </PreviewSection>

      <PreviewSection
        title="Business details panel (15.14)"
        description="The business's facts and its owner's, in two groups."
      >
        <div className={`${columnWidth} mt-6`}>
          <BusinessDetailsPanel business={kenteCorner} />
        </div>
      </PreviewSection>

      <PreviewSection
        title="Business subscription panel (15.15)"
        description="Plan, price, period, dates, status and product usage. Cases: expiring soon, expired, unlimited and free."
      >
        <div className={casesGrid}>
          <BusinessSubscriptionPanel
            subscription={kenteCorner.subscription}
            productCount={kenteCorner.productCount}
          />
          <BusinessSubscriptionPanel
            subscription={akuasBakery.subscription}
            productCount={akuasBakery.productCount}
          />
          <BusinessSubscriptionPanel
            subscription={{ ...kenteCorner.subscription, expiresOn: "2027-03-17" }}
            productCount={kenteCorner.productCount}
          />
          <BusinessSubscriptionPanel
            subscription={freshFarm.subscription}
            productCount={freshFarm.productCount}
          />
        </div>
      </PreviewSection>

      <PreviewSection
        title="Admin business actions and suspend dialog (15.16 and 15.17)"
        description="View storefront, and Suspend (red) or Restore. Suspend opens the dialog: a warning, a required reason and a red confirm button."
      >
        <div className="mt-6">
          <AdminBusinessActions
            status={actionStatus}
            businessName={amasFashion.name}
            storefrontHref="/amasfashion"
            onSuspend={() => setSuspendOpen(true)}
            onRestore={() => {
              setActionStatus("active");
              setLastAction("Restored");
            }}
          />
        </div>
        <p className={previewNoteStyles}>Last action: {lastAction}</p>
        <SuspendBusinessDialog
          open={suspendOpen}
          onClose={() => setSuspendOpen(false)}
          businessName={amasFashion.name}
          onConfirm={(reason) => {
            setActionStatus("suspended");
            setSuspendOpen(false);
            setLastAction(`Suspended: ${reason}`);
          }}
        />
      </PreviewSection>

      <PreviewSection
        title="User table row (15.18)"
        description="Picture, name, email, business and account status. One of each status, and someone with no business yet."
      >
        <div className={`${tablePanel} mt-6`}>
          <table role="table" className={tableBase}>
            <caption className="sr-only">Sample users</caption>
            <thead role="rowgroup" className={tableHead}>
              <tr role="row">
                {["Name", "Business", "Status", "Joined"].map((column) => (
                  <th key={column} role="columnheader" scope="col" className={tableHeadCell}>
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody role="rowgroup" className={tableBodyGroup}>
              {userExamples.map((user) => (
                <UserTableRow key={user.id} user={user} />
              ))}
            </tbody>
          </table>
        </div>
      </PreviewSection>

      <PreviewSection
        title="User management table (15.19)"
        description="Search, a status filter and the table with pages. It keeps its search in the address, so it is shown on its own page."
      >
        <div className={buttonRow}>
          <ButtonLink href="/admin/users" variant="outline">
            Open the users page
          </ButtonLink>
          <ButtonLink href="/admin/users?status=unverified" variant="outline">
            Open it filtered to Email not verified
          </ButtonLink>
        </div>
      </PreviewSection>

      <PreviewSection
        title="Plan management card (15.20)"
        description="Plan name, price, product limit, included features and an Edit button."
      >
        <div className={planGrid}>
          {sampleManagedPlans.map((plan) => (
            <PlanManagementCard key={plan.id} plan={plan} onEdit={() => openPlanForm("edit")} />
          ))}
        </div>
      </PreviewSection>

      <PreviewSection
        title="Plan fields (15.21 to 15.25)"
        description="Name (48px), price in cedis (checked as you type here), billing period, product limit with Unlimited, and a feature switch."
      >
        <div className={`${columnWidth} mt-6 flex flex-col gap-5`}>
          <PlanNameField
            value={planName}
            onChange={setPlanName}
            error={checkPlanName(planName, ["Starter", "Growth", "Business"])}
          />
          <PlanPriceField value={planPrice} onChange={setPlanPrice} error={checkPlanPrice(planPrice)} />
          <PlanDurationField value={planPeriod} onChange={setPlanPeriod} />
          <PlanLimitField
            value={planLimit}
            onChange={setPlanLimit}
            unlimited={unlimited}
            onUnlimitedChange={setUnlimited}
            error={checkProductLimit(planLimit, unlimited)}
          />
          <PlanFeatureToggle
            label="Priority support"
            description="Questions from the business are answered first."
            checked={prioritySupport}
            onChange={setPrioritySupport}
          />
        </div>
      </PreviewSection>

      <PreviewSection
        title="Create and edit plan forms (15.26 and 15.27)"
        description="The fields together in a dialog: empty for a new plan, filled in with Growth's details for editing. Try saving with mistakes."
      >
        <div className={buttonRow}>
          <Button onClick={() => openPlanForm("create")}>Create plan</Button>
          <Button variant="outline" onClick={() => openPlanForm("edit")}>
            Edit Growth
          </Button>
        </div>
        <p className={previewNoteStyles}>Last save: {lastPlanSave}</p>
        <CreatePlanForm
          key={`preview-create-${planFormSession}`}
          open={planForm === "create"}
          onClose={() => setPlanForm("none")}
          existingPlanNames={sampleManagedPlans.map((plan) => plan.name)}
          onCreate={(values) => {
            setPlanForm("none");
            setLastPlanSave(`Created ${values.name}, GH₵${values.price} ${values.period}`);
          }}
        />
        <EditPlanForm
          key={`preview-edit-${planFormSession}`}
          open={planForm === "edit"}
          onClose={() => setPlanForm("none")}
          plan={growthPlan}
          otherPlanNames={["Starter", "Business"]}
          onSave={(values) => {
            setPlanForm("none");
            setLastPlanSave(`Saved ${values.name}, GH₵${values.price} ${values.period}`);
          }}
        />
      </PreviewSection>

      <PreviewSection
        title="Admin subscription row (15.28)"
        description="Business, plan, start date, expiry and status. Cases: expired, expiring soon, active and free."
      >
        <div className={`${tablePanel} mt-6`}>
          <table role="table" className={tableBase}>
            <caption className="sr-only">Sample subscriptions</caption>
            <thead role="rowgroup" className={tableHead}>
              <tr role="row">
                {["Business", "Plan", "Started", "Expiry", "Status"].map((column) => (
                  <th key={column} role="columnheader" scope="col" className={tableHeadCell}>
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody role="rowgroup" className={tableBodyGroup}>
              {subscriptionExamples.map((subscription) => (
                <AdminSubscriptionRow key={subscription.businessId} subscription={subscription} />
              ))}
            </tbody>
          </table>
        </div>
      </PreviewSection>

      <PreviewSection
        title="Admin subscription table (15.29)"
        description="Search, plan and status filters and the table with pages, soonest expiry first. It keeps its search in the address, so it is shown on its own page."
      >
        <div className={buttonRow}>
          <ButtonLink href="/admin/subscriptions" variant="outline">
            Open the subscriptions page
          </ButtonLink>
          <ButtonLink href="/admin/subscriptions?status=expiring" variant="outline">
            Open it filtered to Expiring soon
          </ButtonLink>
        </div>
      </PreviewSection>

      <PreviewSection
        title="Platform settings panel (15.30)"
        description="General, new business and subscription settings in groups, with Cancel and Save. Save turns on after a change."
      >
        <div className={creamArea}>
          <PlatformSettingsPanel />
        </div>
      </PreviewSection>
    </>
  );
}
