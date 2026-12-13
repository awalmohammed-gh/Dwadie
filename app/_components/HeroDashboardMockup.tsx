import Image from "next/image";
import {
  BarChart3,
  LayoutDashboard,
  Lock,
  Package,
  Plus,
  Settings,
  ShoppingBag,
  type LucideIcon,
} from "lucide-react";
import { formatCedis } from "@/lib/format-price";
import {
  sampleProducts,
  sampleStore,
  sampleStoreStats,
} from "@/lib/sample-store";

// The hero's back picture (3.37): the seller dashboard, drawn in a browser
// window. Server Component, a drawing only: the hero mockup hides the whole
// drawing from screen readers (aria-hidden), so nothing here is read out.
// Where it sits (margins) comes from HeroProductMockup through className.

type HeroDashboardMockupProps = {
  /** For layout only (outer spacing), from HeroProductMockup. */
  className?: string;
};

// ── Drawing content (HRT3) ───────────────────────────────────
// Small lists, so each repeated piece is written once and drawn by a loop.

// The sidebar rows, top to bottom. Only "Overview" is the current one.
type SidebarItem = {
  label: string;
  icon: LucideIcon;
  current: boolean;
};

const sidebarItems: SidebarItem[] = [
  { label: "Overview", icon: LayoutDashboard, current: true },
  { label: "Products", icon: Package, current: false },
  { label: "Orders", icon: ShoppingBag, current: false },
  { label: "Analytics", icon: BarChart3, current: false },
  { label: "Settings", icon: Settings, current: false },
];

// The three figure cards. "Orders" has no change figure.
type StatCard = {
  label: string;
  value: string;
  change?: string;
};

const statCards: StatCard[] = [
  {
    label: "Store Views",
    value: sampleStoreStats.storeViews,
    change: sampleStoreStats.storeViewsChange,
  },
  {
    label: "WhatsApp Clicks",
    value: sampleStoreStats.whatsappClicks,
    change: sampleStoreStats.whatsappClicksChange,
  },
  { label: "Orders", value: sampleStoreStats.orders },
];

// The products in the table (3.35: the products themselves live in
// lib/sample-store.ts).
const tableProducts = [
  sampleProducts.ankaraDress,
  sampleProducts.kenteTop,
  sampleProducts.kenteTunic,
];

// ── Styles ───────────────────────────────────────────────────

// The browser window: white, rounded, thin border, the large soft shadow.
// overflow-hidden clips the sidebar and table to the rounded corners.
const windowStyles =
  "overflow-hidden rounded-xl border border-border/90 bg-surface shadow-mockup";

// Window bar: light grey strip along the top, with a line under it.
const windowBarStyles = "border-b border-border bg-muted px-3 py-2";
const tabRowStyles = "flex items-center gap-2";
const windowDotsStyles = "flex items-center gap-1.5";
// The three window dots: neutral grey (CGT1).
const windowDotStyles = "size-2.5 rounded-full bg-muted-foreground/40";
// The open browser tab: white, rounded on top, small bold text.
const browserTabStyles =
  "ml-2 flex items-center gap-1.5 rounded-t-md bg-surface px-3 py-1 " +
  "text-[10px] font-semibold text-foreground shadow-2xs";
const browserTabIconStyles = "inline-block size-2 rounded-xs bg-primary";
const browserTabCloseStyles = "ml-3 text-muted-foreground";
const newTabStyles = "text-xs text-muted-foreground";

// Address bar: white, rounded, small grey text with the host in bold.
const addressBarStyles =
  "mt-1.5 flex items-center gap-2 rounded-md border border-border/80 " +
  "bg-surface px-2.5 py-1 text-[10px] text-muted-foreground";
const addressHostStyles = "font-semibold text-foreground";

// Below the window bar: sidebar and main area side by side from 640px.
// On phones there's only the main area (the sidebar is hidden).
const bodyStyles = "grid grid-cols-1 sm:grid-cols-[124px_1fr]";

// Sidebar: dark green column, shown from 640px.
const sidebarStyles = "hidden flex-col bg-primary p-3 text-surface sm:flex";
const sidebarWordmarkStyles =
  "font-heading text-sm font-extrabold tracking-tight text-surface";
const sidebarListStyles = "mt-4 space-y-1 text-[11px]";
// Every row; the current one is brighter, with a see-through white highlight.
const sidebarRowBase = "flex items-center gap-2 rounded-md px-2 py-1.5";
const sidebarRowCurrent = "bg-surface/14 font-semibold text-surface";
const sidebarRowNormal = "text-primary-soft/75";
const sidebarIconBase = "size-3.5";
// The current row's icon is lime on the dark green (3.34 fix).
const sidebarIconCurrent = "text-accent";

// Main area: page background, 14px padding (16px from 640px).
const mainStyles = "bg-background p-3.5 sm:p-4";

// Header row: title on the left, "Add Product" on the right.
const headerRowStyles = "flex items-start justify-between gap-2";
const titleStyles = "font-heading text-xs font-bold text-foreground sm:text-sm";
const subtitleStyles = "text-[10px] text-muted-foreground";
const addProductStyles =
  "inline-flex shrink-0 items-center gap-1 rounded-md bg-primary px-2.5 py-1 " +
  "text-[10px] font-semibold text-surface";

// The three figure cards in a row.
const statGridStyles = "mt-3 grid grid-cols-3 gap-2";
// White card with a thin border. Also used by the two charts.
const cardStyles = "rounded-lg border border-border bg-surface p-2.5";
const statLabelStyles = "text-[10px] text-muted-foreground";
const statFigureRowStyles = "mt-1 flex items-baseline gap-1.5";
const statValueStyles =
  "font-heading text-sm font-extrabold text-foreground sm:text-base";
const statChangeStyles = "text-[9px] font-semibold text-success-strong";

// The two charts side by side.
const chartGridStyles = "mt-2.5 grid grid-cols-2 gap-2";

// Product table: a white box with a grey header row. Three columns:
// name (the rest of the width), price (70px), status (60px).
const tableStyles = "mt-2.5 overflow-hidden rounded-lg border border-border bg-surface";
const tableColumns = "grid grid-cols-[1fr_70px_60px]";
const tableHeaderStyles =
  "border-b border-border bg-muted px-2.5 py-1.5 " +
  "text-[9px] font-semibold text-muted-foreground";
const tableBodyStyles = "divide-y divide-border/70";
const tableRowStyles = "items-center px-2.5 py-1.5 text-[10px]";
const productCellStyles = "flex items-center gap-2";
const productPhotoStyles = "relative size-6 shrink-0 overflow-hidden rounded-sm bg-muted";
const productNameStyles = "truncate font-medium text-foreground";
const productPriceStyles = "font-medium text-foreground/85";
// "Active" pill: the approved Badge's success colours (3.34).
const statusPillStyles =
  "inline-flex w-fit rounded-full bg-success-soft px-2 py-0.5 " +
  "text-[9px] font-semibold text-success-strong";

export function HeroDashboardMockup({ className }: HeroDashboardMockupProps) {
  const windowClasses = [windowStyles, className].filter(Boolean).join(" ");

  return (
    <div className={windowClasses}>
      {/* Window bar: dots, one tab, a "+" for a new tab, then the address */}
      <div className={windowBarStyles}>
        <div className={tabRowStyles}>
          <div className={windowDotsStyles}>
            <span className={windowDotStyles} />
            <span className={windowDotStyles} />
            <span className={windowDotStyles} />
          </div>
          <div className={browserTabStyles}>
            <span className={browserTabIconStyles} />
            Dwadie
            <span className={browserTabCloseStyles}>×</span>
          </div>
          <span className={newTabStyles}>+</span>
        </div>

        <div className={addressBarStyles}>
          <Lock className="size-2.5 text-muted-foreground" />
          <span className="truncate">
            <strong className={addressHostStyles}>{sampleStore.dashboardHost}</strong>
            {sampleStore.dashboardPath}
          </span>
        </div>
      </div>

      <div className={bodyStyles}>
        {/* Sidebar: wordmark and the five rows */}
        <div className={sidebarStyles}>
          {/* The drawn wordmark matches the logo, with its full stop (HRT4). */}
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

        {/* Main area: header, figures, charts, product table */}
        <div className={mainStyles}>
          <div className={headerRowStyles}>
            <div>
              {/* Just "Overview", like the pillars drawing (HFT3); the store
                  name is in the address bar. */}
              <p className={titleStyles}>Overview</p>
              <p className={subtitleStyles}>Here&apos;s how your store is doing today</p>
            </div>
            <span className={addProductStyles}>
              <Plus className="size-3" />
              Add Product
            </span>
          </div>

          <div className={statGridStyles}>
            {statCards.map((card) => (
              <div key={card.label} className={cardStyles}>
                <p className={statLabelStyles}>{card.label}</p>
                <div className={statFigureRowStyles}>
                  <span className={statValueStyles}>{card.value}</span>
                  {card.change !== undefined && (
                    <span className={statChangeStyles}>{card.change}</span>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className={chartGridStyles}>
            <MiniAreaChart
              title="Store Views"
              gradientId="heroViewsGradient"
              gridStartX={20}
              axisLabels={[
                { value: "400", x: 0, y: 15 },
                { value: "200", x: 0, y: 33 },
                { value: "0", x: 8, y: 51 },
              ]}
              linePath="M22,47 L42,41 L62,43 L82,34 L102,37 L122,25 L142,30 L162,18 L175,11"
              areaPath="M22,47 L42,41 L62,43 L82,34 L102,37 L122,25 L142,30 L162,18 L175,11 L175,52 L22,52 Z"
            />
            <MiniAreaChart
              title="Sales & Orders"
              gradientId="heroOrdersGradient"
              gridStartX={22}
              axisLabels={[
                { value: "2000", x: 0, y: 15 },
                { value: "1000", x: 0, y: 33 },
                { value: "0", x: 10, y: 51 },
              ]}
              linePath="M24,45 L48,43 L72,38 L96,35 L120,28 L144,19 L162,17 L175,10"
              areaPath="M24,45 L48,43 L72,38 L96,35 L120,28 L144,19 L162,17 L175,10 L175,52 L24,52 Z"
            />
          </div>

          <div className={tableStyles}>
            <div className={`${tableColumns} ${tableHeaderStyles}`}>
              <span>Products</span>
              <span>Price</span>
              <span>Status</span>
            </div>
            <div className={tableBodyStyles}>
              {tableProducts.map((product) => (
                <div key={product.name} className={`${tableColumns} ${tableRowStyles}`}>
                  <div className={productCellStyles}>
                    <div className={productPhotoStyles}>
                      <Image
                        src={product.imageSrc}
                        alt=""
                        fill
                        sizes="24px"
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
        </div>
      </div>
    </div>
  );
}

// ── MiniAreaChart (helper, used only above) ──────────────────
// One small chart card: a title, three faint grid lines with labels on the
// left, a filled area that fades downwards, and the line on top.
// The drawing is 180 × 68 units and stretches to the card's width.

// One label on the left edge. y is 3 units below its grid line, so the label
// sits centred on it; x moves short labels like "0" to the right.
type AxisLabel = {
  value: string;
  x: number;
  y: number;
};

type MiniAreaChartProps = {
  title: string;
  /** Must be unique on the page: the area's fill points at it by id. */
  gradientId: string;
  /** Where the grid lines start, just right of the labels. */
  gridStartX: number;
  /** Top, middle and bottom label. */
  axisLabels: AxisLabel[];
  /** The line itself. */
  linePath: string;
  /** The same line, closed along the bottom, for the faded fill. */
  areaPath: string;
};

// The heights of the three grid lines, top to bottom.
const gridLineHeights = [12, 30, 48];

function MiniAreaChart({
  title,
  gradientId,
  gridStartX,
  axisLabels,
  linePath,
  areaPath,
}: MiniAreaChartProps) {
  return (
    <div className={cardStyles}>
      <p className="text-[10px] font-semibold text-foreground">{title}</p>
      <div className="mt-2">
        <svg viewBox="0 0 180 68" className="h-14 w-full overflow-visible">
          <defs>
            {/* Primary green, 28% at the top fading to nothing at the bottom */}
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" style={{ stopColor: "var(--color-primary)" }} stopOpacity="0.28" />
              <stop offset="100%" style={{ stopColor: "var(--color-primary)" }} stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {gridLineHeights.map((y) => (
            <line
              key={y}
              x1={gridStartX}
              y1={y}
              x2="176"
              y2={y}
              className="stroke-muted"
              strokeWidth="1"
            />
          ))}

          {axisLabels.map((label) => (
            <text
              key={label.value}
              x={label.x}
              y={label.y}
              fontSize="6.5"
              className="fill-muted-foreground"
            >
              {label.value}
            </text>
          ))}

          <path d={areaPath} fill={`url(#${gradientId})`} />
          <path
            d={linePath}
            fill="none"
            className="stroke-primary"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
