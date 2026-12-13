import Image from "next/image";
import {
  BarChart3,
  Clock,
  Eye,
  LayoutDashboard,
  MessageCircle,
  Package,
  Plus,
  Settings,
  ShoppingBag,
  Users,
  type LucideIcon,
} from "lucide-react";
import { formatCedis } from "@/lib/format-price";
import {
  sampleProducts,
  sampleStore,
  sampleStoreStats,
} from "@/lib/sample-store";

// Pillar 2's picture (3.38): the seller dashboard in a browser window, cut off
// at the card's bottom edge. Server Component, a drawing only: aria-hidden
// hides it from screen readers, and the pillar's heading carries the meaning.

// ── Drawing content (PLT3) ───────────────────────────────────
// Small lists, so each repeated piece is written once and drawn by a loop.

// The sidebar rows, top to bottom. Only "Overview" is the current one.
type SidebarItem = {
  label: string;
  icon: LucideIcon;
  current: boolean;
};

const sidebarItems: SidebarItem[] = [
  { label: "Overview", icon: LayoutDashboard, current: true },
  { label: "Orders", icon: ShoppingBag, current: false },
  { label: "Products", icon: Package, current: false },
  { label: "Customers", icon: Users, current: false },
  { label: "Analytics", icon: BarChart3, current: false },
  { label: "Store Settings", icon: Settings, current: false },
];

// The four figure cards. Only the first two have a change figure.
type StatCard = {
  label: string;
  icon: LucideIcon;
  value: string;
  change?: string;
};

const statCards: StatCard[] = [
  {
    label: "Store views",
    icon: Eye,
    value: sampleStoreStats.storeViews,
    change: sampleStoreStats.storeViewsChange,
  },
  {
    label: "WhatsApp clicks",
    icon: MessageCircle,
    value: sampleStoreStats.whatsappClicks,
    change: sampleStoreStats.whatsappClicksChange,
  },
  { label: "Products", icon: Package, value: sampleStoreStats.products },
  { label: "Pending", icon: Clock, value: sampleStoreStats.pendingOrders },
];

// The products in the catalog list (3.35: the products themselves live in
// lib/sample-store.ts).
const catalogProducts = [
  sampleProducts.ankaraDress,
  sampleProducts.kenteTop,
  sampleProducts.kenteTunic,
];

// ── Styles ───────────────────────────────────────────────────

// The browser window, cut off at the bottom: rounded top corners, a thin
// border on the top and sides only, white, small shadow.
const windowStyles =
  "overflow-hidden rounded-t-xl border-x border-t border-border bg-surface shadow-sm";

// Window bar: grey strip with the three dots and a centred address.
const windowBarStyles = "flex items-center gap-2 border-b border-border bg-muted px-3 py-1.5";
const windowDotsStyles = "flex items-center gap-1";
// The three window dots: neutral grey (CGT1).
const windowDotStyles = "size-2 rounded-full bg-muted-foreground/40";
const addressStyles =
  "mx-auto flex w-full max-w-[260px] items-center justify-center rounded-sm bg-surface " +
  "px-2 py-0.5 text-[8.5px] text-muted-foreground";

// Below the window bar: sidebar and main area side by side from 640px.
// On phones there's only the main area (the sidebar is hidden).
const bodyStyles = "grid grid-cols-1 sm:grid-cols-[112px_1fr]";

// Sidebar: dark green column, shown from 640px. The rows at the top, the
// store's card at the bottom.
const sidebarStyles =
  "hidden flex-col justify-between bg-primary p-2.5 text-surface sm:flex";
const sidebarWordmarkStyles = "font-heading text-xs font-extrabold tracking-tight";
const sidebarListStyles = "mt-3 space-y-0.5 text-[9.5px]";
// Every row; the current one gets a see-through white highlight.
const sidebarRowBase = "flex items-center gap-1.5 px-1.5 py-1";
const sidebarRowCurrent = "rounded-sm bg-surface/15 font-semibold";
const sidebarRowNormal = "text-primary-soft/75";
const sidebarIconBase = "size-3";
// The current row's icon is lime on the dark green (3.34 fix).
const sidebarIconCurrent = "text-accent";
// The store's card: a lime initial, the store's name, "Store Live".
const storeCardStyles = "mt-4 flex items-center gap-1.5 rounded-md bg-surface/10 p-1.5 text-[8px]";
const storeInitialStyles =
  "flex size-4 shrink-0 items-center justify-center rounded-full bg-accent font-bold text-primary";
const storeNameStyles = "truncate font-semibold";
const storeStatusStyles = "truncate text-primary-soft/70";

// Main area: page background, 12px padding.
const mainStyles = "bg-background p-3";

// Header row: title on the left, "Add Product" on the right.
const headerRowStyles = "flex items-center justify-between";
const titleStyles = "font-heading text-xs font-bold text-foreground";
const subtitleStyles = "text-[8.5px] text-muted-foreground";
const addProductStyles =
  "inline-flex items-center gap-1 rounded-md border border-border bg-surface px-2 py-1 " +
  "text-[8.5px] font-semibold text-foreground";

// The four figure cards in a row.
const statGridStyles = "mt-2.5 grid grid-cols-4 gap-1.5";
// White card with a thin border. Also used by the catalog and the chart.
const cardStyles = "rounded-md border border-border bg-surface p-2";
const statIconStyles = "size-3 text-primary";
const statLabelStyles = "mt-1 text-[8px] text-muted-foreground";
const statValueStyles = "font-heading text-xs font-extrabold text-foreground";
const statChangeStyles = "text-[7.5px] font-semibold text-success-strong";

// Bottom row: catalog (a bit wider) and chart, side by side from 640px.
const bottomGridStyles = "mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-[1.25fr_1fr]";
const cardTitleStyles = "text-[9px] font-bold text-foreground";

// Catalog: title and "View all", then one row per product.
const catalogHeaderStyles = "flex items-center justify-between";
const viewAllStyles = "text-[8px] font-semibold text-primary";
const catalogListStyles = "mt-1.5 divide-y divide-border/70";
const catalogRowStyles = "flex items-center justify-between py-1 text-[8.5px]";
const productCellStyles = "flex items-center gap-1.5";
const productPhotoStyles = "relative size-4.5 overflow-hidden rounded-xs bg-muted";
const productNameStyles = "font-medium text-foreground";
const productPriceStyles = "text-muted-foreground";
// "Active" pill: the approved Badge's success colours (3.34).
const statusPillStyles =
  "rounded-full bg-success-soft px-1.5 py-0.5 text-[7.5px] font-semibold text-success-strong";

// Chart: a small caption and the drawing, 130 × 62 units, stretched to the card.
// Hidden below 640px (3.49, PLR7): on phones it is too small to read and
// makes the card much taller, so phones see the figures and catalog only.
const chartCardStyles = `${cardStyles} hidden sm:block`;
const chartCaptionStyles = "text-[7.5px] text-muted-foreground";
const chartStyles = "mt-1.5 h-13 w-full overflow-visible";

export function PillarDashboardMockup() {
  return (
    <div aria-hidden="true" className={windowStyles}>
      <div className={windowBarStyles}>
        <div className={windowDotsStyles}>
          <span className={windowDotStyles} />
          <span className={windowDotStyles} />
          <span className={windowDotStyles} />
        </div>
        <div className={addressStyles}>
          {sampleStore.dashboardHost}
          {sampleStore.dashboardPath}
        </div>
      </div>

      <div className={bodyStyles}>
        {/* Sidebar: wordmark and rows at the top, the store's card at the bottom */}
        <div className={sidebarStyles}>
          <div>
            {/* The drawn wordmark matches the logo, with its full stop (PLT4). */}
            <p className={sidebarWordmarkStyles}>dwadie.</p>
            <div className={sidebarListStyles}>
              {sidebarItems.map((item) => {
                const Icon = item.icon;

                let rowStateStyles = sidebarRowNormal;
                let iconClasses = sidebarIconBase;
                if (item.current) {
                  rowStateStyles = sidebarRowCurrent;
                  iconClasses = `${sidebarIconBase} ${sidebarIconCurrent}`;
                }

                return (
                  <div key={item.label} className={`${sidebarRowBase} ${rowStateStyles}`}>
                    <Icon className={iconClasses} />
                    {item.label}
                  </div>
                );
              })}
            </div>
          </div>

          <div className={storeCardStyles}>
            <span className={storeInitialStyles}>
              {sampleStore.ownerFirstName.charAt(0)}
            </span>
            <div className="min-w-0">
              <p className={storeNameStyles}>{sampleStore.name}</p>
              <p className={storeStatusStyles}>Store Live</p>
            </div>
          </div>
        </div>

        {/* Main area: header, figures, catalog and chart */}
        <div className={mainStyles}>
          <div className={headerRowStyles}>
            <div>
              <p className={titleStyles}>Overview</p>
              <p className={subtitleStyles}>Here&apos;s how your store is doing</p>
            </div>
            <span className={addProductStyles}>
              <Plus className="size-2.5" />
              Add Product
            </span>
          </div>

          <div className={statGridStyles}>
            {statCards.map((card) => {
              const Icon = card.icon;
              return (
                <div key={card.label} className={cardStyles}>
                  <Icon className={statIconStyles} />
                  <p className={statLabelStyles}>{card.label}</p>
                  <p className={statValueStyles}>
                    {card.value}
                    {card.change !== undefined && (
                      <>
                        {" "}
                        <span className={statChangeStyles}>{card.change}</span>
                      </>
                    )}
                  </p>
                </div>
              );
            })}
          </div>

          <div className={bottomGridStyles}>
            <div className={cardStyles}>
              <div className={catalogHeaderStyles}>
                <span className={cardTitleStyles}>Product catalog</span>
                <span className={viewAllStyles}>View all</span>
              </div>
              <div className={catalogListStyles}>
                {catalogProducts.map((product) => (
                  <div key={product.name} className={catalogRowStyles}>
                    <div className={productCellStyles}>
                      <div className={productPhotoStyles}>
                        <Image
                          src={product.imageSrc}
                          alt=""
                          fill
                          sizes="18px"
                          className="object-cover"
                        />
                      </div>
                      <span className={productNameStyles}>{product.name}</span>
                    </div>
                    <span className={productPriceStyles}>{formatCedis(product.price)}</span>
                    <span className={statusPillStyles}>Active</span>
                  </div>
                ))}
              </div>
            </div>

            <div className={chartCardStyles}>
              <p className={cardTitleStyles}>Store performance</p>
              <p className={chartCaptionStyles}>
                Weekly views ({sampleStoreStats.storeViewsChange})
              </p>
              <svg viewBox="0 0 130 62" className={chartStyles}>
                <defs>
                  {/* Primary green, 28% at the top fading to nothing at the bottom */}
                  <linearGradient id="pillarPerformanceGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" style={{ stopColor: "var(--color-primary)" }} stopOpacity="0.28" />
                    <stop offset="100%" style={{ stopColor: "var(--color-primary)" }} stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                {/* Labels on the left: 400, 200 and 0 */}
                <text x="0" y="12" fontSize="6" className="fill-muted-foreground">400</text>
                <text x="0" y="30" fontSize="6" className="fill-muted-foreground">200</text>
                <text x="6" y="48" fontSize="6" className="fill-muted-foreground">0</text>
                {/* The faded area under the line, then the line itself */}
                <path
                  d="M18,45 L35,43 L52,37 L70,35 L88,28 L106,19 L126,12 L126,49 L18,49 Z"
                  fill="url(#pillarPerformanceGradient)"
                />
                <path
                  d="M18,45 L35,43 L52,37 L70,35 L88,28 L106,19 L126,12"
                  fill="none"
                  className="stroke-primary"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
