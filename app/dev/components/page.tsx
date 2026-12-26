import type { Metadata } from "next";
import type { ReactElement, ReactNode } from "react";
import { notFound } from "next/navigation";
import {
  Copy,
  Ellipsis,
  Eye,
  House,
  Inbox,
  Menu,
  MessageCircle,
  Package,
  Plus,
  Search,
  SearchX,
  ShoppingBag,
  Store,
  X,
} from "lucide-react";
import { AuthBrandPanel } from "@/components/auth/AuthBrandPanel";
import { AuthFormContainer } from "@/components/auth/AuthFormContainer";
import { AuthHeading } from "@/components/auth/AuthHeading";
import { AuthModeSwitch } from "@/components/auth/AuthModeSwitch";
import { ActivityItem } from "@/components/dashboard/ActivityItem";
import { BusinessWorkspace } from "@/components/dashboard/BusinessWorkspace";
import { ChartLegend } from "@/components/dashboard/ChartLegend";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { DashboardPageTitle } from "@/components/dashboard/DashboardPageTitle";
import { MetricIcon } from "@/components/dashboard/MetricIcon";
import { MobileSidebarDrawer } from "@/components/dashboard/MobileSidebarDrawer";
import { NotificationButton } from "@/components/dashboard/NotificationButton";
import { PerformanceChart } from "@/components/dashboard/PerformanceChart";
import { ProfileDropdown } from "@/components/dashboard/ProfileDropdown";
import { QuickActionItem } from "@/components/dashboard/QuickActionItem";
import { QuickActionsPanel } from "@/components/dashboard/QuickActionsPanel";
import { RecentActivityPanel } from "@/components/dashboard/RecentActivityPanel";
import { SidebarBrand } from "@/components/dashboard/SidebarBrand";
import { SidebarContent } from "@/components/dashboard/SidebarContent";
import { SidebarFooter } from "@/components/dashboard/SidebarFooter";
import { SidebarNavigationGroup } from "@/components/dashboard/SidebarNavigationGroup";
import { SidebarNavigationItem } from "@/components/dashboard/SidebarNavigationItem";
import { StatisticsCard } from "@/components/dashboard/StatisticsCard";
import { StatisticsGrid } from "@/components/dashboard/StatisticsGrid";
import { SubscriptionStatusCard } from "@/components/dashboard/SubscriptionStatusCard";
import { UsageProgressBar } from "@/components/dashboard/UsageProgressBar";
import { ViewStorefrontButton } from "@/components/dashboard/ViewStorefrontButton";
import { performanceSeries, sampleBusiness } from "@/lib/dashboard";
import { CompletionPanel } from "@/components/onboarding/CompletionPanel";
import { OnboardingFlow } from "@/components/onboarding/OnboardingFlow";
import { OnboardingHeader } from "@/components/onboarding/OnboardingHeader";
import { StepIndicatorItem } from "@/components/onboarding/StepIndicatorItem";
import { StepProgress } from "@/components/onboarding/StepProgress";
import { AuthSubmitButton } from "@/components/auth/AuthSubmitButton";
import { EmailField } from "@/components/auth/EmailField";
import { ForgotPasswordForm } from "@/components/auth/ForgotPasswordForm";
import { FormErrorMessage } from "@/components/auth/FormErrorMessage";
import { LoginForm } from "@/components/auth/LoginForm";
import { PasswordField } from "@/components/auth/PasswordField";
import { PasswordRequirements } from "@/components/auth/PasswordRequirements";
import { RegistrationForm } from "@/components/auth/RegistrationForm";
import { ResetPasswordForm } from "@/components/auth/ResetPasswordForm";
import { TermsCheckbox } from "@/components/auth/TermsCheckbox";
import { VerificationPanel } from "@/components/auth/VerificationPanel";
import { BusinessCard } from "@/components/landing/BusinessCard";
import { CategoryCard } from "@/components/landing/CategoryCard";
import { CategoryList } from "@/components/landing/CategoryList";
import { FaqGroup } from "@/components/landing/FaqGroup";
import { FaqItem } from "@/components/landing/FaqItem";
import { FeatureItem } from "@/components/landing/FeatureItem";
import { FeaturedBusinessGrid } from "@/components/landing/FeaturedBusinessGrid";
import { FinalCtaSection } from "@/components/landing/FinalCtaSection";
import { HeroActions } from "@/components/landing/HeroActions";
import { HeroBadge } from "@/components/landing/HeroBadge";
import { HeroDescription } from "@/components/landing/HeroDescription";
import { HeroHeading } from "@/components/landing/HeroHeading";
import { HeroSection } from "@/components/landing/HeroSection";
import { HeroVisual } from "@/components/landing/HeroVisual";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { PlatformBenefitsSection } from "@/components/landing/PlatformBenefitsSection";
import { PricingCard } from "@/components/landing/PricingCard";
import { PricingGrid } from "@/components/landing/PricingGrid";
import { RecommendedPlanBadge } from "@/components/landing/RecommendedPlanBadge";
import { StepCard } from "@/components/landing/StepCard";
import { AuthActions } from "@/components/layout/AuthActions";
import { DesktopNavbar } from "@/components/layout/DesktopNavbar";
import { DesktopNavLinks } from "@/components/layout/DesktopNavLinks";
import { Footer } from "@/components/layout/Footer";
import { FooterBrand } from "@/components/layout/FooterBrand";
import { FooterCopyright } from "@/components/layout/FooterCopyright";
import { FooterLinkGroup } from "@/components/layout/FooterLinkGroup";
import { FooterSocialLinks } from "@/components/layout/FooterSocialLinks";
import { Logo } from "@/components/layout/Logo";
import { MobileNavbar } from "@/components/layout/MobileNavbar";
import { PageContainer } from "@/components/layout/PageContainer";
import { CartIcon } from "@/components/marketplace/CartIcon";
import { DiscountBadge } from "@/components/marketplace/DiscountBadge";
import { FilterCheckbox } from "@/components/marketplace/FilterCheckbox";
import { FilterSection } from "@/components/marketplace/FilterSection";
import { MobileBottomNavigation } from "@/components/marketplace/MobileBottomNavigation";
import { MobileNavigationItem } from "@/components/marketplace/MobileNavigationItem";
import { ResultsSummary } from "@/components/marketplace/ResultsSummary";
import { LocationSelector } from "@/components/marketplace/LocationSelector";
import { ProductAvailability } from "@/components/marketplace/ProductAvailability";
import { ProductCard } from "@/components/marketplace/ProductCard";
import { ProductGrid } from "@/components/marketplace/ProductGrid";
import { MarketplaceHeader } from "@/components/marketplace/MarketplaceHeader";
import { PromotionalBanner } from "@/components/marketplace/PromotionalBanner";
import { ProductImage } from "@/components/marketplace/ProductImage";
import { ProductPrice } from "@/components/marketplace/ProductPrice";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Button } from "@/components/ui/Button";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Checkbox } from "@/components/ui/Checkbox";
import { EmptyState } from "@/components/ui/EmptyState";
import { IconButton } from "@/components/ui/IconButton";
import { Input } from "@/components/ui/Input";
import { Pagination } from "@/components/ui/Pagination";
import { RadioGroup } from "@/components/ui/RadioGroup";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Select } from "@/components/ui/Select";
import { Skeleton } from "@/components/ui/Skeleton";
import { Spinner } from "@/components/ui/Spinner";
import { Switch } from "@/components/ui/Switch";
import { Textarea } from "@/components/ui/Textarea";
import { AddToCartButtonPreview } from "./AddToCartButtonPreview";
import { CategoryPillPreview } from "./CategoryPillPreview";
import { CustomerAccountButtonPreview } from "./CustomerAccountButtonPreview";
import { DropdownPreview } from "./DropdownPreview";
import { FilterSidebarPreview } from "./FilterSidebarPreview";
import { MarketplaceCategoriesPreview } from "./MarketplaceCategoriesPreview";
import { MarketplaceSearchPreview } from "./MarketplaceSearchPreview";
import { MobileFilterSheetPreview } from "./MobileFilterSheetPreview";
import { MobileMenuButtonPreview } from "./MobileMenuButtonPreview";
import { MobileNavPanelPreview } from "./MobileNavPanelPreview";
import { ModalPreview } from "./ModalPreview";
import {
  BusinessReviewPreview,
  CountryCodePreview,
  CoverUploadPreview,
  DescriptionPreview,
  LogoUploadPreview,
  NavigationPreview,
  ReviewItemPreview,
  SlugPreview,
  TextFieldsPreview,
  WhatsAppPreview,
} from "./OnboardingPreviews";
import { CategoryManagementPreviews } from "./CategoryManagementPreviews";
import { DateRangeSelectorPreview } from "./DashboardPreviews";
import { ProductManagementPreviews } from "./ProductManagementPreviews";
import { CartPreviews } from "./CartPreviews";
import { SettingsPreviews } from "./SettingsPreviews";
import { AdminPreviews } from "./AdminPreviews";
import { AnalyticsPreviews } from "./AnalyticsPreviews";
import { SubscriptionPreviews } from "./SubscriptionPreviews";
import { StorefrontPreviews } from "./StorefrontPreviews";
import { PriceRangeFilterPreview } from "./PriceRangeFilterPreview";
import { SearchSuggestionsPreview } from "./SearchSuggestionsPreview";
import { SortingControlPreview } from "./SortingControlPreview";
import { sampleBusinesses } from "@/lib/businesses";
import { sampleCategories } from "@/lib/categories";
import { sampleFaqs } from "@/lib/faqs";
import { legalLinks } from "@/lib/footer";
import { samplePricingPlans } from "@/lib/pricing";
import { sampleMarketplaceProducts } from "@/lib/sample-marketplace";
import { sampleProducts, sampleStore } from "@/lib/sample-store";
import { sampleSuggestionSource } from "@/lib/search-suggestions";
import type {
  AvatarSize,
  BadgeVariant,
  ButtonLinkVariant,
  ButtonVariant,
  MarketplaceProduct,
  SpinnerSize,
} from "@/lib/types";

// Returns no metadata in production, so the 404 response does not reveal this page's title.
export function generateMetadata(): Metadata {
  if (process.env.NODE_ENV === "production") {
    return {};
  }

  return {
    title: "Component preview",
  };
}

const buttonExamples: { variant: ButtonVariant; label: string }[] = [
  { variant: "primary", label: "Primary" },
  { variant: "secondary", label: "Secondary" },
  { variant: "outline", label: "Outline" },
  { variant: "ghost", label: "Ghost" },
  { variant: "destructive", label: "Destructive" },
];

const buttonLinkExamples: { variant: ButtonLinkVariant; label: string }[] = [
  { variant: "primary", label: "Primary" },
  { variant: "secondary", label: "Secondary" },
  { variant: "outline", label: "Outline" },
  { variant: "ghost", label: "Ghost" },
];

// Placeholder href (BL4): points at the ButtonLink section, so clicking stays on the page.
const placeholderHref = "#button-link";

const iconButtonExamples: { label: string; icon: ReactElement }[] = [
  { label: "Open menu", icon: <Menu /> },
  { label: "Close", icon: <X /> },
  { label: "Search", icon: <Search /> },
  { label: "More actions", icon: <Ellipsis /> },
  { label: "Copy", icon: <Copy /> },
];

// Placeholder content (preview only): sample radio options.
const deliveryOptions = [
  { value: "standard", label: "Standard", description: "3 to 5 working days" },
  { value: "express", label: "Express", description: "Next working day" },
  { value: "same-day", label: "Same day", description: "Order before 12:00" },
];

const accountTypeOptions = [
  { value: "personal", label: "Personal" },
  { value: "business", label: "Business" },
];

const pickupOptions = [
  { value: "city-centre", label: "City centre" },
  { value: "airport", label: "Airport", description: "Closed this week", disabled: true },
  { value: "market", label: "Market square" },
];

const paymentScheduleOptions = [
  { value: "monthly", label: "Monthly" },
  { value: "yearly", label: "Yearly" },
];

// Placeholder content (preview only): one sample label per badge variant.
const badgeExamples: { variant: BadgeVariant; label: string }[] = [
  { variant: "neutral", label: "Draft" },
  { variant: "success", label: "Active" },
  { variant: "warning", label: "Pending" },
  { variant: "error", label: "Expired" },
  { variant: "info", label: "In review" },
  { variant: "brand", label: "New" },
];

// Placeholder content (preview only): sample orders with a status badge.
const sampleOrders: { number: string; variant: BadgeVariant; status: string }[] = [
  { number: "#1042", variant: "success", status: "Paid" },
  { number: "#1041", variant: "warning", status: "Pending" },
  { number: "#1039", variant: "error", status: "Cancelled" },
];

const avatarSizes: AvatarSize[] = ["sm", "md", "lg", "xl"];

// Placeholder photo (preview only, AVT5): abstract shapes, not a real person.
const placeholderPhoto = "/placeholders/avatar-sample.svg";

// Placeholder (preview only): this file does not exist on purpose, to show the fallback.
const missingPhoto = "/placeholders/missing.svg";

// Placeholder content (preview only): DiscountBadge examples (DB6). The current
// prices come from the sample store; the original prices are sample numbers
// written only here.
type DiscountBadgeExample = {
  /** The caption under the photo. */
  label: string;
  imageSrc?: string;
  alt: string;
  originalPrice?: number;
  currentPrice: number;
};

const discountBadgeExamples: DiscountBadgeExample[] = [
  {
    label: "GH₵310 to GH₵248: 20% off",
    imageSrc: sampleProducts.ankaraDress.imageSrc,
    alt: sampleProducts.ankaraDress.name,
    originalPrice: 310,
    currentPrice: sampleProducts.ankaraDress.price,
  },
  {
    label: "GH₵175 to GH₵158 (9.7%): 9% off",
    imageSrc: sampleProducts.kenteTop.imageSrc,
    alt: sampleProducts.kenteTop.name,
    originalPrice: 175,
    currentPrice: sampleProducts.kenteTop.price,
  },
  {
    label: "No photo, GH₵200 to GH₵150: 25% off",
    alt: "Woven Basket",
    originalPrice: 200,
    currentPrice: 150,
  },
];

// The same, where nothing must show (DB2).
const noDiscountExamples: DiscountBadgeExample[] = [
  {
    label: "GH₵310 to GH₵310: same price, no badge",
    imageSrc: sampleProducts.kenteTunic.imageSrc,
    alt: sampleProducts.kenteTunic.name,
    originalPrice: 310,
    currentPrice: sampleProducts.kenteTunic.price,
  },
  {
    label: "GH₵150 to GH₵160: price went up, no badge",
    imageSrc: sampleProducts.adinkraEarrings.imageSrc,
    alt: sampleProducts.adinkraEarrings.name,
    originalPrice: 150,
    currentPrice: sampleProducts.adinkraEarrings.price,
  },
  {
    label: "GH₵300 to GH₵298 (0.7%): under 1%, no badge",
    alt: "Shea Butter",
    originalPrice: 300,
    currentPrice: 298,
  },
  {
    label: "No original price: no badge",
    alt: "Clay Pot",
    currentPrice: 120,
  },
];

// Placeholder content (preview only): ProductPrice examples (PP6). The current
// prices come from the sample store where they exist; the original prices are
// the same sample numbers as the DiscountBadge examples.
const productPriceExamples: {
  /** What the example shows. */
  label: string;
  currentPrice: number;
  originalPrice?: number;
}[] = [
  { label: "No discount", currentPrice: sampleProducts.ankaraDress.price },
  {
    label: "Discounted (the 20% off badge)",
    currentPrice: sampleProducts.ankaraDress.price,
    originalPrice: 310,
  },
  {
    label: "Rounded down (the 9% off badge)",
    currentPrice: sampleProducts.kenteTop.price,
    originalPrice: 175,
  },
  { label: "Pesewas", currentPrice: 19.6, originalPrice: 24.5 },
  {
    label: "Original GH₵300, under 1%: no crossed-out price",
    currentPrice: 298,
    originalPrice: 300,
  },
];

// Placeholder content (preview only): ProductAvailability examples (PA6).
const productAvailabilityExamples: {
  /** What the example shows. */
  label: string;
  stockCount?: number;
}[] = [
  { label: "24 in stock", stockCount: 24 },
  { label: "6 in stock, the last count before low stock", stockCount: 6 },
  { label: "5 in stock, low stock starts", stockCount: 5 },
  { label: "1 in stock", stockCount: 1 },
  { label: "0 in stock", stockCount: 0 },
  { label: "-2, oversold", stockCount: -2 },
  { label: "No count, stock not tracked: nothing shown" },
  { label: "2.5, not a whole number: nothing shown", stockCount: 2.5 },
];

// Placeholder content (preview only): ProductCard examples (PC7). Names,
// photos and current prices come from the sample store; the stock counts, the
// original price, the basket and "Bolga Weavers" are sample data for this
// preview only.
const productCardExamples: MarketplaceProduct[] = [
  {
    id: "card-ankara-dress",
    name: sampleProducts.ankaraDress.name,
    businessName: sampleStore.name,
    imageSrc: sampleProducts.ankaraDress.imageSrc,
    price: sampleProducts.ankaraDress.price,
    originalPrice: 310,
    stockCount: 24,
  },
  {
    id: "card-kente-top",
    name: sampleProducts.kenteTop.name,
    businessName: sampleStore.name,
    imageSrc: sampleProducts.kenteTop.imageSrc,
    price: sampleProducts.kenteTop.price,
    stockCount: 3,
  },
  {
    id: "card-kente-tunic",
    name: sampleProducts.kenteTunic.name,
    businessName: sampleStore.name,
    imageSrc: sampleProducts.kenteTunic.imageSrc,
    price: sampleProducts.kenteTunic.price,
    stockCount: 0,
  },
  {
    id: "card-market-basket",
    name: "Handwoven Bolga Market Basket with Leather Handles",
    businessName: "Bolga Weavers",
    price: 185,
  },
];

// Placeholder content (preview only): FilterCheckbox examples (FC7). The
// category names are the sample categories; the counts are sample numbers.
const filterCheckboxCategories: {
  label: string;
  count?: number;
  defaultChecked?: boolean;
  disabled?: boolean;
}[] = [
  { label: "Fashion", count: 24, defaultChecked: true },
  { label: "Beauty", count: 12 },
  { label: "Food & Drinks", count: 1250 },
  { label: "Groceries", count: 8 },
  { label: "Electronics", count: 0 },
  { label: "Home & Living", count: 3, disabled: true },
  { label: "Health & Wellness" },
  { label: "Arts & Crafts", count: 5 },
];

const filterCheckboxBusinesses = [
  { label: "Ama's Fashion", count: 4 },
  { label: "Adjoa's Natural Hair & Beauty Studio", count: 1 },
];

const spinnerSizes: SpinnerSize[] = ["sm", "md", "lg"];

// Placeholder content (preview only, PGT6): fixed examples. Each gets its own
// caption, which also names its navigation area for screen readers.
const paginationExamples = [
  { currentPage: 1, totalPages: 20, caption: "Page 1 of 20" },
  { currentPage: 10, totalPages: 20, caption: "Page 10 of 20" },
  { currentPage: 20, totalPages: 20, caption: "Page 20 of 20" },
  { currentPage: 3, totalPages: 5, caption: "Page 3 of 5" },
  { currentPage: 1, totalPages: 1, caption: "1 page (nothing appears)" },
];

// Placeholder links (preview only): they point back at this page and only
// change the address; the examples don't really change page.
function previewPageHref(page: number) {
  return `/dev/components?page=${page}#pagination`;
}

type PreviewSectionProps = {
  id?: string;
  title: string;
  description: string;
  children: ReactNode;
};

// The five authentication pages (5.16), each opened from the preview.
const authPreviewPages = [
  { label: "Sign in", href: "/sign-in" },
  { label: "Sign up", href: "/sign-up" },
  { label: "Check your email", href: "/verify-email?email=ama%40example.com" },
  { label: "Forgot password", href: "/forgot-password" },
  { label: "Reset password", href: "/reset-password" },
];

// Since the redesign (RD4) the auth forms sit on a white page with no card,
// so their previews get a white strip with 24px sides and 32px top and
// bottom, like the real page. (The fields at most 420px plus that padding
// use max-w-117.)
const authPreviewBackdrop = "mt-6 rounded-xl bg-surface px-6 py-8";

// The dashboard sidebar's white box (Phase 7), 248px wide as on the real
// page, for the sidebar part previews.
const sidebarPreview =
  "mt-6 w-62 max-w-full overflow-hidden rounded-xl border border-border bg-surface";

// The dashboard's cream content area (Phase 7), for the card previews.
const dashboardAreaPreview = "mt-6 rounded-xl bg-background p-4 sm:p-6";

// The onboarding's step names (Phase 6), for the step progress previews.
const onboardingStepLabels = ["Business", "Contact", "Branding", "Review"];

// The onboarding panel as on the real page (6.18): white, at most 680px,
// a light edge, 16px corners, 40px padding from 640px.
const onboardingPanelPreview =
  "mt-6 w-full max-w-170 rounded-2xl border border-border bg-surface p-5 sm:p-10";

function PreviewSection({
  id,
  title,
  description,
  children,
}: PreviewSectionProps) {
  return (
    <section id={id} className="mt-10 border-t border-border pt-8">
      <h2 className="text-xl font-semibold text-foreground">{title}</h2>
      <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      {children}
    </section>
  );
}

// Development-only page. Returns 404 in production builds.
export default function ComponentPreviewPage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  // <main> is here rather than in the root layout, so pages can keep their
  // header and footer outside it (3.33).
  return (
    <main className="flex flex-1 flex-col">
    <PageContainer className="py-12">
      <h1 className="text-3xl font-bold text-foreground">Component preview</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Development only. This page returns 404 in production. Press Tab to
        see keyboard focus on each component. The homepage uses its own
        sections in app/_components; the landing components here are kept for
        later pages (R8).
      </p>

      <PreviewSection
        title="Button"
        description="Actions: submit, confirm, cancel, delete."
      >
        <h3 className="mt-6 text-sm font-semibold text-foreground">Variants</h3>
        <div className="mt-3 flex flex-wrap gap-3">
          {buttonExamples.map(({ variant, label }) => (
            <Button key={variant} variant={variant}>
              {label}
            </Button>
          ))}
        </div>

        <h3 className="mt-6 text-sm font-semibold text-foreground">Disabled</h3>
        <div className="mt-3 flex flex-wrap gap-3">
          {buttonExamples.map(({ variant, label }) => (
            <Button key={variant} variant={variant} disabled>
              {label}
            </Button>
          ))}
        </div>

        <h3 className="mt-6 text-sm font-semibold text-foreground">
          On a white surface
        </h3>
        <div className="mt-3 flex flex-wrap gap-3 rounded-xl border border-border bg-surface p-6">
          {buttonExamples.map(({ variant, label }) => (
            <Button key={variant} variant={variant}>
              {label}
            </Button>
          ))}
        </div>

        <h3 className="mt-6 text-sm font-semibold text-foreground">
          Full width on mobile
        </h3>
        <div className="mt-3">
          <Button className="w-full sm:w-auto">Continue</Button>
        </div>
      </PreviewSection>

      <PreviewSection
        id="button-link"
        title="ButtonLink"
        description="Navigation: go to another page or website."
      >
        <h3 className="mt-6 text-sm font-semibold text-foreground">Variants</h3>
        <div className="mt-3 flex flex-wrap gap-3">
          {buttonLinkExamples.map(({ variant, label }) => (
            <ButtonLink key={variant} variant={variant} href={placeholderHref}>
              {label}
            </ButtonLink>
          ))}
        </div>

        <h3 className="mt-6 text-sm font-semibold text-foreground">
          On a white surface
        </h3>
        <div className="mt-3 flex flex-wrap gap-3 rounded-xl border border-border bg-surface p-6">
          {buttonLinkExamples.map(({ variant, label }) => (
            <ButtonLink key={variant} variant={variant} href={placeholderHref}>
              {label}
            </ButtonLink>
          ))}
        </div>

        <h3 className="mt-6 text-sm font-semibold text-foreground">
          Full width on mobile
        </h3>
        <div className="mt-3">
          <ButtonLink href={placeholderHref} className="w-full sm:w-auto">
            Get started
          </ButtonLink>
        </div>
      </PreviewSection>

      {/* Placeholder (preview only): these buttons have no onClick, so clicking does nothing. */}
      <PreviewSection
        title="IconButton"
        description="Icon-only actions. Every IconButton has a label for screen readers."
      >
        <h3 className="mt-6 text-sm font-semibold text-foreground">Default</h3>
        <div className="mt-3 flex flex-wrap gap-3">
          {iconButtonExamples.map(({ label, icon }) => (
            <IconButton key={label} label={label} icon={icon} />
          ))}
        </div>

        <h3 className="mt-6 text-sm font-semibold text-foreground">Disabled</h3>
        <div className="mt-3 flex flex-wrap gap-3">
          {iconButtonExamples.slice(0, 2).map(({ label, icon }) => (
            <IconButton key={label} label={label} icon={icon} disabled />
          ))}
        </div>

        <h3 className="mt-6 text-sm font-semibold text-foreground">
          On a white surface
        </h3>
        <div className="mt-3 flex flex-wrap gap-3 rounded-xl border border-border bg-surface p-6">
          {iconButtonExamples.map(({ label, icon }) => (
            <IconButton key={label} label={label} icon={icon} />
          ))}
        </div>
      </PreviewSection>

      {/* Placeholder content (preview only): sample labels, values and messages. */}
      <PreviewSection
        title="Input"
        description="One-line text fields with a label, optional helper text and an error state."
      >
        <h3 className="mt-6 text-sm font-semibold text-foreground">States</h3>
        <div className="mt-3 grid max-w-md gap-6">
          <Input
            label="Email address"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            helperText="We'll only use this for receipts."
          />
          <Input label="Full name" autoComplete="name" required />
          <Input
            label="Email address"
            type="email"
            defaultValue="you@"
            error="Enter a valid email address."
            required
          />
          <Input
            label="Account ID"
            defaultValue="DW-1042"
            helperText="This can't be changed."
            disabled
          />
        </div>

        <h3 className="mt-6 text-sm font-semibold text-foreground">
          On a white surface
        </h3>
        <div className="mt-3 max-w-md rounded-xl border border-border bg-surface p-6">
          <Input
            label="Email address"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            helperText="We'll only use this for receipts."
          />
        </div>
      </PreviewSection>

      {/* Placeholder content (preview only): sample labels, values and messages. */}
      <PreviewSection
        title="Textarea"
        description="Multi-line text. Grows from 120px to 320px as you type; optional character counter."
      >
        <h3 className="mt-6 text-sm font-semibold text-foreground">States</h3>
        <div className="mt-3 grid max-w-md gap-6">
          <Textarea
            label="Message"
            placeholder="Write your message"
            helperText="Tell us what you need help with."
          />
          <Textarea
            label="Short bio"
            maxLength={200}
            defaultValue="I run a small catering business and want to take bookings online."
            helperText="Shown on your public profile."
          />
          <Textarea label="Delivery notes" required />
          <Textarea
            label="Reason for cancelling"
            required
            maxLength={300}
            error="Tell us why you are cancelling."
          />
          <Textarea
            label="Admin notes"
            defaultValue="Account verified on 3 December."
            helperText="Only staff can edit this."
            disabled
          />
        </div>

        <h3 className="mt-6 text-sm font-semibold text-foreground">
          On a white surface
        </h3>
        <div className="mt-3 max-w-md rounded-xl border border-border bg-surface p-6">
          <Textarea
            label="Message"
            placeholder="Write your message"
            helperText="Tell us what you need help with."
          />
        </div>
      </PreviewSection>

      {/* Placeholder content (preview only): sample labels, options and messages. */}
      <PreviewSection
        title="Select"
        description="Choose one option from a list. The open list is drawn by the device."
      >
        <h3 className="mt-6 text-sm font-semibold text-foreground">States</h3>
        <div className="mt-3 grid max-w-md gap-6">
          <Select
            label="Plan"
            placeholder="Choose a plan"
            helperText="You can change your plan at any time."
          >
            <option value="basic">Basic</option>
            <option value="standard">Standard</option>
            <option value="premium">Premium</option>
          </Select>

          <Select
            label="Payment method"
            placeholder="Choose a payment method"
            required
          >
            <option value="card">Card</option>
            <option value="mobile-money">Mobile money</option>
            <option value="bank-transfer">Bank transfer</option>
          </Select>

          <Select
            label="Plan"
            placeholder="Choose a plan"
            required
            error="Choose a plan."
          >
            <option value="basic">Basic</option>
            <option value="standard">Standard</option>
            <option value="premium">Premium</option>
          </Select>

          <Select
            label="Billing period"
            defaultValue="monthly"
            helperText="Set by your organisation."
            disabled
          >
            <option value="monthly">Monthly</option>
            <option value="yearly">Yearly</option>
          </Select>
        </div>

        <h3 className="mt-6 text-sm font-semibold text-foreground">
          Option groups
        </h3>
        <div className="mt-3 max-w-md">
          <Select label="Delivery time" placeholder="Choose a time">
            <optgroup label="Today">
              <option value="today-afternoon">Afternoon (12:00 to 17:00)</option>
              <option value="today-evening">Evening (17:00 to 21:00)</option>
            </optgroup>
            <optgroup label="Tomorrow">
              <option value="tomorrow-morning">Morning (08:00 to 12:00)</option>
              <option value="tomorrow-afternoon">
                Afternoon (12:00 to 17:00)
              </option>
            </optgroup>
          </Select>
        </div>

        <h3 className="mt-6 text-sm font-semibold text-foreground">
          On a white surface
        </h3>
        <div className="mt-3 max-w-md rounded-xl border border-border bg-surface p-6">
          <Select
            label="Plan"
            placeholder="Choose a plan"
            helperText="You can change your plan at any time."
          >
            <option value="basic">Basic</option>
            <option value="standard">Standard</option>
            <option value="premium">Premium</option>
          </Select>
        </div>
      </PreviewSection>

      {/* Placeholder content (preview only): sample labels and messages. */}
      <PreviewSection
        id="checkbox"
        title="Checkbox"
        description="A single yes/no choice. The whole row is clickable."
      >
        <h3 className="mt-6 text-sm font-semibold text-foreground">States</h3>
        <div className="mt-3 grid max-w-md gap-2">
          <Checkbox label="Remember me" />
          <Checkbox
            label="Email me product news"
            description="Once a month. Unsubscribe anytime."
            defaultChecked
          />
          <Checkbox
            label={
              <>
                I accept the{" "}
                {/* Placeholder link (preview only): points at this section. */}
                <a href="#checkbox" className="underline">
                  terms of service
                </a>
              </>
            }
            required
          />
          <Checkbox
            label="I accept the terms of service"
            required
            error="You must accept the terms to continue."
          />
          <Checkbox label="Disabled, not checked" disabled />
          <Checkbox label="Disabled, checked" defaultChecked disabled />
        </div>

        <h3 className="mt-6 text-sm font-semibold text-foreground">
          On a white surface
        </h3>
        <div className="mt-3 max-w-md rounded-xl border border-border bg-surface p-6">
          <Checkbox
            label="Email me product news"
            description="Once a month. Unsubscribe anytime."
          />
        </div>
      </PreviewSection>

      {/* Placeholder content (preview only): sample labels, options and messages. */}
      <PreviewSection
        title="Radio"
        description="Pick one option from a short list. Arrow keys move between options."
      >
        <h3 className="mt-6 text-sm font-semibold text-foreground">States</h3>
        {/* Each group has its own name, so choosing in one group doesn't clear another. */}
        <div className="mt-3 grid max-w-md gap-8">
          <RadioGroup
            legend="Delivery speed"
            name="preview-delivery"
            options={deliveryOptions}
            defaultValue="express"
            helperText="Prices include tax."
          />
          <RadioGroup
            legend="Account type"
            name="preview-account"
            options={accountTypeOptions}
            required
          />
          <RadioGroup
            legend="Account type"
            name="preview-account-error"
            options={accountTypeOptions}
            required
            error="Choose an account type."
          />
          <RadioGroup
            legend="Pickup point"
            name="preview-pickup"
            options={pickupOptions}
          />
          <RadioGroup
            legend="Payment schedule"
            name="preview-payment"
            options={paymentScheduleOptions}
            defaultValue="monthly"
            disabled
          />
        </div>

        <h3 className="mt-6 text-sm font-semibold text-foreground">
          On a white surface
        </h3>
        <div className="mt-3 max-w-md rounded-xl border border-border bg-surface p-6">
          <RadioGroup
            legend="Delivery speed"
            name="preview-delivery-surface"
            options={deliveryOptions}
            defaultValue="express"
            helperText="Prices include tax."
          />
        </div>
      </PreviewSection>

      {/* Placeholder content (preview only): sample setting names and descriptions. */}
      <PreviewSection
        title="Switch"
        description="An on/off setting that applies straight away. Space toggles it."
      >
        <h3 className="mt-6 text-sm font-semibold text-foreground">States</h3>
        <div className="mt-3 grid max-w-md gap-2">
          <Switch label="Email notifications" />
          <Switch
            label="Show prices with tax"
            description="Applies to every product page."
            defaultChecked
          />
          <Switch label="Send me a WhatsApp message when a seller replies to my question about an order" />
          <Switch label="Disabled, off" disabled />
          <Switch label="Disabled, on" defaultChecked disabled />
        </div>

        <h3 className="mt-6 text-sm font-semibold text-foreground">
          Settings on a white surface
        </h3>
        {/* divide-y draws a line between rows. py-2 on each row keeps descriptions off the lines (layout only). */}
        <div className="mt-3 max-w-md divide-y divide-border rounded-xl border border-border bg-surface px-6 py-2">
          <Switch
            className="py-2"
            label="Order updates"
            description="Delivery and payment messages."
            defaultChecked
          />
          <Switch className="py-2" label="Price drop alerts" />
          <Switch
            className="py-2"
            label="Newsletter"
            description="Once a month."
          />
        </div>
      </PreviewSection>

      {/* Placeholder content (preview only): sample labels and orders. */}
      <PreviewSection
        title="Badge"
        description="A short status label. Not clickable. The words carry the meaning, not only the colour."
      >
        <h3 className="mt-6 text-sm font-semibold text-foreground">Variants</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {badgeExamples.map((example) => (
            <Badge key={example.variant} variant={example.variant}>
              {example.label}
            </Badge>
          ))}
        </div>

        <h3 className="mt-6 text-sm font-semibold text-foreground">
          In an order list
        </h3>
        <ul className="mt-3 grid max-w-md gap-3">
          {sampleOrders.map((order) => (
            <li key={order.number} className="flex items-center justify-between">
              <span className="text-base text-foreground">
                Order {order.number}
              </span>
              <Badge variant={order.variant}>{order.status}</Badge>
            </li>
          ))}
        </ul>

        <h3 className="mt-6 text-sm font-semibold text-foreground">
          On a white surface
        </h3>
        <div className="mt-3 flex max-w-md flex-wrap gap-2 rounded-xl border border-border bg-surface p-6">
          {badgeExamples.map((example) => (
            <Badge key={example.variant} variant={example.variant}>
              {example.label}
            </Badge>
          ))}
        </div>
      </PreviewSection>

      {/* Placeholder content (preview only): sample names and photos. */}
      <PreviewSection
        title="Avatar"
        description="A photo, or initials when there is no photo or it fails to load."
      >
        <h3 className="mt-6 text-sm font-semibold text-foreground">
          Sizes with a photo
        </h3>
        <div className="mt-3 flex flex-wrap items-center gap-4">
          {avatarSizes.map((size) => (
            <Avatar
              key={size}
              name="Ama Mensah"
              src={placeholderPhoto}
              size={size}
            />
          ))}
        </div>

        <h3 className="mt-6 text-sm font-semibold text-foreground">
          Sizes with initials
        </h3>
        <div className="mt-3 flex flex-wrap items-center gap-4">
          {avatarSizes.map((size) => (
            <Avatar key={size} name="Ama Mensah" size={size} />
          ))}
        </div>

        <h3 className="mt-6 text-sm font-semibold text-foreground">
          Fallbacks
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Three-word name, one-word name, broken photo, empty name.
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-4">
          <Avatar name="Kwame Osei Boateng" size="lg" />
          <Avatar name="Dwadie" size="lg" />
          <Avatar name="Ama Mensah" src={missingPhoto} size="lg" />
          <Avatar name="" size="lg" />
        </div>

        <h3 className="mt-6 text-sm font-semibold text-foreground">
          Next to a name
        </h3>
        {/* decorative: the name is printed beside the avatar, so it isn't read twice. */}
        <div className="mt-3 flex items-center gap-3">
          <Avatar name="Ama Mensah" src={placeholderPhoto} decorative />
          <div>
            <p className="text-base font-medium text-foreground">Ama Mensah</p>
            <p className="text-sm text-muted-foreground">Seller since 2024</p>
          </div>
        </div>

        <h3 className="mt-6 text-sm font-semibold text-foreground">
          On a white surface
        </h3>
        <div className="mt-3 flex max-w-md flex-wrap items-center gap-4 rounded-xl border border-border bg-surface p-6">
          <Avatar name="Ama Mensah" src={placeholderPhoto} size="lg" />
          <Avatar name="Ama Mensah" size="lg" />
          <Avatar name="" size="lg" />
        </div>
      </PreviewSection>

      {/* Placeholder content (preview only): sample loading labels. */}
      <PreviewSection
        title="Spinner"
        description="Shows that something is loading. Screen readers hear the label."
      >
        <h3 className="mt-6 text-sm font-semibold text-foreground">Sizes</h3>
        <div className="mt-3 flex flex-wrap items-center gap-6">
          {spinnerSizes.map((size) => (
            <Spinner key={size} size={size} />
          ))}
        </div>

        <h3 className="mt-6 text-sm font-semibold text-foreground">
          With a visible label
        </h3>
        <div className="mt-3">
          <Spinner size="sm" label="Loading orders…" showLabel />
        </div>

        <h3 className="mt-6 text-sm font-semibold text-foreground">
          Following the text colour
        </h3>
        {/* inheritColour: the panel's white text makes the spinner white. */}
        <div className="mt-3 inline-flex items-center gap-3 rounded-control bg-primary px-5 py-3 text-sm font-semibold text-surface">
          <Spinner size="sm" inheritColour decorative />
          Saving…
        </div>

        <h3 className="mt-6 text-sm font-semibold text-foreground">
          Centred in a white card
        </h3>
        <div className="mt-3 flex h-40 max-w-md items-center justify-center rounded-xl border border-border bg-surface">
          <Spinner size="lg" label="Loading messages" />
        </div>
      </PreviewSection>

      {/* Placeholder content (preview only): sample loading layouts. */}
      <PreviewSection
        title="Skeleton"
        description="Grey shapes that show where content is loading. Hidden from screen readers."
      >
        <h3 className="mt-6 text-sm font-semibold text-foreground">Text</h3>
        <div className="mt-3 grid max-w-md gap-6">
          <Skeleton />
          <Skeleton lines={3} />
        </div>

        <h3 className="mt-6 text-sm font-semibold text-foreground">
          List item
        </h3>
        {/* size-10 matches a md Avatar; w-1/2 makes the two lines shorter. */}
        <div className="mt-3 flex max-w-md items-center gap-3">
          <Skeleton shape="circle" className="size-10" />
          <Skeleton lines={2} className="w-1/2" />
        </div>

        <h3 className="mt-6 text-sm font-semibold text-foreground">
          Product card
        </h3>
        <div className="mt-3 max-w-xs">
          <Skeleton shape="rect" className="h-40 w-full" />
          <Skeleton lines={2} className="mt-3" />
        </div>

        <h3 className="mt-6 text-sm font-semibold text-foreground">
          Loading area on a white surface
        </h3>
        {/* The page announces loading once for the whole area (SK4):
            aria-busy while loading, plus one hidden status message. */}
        <div
          aria-busy="true"
          className="mt-3 grid max-w-md gap-4 rounded-xl border border-border bg-surface p-6"
        >
          <span role="status" className="sr-only">
            Loading products
          </span>
          <div className="flex items-center gap-3">
            <Skeleton shape="circle" className="size-10" />
            <Skeleton lines={2} className="w-1/2" />
          </div>
          <Skeleton shape="rect" className="h-32 w-full" />
          <Skeleton lines={3} />
        </div>
      </PreviewSection>

      {/* Placeholder content (preview only): the examples live in DropdownPreview.tsx,
          a Client Component, because action rows need functions (DDT6). */}
      <PreviewSection
        id="dropdown"
        title="Dropdown"
        description="A button that opens a short list of actions. Arrow keys, Home and End move between rows; typing a letter jumps to a row. Esc, Tab or a click outside closes it."
      >
        <DropdownPreview />
      </PreviewSection>

      {/* Placeholder content (preview only): the examples live in ModalPreview.tsx,
          a Client Component, because each modal needs open/close state (MOT7). */}
      <PreviewSection
        id="modal"
        title="Modal"
        description="A dialog over the page. Esc, ✕ or a click on the dark area closes it; focus stays inside while it's open."
      >
        <ModalPreview />
      </PreviewSection>

      {/* Placeholder content (preview only): sample empty lists, a placeholder
          link (#) and a "Clear search" button that does nothing (EST5). */}
      <PreviewSection
        id="empty-state"
        title="EmptyState"
        description="Shown where a list has nothing in it yet. Explains the area and offers one next step."
      >
        <h3 className="mt-6 text-sm font-semibold text-foreground">
          On the page background
        </h3>
        <div className="mt-3 grid gap-6 lg:grid-cols-3">
          <EmptyState
            icon={<ShoppingBag />}
            title="No orders yet"
            description="When buyers order from your shop, their orders will appear here."
            action={<ButtonLink href="#">Browse products</ButtonLink>}
          />
          {/* No onClick: this page is a Server Component, so it can't pass one. */}
          <EmptyState
            icon={<SearchX />}
            title="No results for “jollof rice”"
            description="Check the spelling, or try a shorter search."
            action={<Button variant="outline">Clear search</Button>}
          />
          {/* No action, and an h3 heading to show the headingLevel option. */}
          <EmptyState
            icon={<Inbox />}
            title="No messages yet"
            description="Messages from buyers and sellers will appear here."
            headingLevel={3}
          />
        </div>

        <h3 className="mt-6 text-sm font-semibold text-foreground">
          Inside a white card
        </h3>
        <div className="mt-3 max-w-xl rounded-2xl border border-border bg-surface">
          <EmptyState
            icon={<ShoppingBag />}
            title="No orders yet"
            description="When buyers order from your shop, their orders will appear here."
            action={<ButtonLink href="#">Browse products</ButtonLink>}
          />
        </div>
      </PreviewSection>

      {/* Placeholder content (preview only): fixed examples with links back to this page (PGT6). */}
      <PreviewSection
        id="pagination"
        title="Pagination"
        description="Links between pages of a long list. Below 640px it shows Previous, “Page 3 of 20” and Next."
      >
        {paginationExamples.map((example) => (
          <div key={example.caption}>
            <h3 className="mt-6 text-sm font-semibold text-foreground">
              {example.caption}
            </h3>
            <Pagination
              currentPage={example.currentPage}
              totalPages={example.totalPages}
              getPageHref={previewPageHref}
              label={`Pagination example: ${example.caption}`}
              className="mt-3"
            />
          </div>
        ))}
      </PreviewSection>

      {/* Placeholder content (preview only): sample trails with placeholder links (#) (BCT5). */}
      <PreviewSection
        id="breadcrumbs"
        title="Breadcrumbs"
        description="Shows where a page sits in the site, with links back to each level above it."
      >
        <h3 className="mt-6 text-sm font-semibold text-foreground">
          Product page
        </h3>
        <Breadcrumbs
          label="Breadcrumb example: product page"
          items={[
            { label: "Home", href: "#" },
            { label: "Electronics", href: "#" },
            { label: "Phones", href: "#" },
          ]}
          current="Samsung Galaxy A15"
          className="mt-3"
        />

        <h3 className="mt-6 text-sm font-semibold text-foreground">
          Short account trail
        </h3>
        <Breadcrumbs
          label="Breadcrumb example: account"
          items={[
            { label: "Home", href: "#" },
            { label: "My account", href: "#" },
          ]}
          current="Orders"
          className="mt-3"
        />

        <h3 className="mt-6 text-sm font-semibold text-foreground">
          Long trail in a 360px-wide box
        </h3>
        {/* The dashed box is preview only: it shows the 360px width. */}
        <div className="mt-3 max-w-90 border border-dashed border-input p-2">
          <Breadcrumbs
            label="Breadcrumb example: long trail"
            items={[
              { label: "Home", href: "#" },
              { label: "Home & garden", href: "#" },
              { label: "Kitchen & dining", href: "#" },
              { label: "Cookware", href: "#" },
            ]}
            current="Non-stick frying pan set, 3 pieces, 20/24/28cm"
          />
        </div>

        <h3 className="mt-6 text-sm font-semibold text-foreground">
          Only the current page (nothing appears)
        </h3>
        <Breadcrumbs items={[]} current="Home" className="mt-3" />
      </PreviewSection>

      {/* Placeholder content (preview only): sample section titles, a placeholder
          link (#) and a "New listing" button that does nothing (SHT5). */}
      <PreviewSection
        id="section-heading"
        title="SectionHeading"
        description="The title block at the top of a page section, with an optional description and action."
      >
        <h3 className="mt-6 text-sm font-semibold text-foreground">
          With description and action, naming its section
        </h3>
        {/* aria-labelledby names this section after its heading (SH6). */}
        <section aria-labelledby="popular-near-you" className="mt-3">
          <SectionHeading
            headingId="popular-near-you"
            title="Popular near you"
            description="Fresh listings from sellers in Accra, updated every hour."
            action={
              <ButtonLink href="#" variant="ghost">
                See all
              </ButtonLink>
            }
          />
        </section>

        <h3 className="mt-6 text-sm font-semibold text-foreground">
          As the page title (h1), no description
        </h3>
        {/* A second h1 on this dev-only page, to show the option (SHT5). */}
        <SectionHeading
          headingLevel={1}
          title="My listings"
          action={<Button>New listing</Button>}
          className="mt-3"
        />

        <h3 className="mt-6 text-sm font-semibold text-foreground">
          Heading only
        </h3>
        <SectionHeading title="Recently viewed" className="mt-3" />

        <h3 className="mt-6 text-sm font-semibold text-foreground">
          Long text (h3)
        </h3>
        <SectionHeading
          headingLevel={3}
          title="Hand-picked kitchen essentials from trusted sellers across Ghana"
          description="Pots, pans, blenders and storage, checked for quality and delivered to your door or ready for pickup at a nearby agent within two working days."
          action={
            <ButtonLink href="#" variant="outline">
              Browse kitchen
            </ButtonLink>
          }
          className="mt-3"
        />
      </PreviewSection>

      {/* Placeholder (preview only): the wordmark is a placeholder until the official
          logo file is supplied (LG2). Every example links to the homepage (LGT6). */}
      <PreviewSection
        id="logo"
        title="Logo"
        description="The Dwadie wordmark, linking to the homepage. About 100px wide below 1024px and 120px from 1024px."
      >
        <h3 className="mt-6 text-sm font-semibold text-foreground">
          Green, responsive size
        </h3>
        <div className="mt-3 rounded-xl border border-border bg-surface px-6 py-4">
          <Logo />
        </div>

        <h3 className="mt-6 text-sm font-semibold text-foreground">
          Green, fixed small size
        </h3>
        <div className="mt-3 rounded-xl border border-border bg-surface px-6 py-4">
          <Logo size="sm" />
        </div>

        <h3 className="mt-6 text-sm font-semibold text-foreground">
          White, on dark green
        </h3>
        <div className="mt-3 rounded-xl bg-primary px-6 py-4">
          <Logo colour="white" />
        </div>
      </PreviewSection>

      {/* Placeholder (preview only): the four pages don't exist yet, so the links
          show "page not found" (NL1). Both examples are "Main" navigation areas;
          the real site only ever shows one (NLT6). */}
      <PreviewSection
        id="desktop-nav-links"
        title="Desktop navigation links"
        description="The main links in the desktop navbar. The link for the current area is green and underlined."
      >
        <h3 className="mt-6 text-sm font-semibold text-foreground">
          On this page (no area highlighted)
        </h3>
        <div className="mt-3 rounded-xl border border-border bg-surface px-6 py-4">
          <DesktopNavLinks />
        </div>

        <h3 className="mt-6 text-sm font-semibold text-foreground">
          As if on /businesses
        </h3>
        <div className="mt-3 rounded-xl border border-border bg-surface px-6 py-4">
          <DesktopNavLinks currentPath="/businesses" />
        </div>
      </PreviewSection>

      {/* Placeholder (preview only): /sign-in and /sign-up don't exist yet,
          so the links show "page not found" (NA2). */}
      <PreviewSection
        id="auth-actions"
        title="Auth actions"
        description="Sign in and Start selling. A row in the desktop navbar; stacked, main action on top, in the mobile menu."
      >
        <h3 className="mt-6 text-sm font-semibold text-foreground">
          Row (desktop navbar)
        </h3>
        <div className="mt-3 rounded-xl border border-border bg-surface px-6 py-4">
          <AuthActions />
        </div>

        <h3 className="mt-6 text-sm font-semibold text-foreground">
          Stacked, in a 360px-wide box (mobile menu)
        </h3>
        <div className="mt-3 max-w-90 rounded-xl border border-border bg-surface p-4">
          <AuthActions layout="stacked" />
        </div>
      </PreviewSection>

      {/* Placeholder (preview only): the bar isn't on any real page yet (DN6).
          Inside this column it's narrower than on the real site (DNT5). */}
      <PreviewSection
        id="desktop-navbar"
        title="Desktop navbar"
        description="Logo, main links and account actions. Only appears from 1024px wide; below that the mobile navbar takes over."
      >
        <div className="mt-6 overflow-hidden rounded-xl border border-border">
          <DesktopNavbar />
        </div>
      </PreviewSection>

      {/* Placeholder (preview only): the example lives in MobileMenuButtonPreview.tsx,
          a Client Component that holds the open/closed state, as the navbar will (MBT5). */}
      <PreviewSection
        id="mobile-menu-button"
        title="Mobile menu button"
        description="Opens and closes the mobile menu. Shows ☰ when closed and ✕ when open."
      >
        <MobileMenuButtonPreview />
      </PreviewSection>

      {/* Placeholder (preview only): the examples live in MobileNavPanelPreview.tsx,
          inside a phone frame. On the real site the panel fills the screen under
          the mobile header (3.7) (MPT8). */}
      <PreviewSection
        id="mobile-nav-panel"
        title="Mobile navigation panel"
        description="The menu under the mobile header. Closes with ✕, Esc, tapping a link, or Tabbing past the last button."
      >
        <MobileNavPanelPreview />
      </PreviewSection>

      {/* Placeholder (preview only): the bar isn't on any real page yet (MN6).
          The tall block below it only exists so you can see the bar stick (MNT5). */}
      <PreviewSection
        id="mobile-navbar"
        title="Mobile navbar"
        description="Logo and menu button. Only appears below 1024px wide: narrow the window. Scroll until the bar reaches the top of the screen before opening the menu (on the real site it's always there)."
      >
        <div className="mt-6">
          <MobileNavbar />
          <div className="flex h-150 items-center justify-center border border-t-0 border-dashed border-input bg-muted/40 p-6 text-center text-sm text-muted-foreground">
            Placeholder page content (preview only). Scroll down: the bar above
            stays at the top of the screen until this block has passed.
          </div>
        </div>
      </PreviewSection>

      {/* Shown on the page's own #F7F8F2 background, the colour the hero (3.13) will use. */}
      <PreviewSection
        id="hero-badge"
        title="Hero badge"
        description="A label above the hero heading. No hover or click: it isn't a link or a button."
      >
        <HeroBadge className="mt-6" />
      </PreviewSection>

      {/* HeroHeading is an <h1>, so this preview page has more than one (its own title too).
          That only affects this dev page, which returns 404 in production. On the real
          landing page, HeroHeading is the only <h1> (HHT4). */}
      <PreviewSection
        id="hero-heading"
        title="Hero heading"
        description="The landing page's main heading. Resize the window: 36px on mobile, 48px from 768px, 60px from 1024px."
      >
        <HeroHeading className="mt-6" />
      </PreviewSection>

      <PreviewSection
        id="hero-description"
        title="Hero description"
        description="The paragraph under the hero heading. 16px below 768px wide, 18px from 768px."
      >
        <HeroDescription className="mt-6" />
      </PreviewSection>

      <PreviewSection
        id="hero-actions"
        title="Hero actions"
        description="Stacked and full width below 640px, side by side from 640px. Placeholder addresses: the pages don't exist yet, so both show page not found."
      >
        <HeroActions className="mt-6" />
      </PreviewSection>

      {/* Preview only: max-w-146 (584px) is the planned desktop column width (3.13),
          so it looks as it will on desktop; on phones it fills the width. */}
      <PreviewSection
        id="hero-visual"
        title="Hero visual"
        description="Placeholder photo until a licensed one is supplied. The storefront card uses invented sample data."
      >
        <div className="mt-6 max-w-146">
          <HeroVisual />
        </div>
      </PreviewSection>

      {/* Preview only: the hero sits inside this page's own side padding, so
          its columns are a little narrower than on the real home page (about
          552px instead of 584px at 1280px wide). The border shows the hero's
          edges, because this page has the same #F7F8F2 background. */}
      <PreviewSection
        id="hero-section"
        title="Hero section"
        description="The whole hero. Two columns from 1024px wide; below that, text above the picture. Columns are a little narrower here than on the real home page, because of this page's own padding."
      >
        <div className="mt-6 overflow-hidden rounded-xl border border-border">
          <HeroSection />
        </div>
      </PreviewSection>

      {/* Preview only: a simple wrapping row. The real row, with scrolling on
          phones, is the category list (3.15). The picture and the
          /categories/... addresses are placeholders (CC4, CC7). */}
      <PreviewSection
        id="category-card"
        title="Category card"
        description="Placeholder picture until licensed photos are supplied. Hover a card to zoom its photo. The category pages don't exist yet, so the links show page not found."
      >
        <div className="mt-6 flex flex-wrap gap-6">
          <CategoryCard
            name="Fashion"
            href="/categories/fashion"
            imageSrc="/placeholders/category-photo.svg"
          />
          <CategoryCard
            name="Beauty"
            href="/categories/beauty"
            imageSrc="/placeholders/category-photo.svg"
          />
          <CategoryCard
            name="Electronics"
            href="/categories/electronics"
            imageSrc="/placeholders/category-photo.svg"
          />
          <CategoryCard
            name="Groceries"
            href="/categories/groceries"
            imageSrc="/placeholders/category-photo.svg"
          />
          {/* A long name, to show it wrapping onto two lines. */}
          <CategoryCard
            name="Health & Wellness"
            href="/categories/health-wellness"
            imageSrc="/placeholders/category-photo.svg"
          />
        </div>
      </PreviewSection>

      {/* Preview only. Like on the real page, the list sits directly inside a
          PageContainer (this page's), so its edge-to-edge row reaches the same
          edges it will on the home page (CLT6). */}
      <PreviewSection
        id="category-list"
        title="Category list"
        description="Narrow the window to see the row scroll sideways inside itself; at 1280px and wider all 8 fit. Sample categories, placeholder pictures and placeholder addresses."
      >
        <CategoryList categories={sampleCategories} className="mt-6" />
      </PreviewSection>

      {/* Preview only: each card is 288px wide (w-72), about its width in the
          desktop grid (3.17). Cards in the same row stretch to equal heights,
          so the "Visit store" buttons line up beside the long name. */}
      <PreviewSection
        id="business-card"
        title="Business card"
        description="Sample businesses, placeholder covers and placeholder addresses. Hover a card: the cover zooms and Visit store fills. Only Ama's Kitchen is verified."
      >
        <div className="mt-6 flex flex-wrap gap-5">
          {sampleBusinesses.map((business) => (
            <BusinessCard
              key={business.href}
              business={business}
              className="w-72"
            />
          ))}
        </div>
      </PreviewSection>

      {/* Preview only. Like on the real page, the grid sits directly inside a
          PageContainer (this page's), so from 1280px the cards are their
          real 289px. */}
      <PreviewSection
        id="featured-business-grid"
        title="Featured business grid"
        description="Resize the window: 1 column below 640px, 2 from 640px, 4 from 1024px. Sample businesses, placeholder covers and placeholder addresses."
      >
        <FeaturedBusinessGrid businesses={sampleBusinesses} className="mt-6" />
      </PreviewSection>

      <PreviewSection
        id="feature-item"
        title="Feature item"
        description="A 24px outline icon in a 44px soft-green box, with a 16px heading and 14px description beside it."
      >
        <div className="mt-6 max-w-lg space-y-6">
          <FeatureItem
            icon={Store}
            title="Your own storefront"
            description="Show your products, prices and photos on one page that's easy to share."
          />
          <FeatureItem
            icon={MessageCircle}
            title="Orders straight to WhatsApp"
            description="Customers send their order to your WhatsApp, so you talk to them directly."
          />
        </div>
      </PreviewSection>

      {/* Full-width sections are shown in a bordered box, like the hero. */}
      <PreviewSection
        id="platform-benefits-section"
        title="Platform benefits section"
        description="Photo and four feature items: two columns from 1024px, stacked below. Placeholder photo and placeholder copy."
      >
        <div className="mt-6 overflow-hidden rounded-xl border border-border">
          <PlatformBenefitsSection />
        </div>
      </PreviewSection>

      <PreviewSection
        id="step-card"
        title="Step card"
        description="Lime number circle, 20px heading, 15px description, 24px padding. Screen readers hear 'Step 1:' before the heading."
      >
        <div className="mt-6 max-w-sm">
          <StepCard
            stepNumber={1}
            title="Create your account"
            description="Sign up for free and give your business a name, a category and a location."
          />
        </div>
      </PreviewSection>

      <PreviewSection
        id="how-it-works-section"
        title="How-it-works section"
        description="Three steps: three columns from 1024px, one under another below. Placeholder copy."
      >
        <div className="mt-6 overflow-hidden rounded-xl border border-border">
          <HowItWorksSection />
        </div>
      </PreviewSection>

      <PreviewSection
        id="recommended-plan-badge"
        title="Recommended plan badge"
        description="Lime pill with 12px semibold green text. The pricing card places it on its top edge."
      >
        <RecommendedPlanBadge className="mt-6" />
      </PreviewSection>

      {/* pt-3 leaves room for the badge's top half, as the pricing grid does. */}
      <PreviewSection
        id="pricing-card"
        title="Pricing card"
        description="The recommended plan: badge on the top edge, green outline, solid button. Mock pricing."
      >
        <div className="mt-6 max-w-sm pt-3">
          {samplePricingPlans
            .filter((plan) => plan.recommended === true)
            .map((plan) => (
              <PricingCard key={plan.name} plan={plan} />
            ))}
        </div>
      </PreviewSection>

      <PreviewSection
        id="pricing-grid"
        title="Pricing grid"
        description="Three columns from 1024px; one centred column below. Feature lists and buttons line up across cards. Mock pricing."
      >
        <PricingGrid plans={samplePricingPlans} className="mt-6" />
      </PreviewSection>

      {/* A single item, in a white box like the group gives it. */}
      <PreviewSection
        id="faq-item"
        title="FAQ item"
        description="Click, or press Enter or Space, to open and close. The chevron turns over."
      >
        <div className="mt-6 max-w-200 rounded-2xl border border-border bg-surface px-6">
          <FaqItem
            question="What is Dwadie?"
            answer="Dwadie gives your business its own online storefront. Customers browse your products and send their orders straight to your WhatsApp."
          />
        </div>
      </PreviewSection>

      <PreviewSection
        id="faq-group"
        title="FAQ group"
        description="At most 800px wide, centred. Each question opens on its own; several can be open at once. Placeholder copy."
      >
        <FaqGroup items={sampleFaqs} className="mt-6" />
      </PreviewSection>

      <PreviewSection
        id="final-cta-section"
        title="Final call-to-action section"
        description="Dark green panel: 32px padding on phones and tablets, 64px from 1024px. Placeholder copy."
      >
        <div className="mt-6 overflow-hidden rounded-xl border border-border">
          <FinalCtaSection />
        </div>
      </PreviewSection>

      {/* The footer parts are shown on the footer's dark green. */}
      <PreviewSection
        id="footer-brand"
        title="Footer brand block"
        description="White logo and a muted light-green description, at most 280px wide. Placeholder copy."
      >
        <div className="mt-6 rounded-xl bg-primary p-8">
          <FooterBrand />
        </div>
      </PreviewSection>

      <PreviewSection
        id="footer-link-group"
        title="Footer link group"
        description="14px heading and links, 12px apart. Hover: white and underlined. Placeholder addresses."
      >
        <div className="mt-6 rounded-xl bg-primary p-8">
          <FooterLinkGroup title="Legal" links={legalLinks} />
        </div>
      </PreviewSection>

      {/* Preview only: "#" addresses go nowhere. On the real footer the list
          is empty until Dwadie's official accounts exist, so nothing shows. */}
      <PreviewSection
        id="footer-social-links"
        title="Footer social links"
        description="40px round targets with outline icons and labels such as 'Dwadie on Instagram'. Preview links go nowhere; the real footer shows none until official accounts exist."
      >
        <div className="mt-6 rounded-xl bg-primary p-8">
          <FooterSocialLinks
            links={[
              { platform: "whatsapp", href: "#" },
              { platform: "instagram", href: "#" },
              { platform: "facebook", href: "#" },
              { platform: "tiktok", href: "#" },
            ]}
          />
        </div>
      </PreviewSection>

      <PreviewSection
        id="footer-copyright"
        title="Footer copyright section"
        description="Faint top line, 13px text, copyright and legal links. Stacked below 640px."
      >
        <div className="mt-6 rounded-xl bg-primary p-8">
          <FooterCopyright links={legalLinks} />
        </div>
      </PreviewSection>

      <PreviewSection
        id="footer"
        title="Footer container"
        description="Four columns from 1024px, two from 640px, stacked below. No social icons yet: there are no official accounts."
      >
        <div className="mt-6 overflow-hidden rounded-xl border border-border">
          <Footer />
        </div>
      </PreviewSection>

      {/* ── Phase 4: Marketplace ─────────────────────────────── */}
      <p className="mt-16 border-t-2 border-primary pt-6 text-2xl font-bold text-foreground">
        Phase 4: Marketplace
      </p>

      <PreviewSection
        id="location-selector"
        title="Location selector"
        description="Map pin, 'Shopping in' and the chosen place, with a chevron. Opens a 240px white panel of 44px rows; the chosen row has a tick. Tab through the rows; Esc closes."
      >
        <div className="mt-6 flex flex-wrap items-start gap-8 rounded-xl border border-border bg-surface p-6">
          <LocationSelector />
          <LocationSelector defaultLocation="Cape Coast" />
        </div>
      </PreviewSection>

      <PreviewSection
        id="marketplace-search"
        title="Marketplace search"
        description="48px grey field with 12px corners, a 20px search icon and a clear button while there is text. Fills the space it is given. Press Enter to search."
      >
        <MarketplaceSearchPreview />
      </PreviewSection>

      <PreviewSection
        id="search-suggestions"
        title="Search suggestions"
        description="White panel under the search field, 12px corners, products and businesses in two groups of 48px rows. Arrow keys move the highlight, Enter chooses, Esc closes. Sample data."
      >
        <SearchSuggestionsPreview />
      </PreviewSection>

      <PreviewSection
        id="cart-icon"
        title="Cart icon"
        description="24px shopping bag in a 44px tap area, with an 18px dark green count. No count when the cart is empty; 99+ above 99. Links to /cart, which doesn't exist yet."
      >
        <div className="mt-6 flex flex-wrap items-start gap-8 rounded-xl border border-border bg-surface p-6">
          {[0, 1, 3, 12, 150].map((count) => (
            <div key={count} className="flex flex-col items-center gap-2">
              <CartIcon count={count} />
              <span className="text-xs text-muted-foreground">Count {count}</span>
            </div>
          ))}
        </div>
      </PreviewSection>

      <PreviewSection
        id="customer-account-button"
        title="Customer account button"
        description="44px round button with a 40px avatar: a person icon when signed out, initials or a photo when signed in. Opens the account menu, lined up with its right edge. Placeholder addresses."
      >
        <CustomerAccountButtonPreview />
      </PreviewSection>

      <PreviewSection
        id="marketplace-header"
        title="Marketplace header"
        description="White header combining the logo, location, search with suggestions, cart and account. One 76px row from 768px; two rows below that. Resize the window to see both. Not sticky yet."
      >
        {/* No overflow-hidden on these boxes: the suggestions panel has to
            show below the header. The grey strip stands in for the page. */}
        <h3 className="mt-6 text-sm font-semibold text-foreground">
          Signed out, empty cart
        </h3>
        <div className="mt-3 rounded-xl border border-border">
          <MarketplaceHeader />
          <div className="h-16 rounded-b-xl bg-background" />
        </div>

        <h3 className="mt-6 text-sm font-semibold text-foreground">
          Signed in, 3 items, suggestions on (try “o”)
        </h3>
        <div className="mt-3 rounded-xl border border-border">
          <MarketplaceHeader
            cartCount={3}
            customer={{ name: "Ama Mensah" }}
            suggestionSource={sampleSuggestionSource}
          />
          <div className="h-96 rounded-b-xl bg-background" />
        </div>
      </PreviewSection>

      <PreviewSection
        id="category-pill"
        title="Category pill"
        description="36px round-ended button with 14px text: white with a light grey border, or dark green when selected. Taps count within 44px. Announced as pressed or not pressed."
      >
        <CategoryPillPreview />
      </PreviewSection>

      <PreviewSection
        id="marketplace-categories"
        title="Marketplace categories"
        description="A row of category pills, 8px apart, All first. One selected at a time. Scrolls sideways when the pills don't fit; edge to edge on phones."
      >
        <MarketplaceCategoriesPreview />
      </PreviewSection>

      <PreviewSection
        id="promotional-banner"
        title="Promotional banner"
        description="Dark green banner, 240px from 768px and 180px on phones: heading and one line on the left, a photo on the right. Copy from the wireframe; photo from the homepage (R10). Resize the window to see both heights."
      >
        <PromotionalBanner
          title="Discover something local."
          description="Shop Ghanaian businesses."
          imageSrc={sampleProducts.ankaraDress.imageSrc}
          className="mt-6"
        />
      </PreviewSection>

      <PreviewSection
        id="product-image"
        title="Product image"
        description="Square product photo, cropped to fill, lazy-loaded, on pale grey while it loads. The last two show the stand-in: no photo given, and a photo address that fails to load. Photos from the homepage (R10); rounded here only, the card clips the corners in 4.15."
      >
        <ul role="list" className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          {Object.values(sampleProducts).map((product) => (
            <li key={product.name}>
              <ProductImage
                src={product.imageSrc}
                alt={product.name}
                className="rounded-xl"
              />
              <p className="mt-2 text-sm text-muted-foreground">{product.name}</p>
            </li>
          ))}
          <li>
            <ProductImage alt="Woven Basket" className="rounded-xl" />
            <p className="mt-2 text-sm text-muted-foreground">No photo given</p>
          </li>
          <li>
            <ProductImage
              src="/images/landing/missing-photo.jpg"
              alt="Shea Butter"
              className="rounded-xl"
            />
            <p className="mt-2 text-sm text-muted-foreground">Photo fails to load</p>
          </li>
        </ul>
      </PreviewSection>

      <PreviewSection
        id="discount-badge"
        title="Discount badge"
        description="Lime pill at the top left of the product photo, worked out from the two real prices and rounded down. The second row shows cases where nothing must appear. Original prices are sample numbers for this preview only."
      >
        <ul role="list" className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          {discountBadgeExamples.map((example) => (
            <li key={example.label}>
              <ProductImage src={example.imageSrc} alt={example.alt} className="rounded-xl">
                <DiscountBadge
                  originalPrice={example.originalPrice}
                  currentPrice={example.currentPrice}
                />
              </ProductImage>
              <p className="mt-2 text-sm text-muted-foreground">{example.label}</p>
            </li>
          ))}
        </ul>

        <h3 className="mt-8 text-sm font-semibold text-foreground">No badge</h3>
        <ul role="list" className="mt-3 grid grid-cols-2 gap-4 md:grid-cols-4">
          {noDiscountExamples.map((example) => (
            <li key={example.label}>
              <ProductImage src={example.imageSrc} alt={example.alt} className="rounded-xl">
                <DiscountBadge
                  originalPrice={example.originalPrice}
                  currentPrice={example.currentPrice}
                />
              </ProductImage>
              <p className="mt-2 text-sm text-muted-foreground">{example.label}</p>
            </li>
          ))}
        </ul>
      </PreviewSection>

      <PreviewSection
        id="product-price"
        title="Product price"
        description="Current price, 16px semibold on phones and 18px from 768px. The original price shows crossed out only when the discount badge would show, and screen readers hear it as was. Original prices are sample numbers for this preview only."
      >
        <ul
          role="list"
          className="mt-6 max-w-md divide-y divide-border rounded-xl border border-border bg-surface px-6"
        >
          {productPriceExamples.map((example) => (
            <li key={example.label} className="py-4">
              <p className="text-sm text-muted-foreground">{example.label}</p>
              <ProductPrice
                currentPrice={example.currentPrice}
                originalPrice={example.originalPrice}
                className="mt-1"
              />
            </li>
          ))}
        </ul>

        <h3 className="mt-8 text-sm font-semibold text-foreground">
          On a 156px box, the narrowest phone card
        </h3>
        <div className="mt-3 flex flex-wrap gap-4">
          <div className="w-39 rounded-xl border border-border bg-surface p-3">
            <p className="text-sm text-muted-foreground">One line on phones (16px)</p>
            <ProductPrice
              currentPrice={sampleProducts.ankaraDress.price}
              originalPrice={310}
              className="mt-1"
            />
          </div>
          <div className="w-39 rounded-xl border border-border bg-surface p-3">
            <p className="text-sm text-muted-foreground">Drops to the next line</p>
            <ProductPrice currentPrice={2450.5} originalPrice={2999.99} className="mt-1" />
          </div>
        </div>
      </PreviewSection>

      <PreviewSection
        id="product-availability"
        title="Product availability"
        description="12px label worked out from the real stock count: In stock from 6, Only N left from 1 to 5, Out of stock at 0 or below. Nothing shows when stock isn't tracked. The dot is decoration; the words carry the meaning."
      >
        <ul
          role="list"
          className="mt-6 max-w-md divide-y divide-border rounded-xl border border-border bg-surface px-6"
        >
          {productAvailabilityExamples.map((example) => (
            <li key={example.label} className="py-3">
              <p className="text-sm text-muted-foreground">{example.label}</p>
              <ProductAvailability stockCount={example.stockCount} className="mt-1" />
            </li>
          ))}
        </ul>

        <h3 className="mt-8 text-sm font-semibold text-foreground">
          On a 156px box, the narrowest phone card
        </h3>
        <div className="mt-3 w-39 rounded-xl border border-border bg-surface p-3">
          <p className="text-sm text-muted-foreground">Longest label</p>
          <ProductAvailability stockCount={0} className="mt-1" />
        </div>
      </PreviewSection>

      <PreviewSection
        id="add-to-cart-button"
        title="Add to cart button"
        description="40px dark green button with a 44px tap area, as wide as the card: a shopping bag and Add to cart. Screen readers hear the product name too. Grey when out of stock. No real cart yet; 4.27 connects it."
      >
        <AddToCartButtonPreview />
      </PreviewSection>

      <PreviewSection
        id="product-card"
        title="Product card"
        description="White card with 12px corners and a light border: photo with the discount badge, name (at most 2 lines), business, price, availability, and the add to cart button pinned to the bottom so buttons line up. The whole card is a link; the button still adds on its own. Stock counts, the original price and the basket are sample data."
      >
        <ul role="list" className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          {productCardExamples.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} href="#product-card" />
            </li>
          ))}
        </ul>
      </PreviewSection>

      <PreviewSection
        id="product-grid"
        title="Product grid"
        description="2 columns on phones, 3 from 768px, 4 from 1024px and 5 from 1280px, with 16px gaps; cards in a row are the same height. Sample products from lib/sample-marketplace.ts (R5); 6 have no licensed photo yet (R10)."
      >
        <h3 className="mt-6 text-sm font-semibold text-foreground">Full width</h3>
        <ProductGrid products={sampleMarketplaceProducts} className="mt-3" />

        <h3 className="mt-10 text-sm font-semibold text-foreground">
          Beside the 256px filter sidebar (from 1024px)
        </h3>
        <div className="mt-3 lg:flex lg:gap-8">
          {/* Stand-in for the filter sidebar (4.20), so the grid has the width it will really have. */}
          <div
            aria-hidden="true"
            className="hidden w-64 shrink-0 items-center justify-center rounded-xl border border-dashed border-input text-sm text-muted-foreground lg:flex"
          >
            Filter sidebar (4.20)
          </div>
          <ProductGrid
            products={sampleMarketplaceProducts}
            label="Products beside the sidebar"
            className="min-w-0 flex-1"
          />
        </div>

        <h3 className="mt-10 text-sm font-semibold text-foreground">No products</h3>
        <div className="mt-3 rounded-xl border border-border bg-surface">
          <ProductGrid products={[]} emptyHeadingLevel={3} />
        </div>
      </PreviewSection>

      <PreviewSection
        id="filter-checkbox"
        title="Filter checkbox"
        description="18px checkbox, 14px label and an optional matching count, right-aligned. The whole row is clickable: 36px tall with a mouse, 44px on touch screens. Shown on a 256px panel, the filter sidebar's width. Counts are sample numbers."
      >
        <div className="mt-6 w-64 rounded-xl border border-border bg-surface p-4">
          <fieldset>
            <legend className="text-sm font-semibold text-foreground">Category</legend>
            <div className="mt-1">
              {filterCheckboxCategories.map((option) => (
                <FilterCheckbox
                  key={option.label}
                  name="category"
                  value={option.label}
                  label={option.label}
                  count={option.count}
                  defaultChecked={option.defaultChecked}
                  disabled={option.disabled}
                />
              ))}
            </div>
          </fieldset>

          <fieldset className="mt-4">
            <legend className="text-sm font-semibold text-foreground">Business</legend>
            <div className="mt-1">
              {filterCheckboxBusinesses.map((option) => (
                <FilterCheckbox
                  key={option.label}
                  name="business"
                  value={option.label}
                  label={option.label}
                  count={option.count}
                />
              ))}
            </div>
          </fieldset>
        </div>
      </PreviewSection>

      <PreviewSection
        id="price-range-filter"
        title="Price range filter"
        description="Two 44px boxes, Minimum and Maximum, in cedis. The range applies when you press Enter or leave a box; a wrong entry shows a message instead. Shown on a 256px panel, the filter sidebar's width."
      >
        <PriceRangeFilterPreview />
      </PreviewSection>

      <PreviewSection
        id="filter-section"
        title="Filter section"
        description="One filter group: a 14px semibold heading that opens and closes it, a chevron that turns, and a line under each group except the last. Open at first. The second group starts closed here only to show it."
      >
        <div className="mt-6 w-64 rounded-xl border border-border bg-surface px-4">
          <FilterSection title="Availability">
            <FilterCheckbox label="Hide out of stock" count={9} />
          </FilterSection>
          <FilterSection title="Business" defaultOpen={false}>
            {filterCheckboxBusinesses.map((option) => (
              <FilterCheckbox key={option.label} label={option.label} count={option.count} />
            ))}
          </FilterSection>
        </div>
      </PreviewSection>

      <PreviewSection
        id="filter-sidebar"
        title="Filter sidebar"
        description="The marketplace's filters from 1024px: Price, Availability and Business in a 256px white panel. Clear all appears once a filter is on. Counts come from the 10 sample products."
      >
        <FilterSidebarPreview />
      </PreviewSection>

      <PreviewSection
        id="sorting-control"
        title="Sorting control"
        description="A 44px select with Sort by beside it: Recommended, Lowest price, Highest price."
      >
        <SortingControlPreview />
      </PreviewSection>

      <PreviewSection
        id="mobile-filter-sheet"
        title="Mobile filter button and sheet"
        description="Below 1024px the filters live in a sheet that slides up from the bottom. The button shows how many filters are on. Changes apply straight away; the main button says how many products show and closes the sheet."
      >
        <MobileFilterSheetPreview />
      </PreviewSection>

      <PreviewSection
        id="results-summary"
        title="Results summary"
        description="The line under the products heading. Screen readers announce it when it changes."
      >
        <div className="mt-6 space-y-2">
          <ResultsSummary count={10} />
          <ResultsSummary count={1} />
          <ResultsSummary count={4} total={10} />
          <ResultsSummary count={2} total={10} query="kente" />
          <ResultsSummary count={0} total={10} />
        </div>
      </PreviewSection>

      <PreviewSection
        id="mobile-navigation-item"
        title="Mobile navigation item"
        description="One link in the bottom navigation: a 22px icon over an 11px label. The page you are on is dark green with a soft green pill. Counts above 99 show 99+."
      >
        <div className="mt-6 flex max-w-sm rounded-xl border border-border bg-surface py-2">
          <MobileNavigationItem href="#mobile-navigation-item" label="Home" icon={<House />} active />
          <MobileNavigationItem href="#mobile-navigation-item" label="Businesses" icon={<Store />} />
          <MobileNavigationItem href="#mobile-navigation-item" label="Cart" icon={<ShoppingBag />} count={3} />
          <MobileNavigationItem href="#mobile-navigation-item" label="Cart" icon={<ShoppingBag />} count={120} />
        </div>
      </PreviewSection>

      <PreviewSection
        id="mobile-bottom-navigation"
        title="Mobile bottom navigation"
        description="Fixed to the bottom of the screen below 1024px: Home, Businesses, Cart and Account. Here it is held inside a 375px frame so it doesn't cover this page."
      >
        {/* transform makes this frame the box that fixed positioning measures
            from, so the bar sits at the frame's bottom, not the screen's. */}
        <div className="relative mt-6 h-40 max-w-[375px] overflow-hidden rounded-xl border border-border bg-background [transform:translateZ(0)]">
          <MobileBottomNavigation activeItem="home" cartCount={3} />
        </div>
      </PreviewSection>

      <PreviewSection
        id="marketplace-page"
        title="Marketplace page"
        description="Everything above put together, with the 10 sample products. Choosing a category, a location, a search, filters or an order changes the products shown."
      >
        <ButtonLink href="/marketplace" className="mt-6">
          Open the marketplace
        </ButtonLink>
      </PreviewSection>

      {/* ── Phase 5: Authentication ──────────────────────────── */}
      <p className="mt-16 border-t-2 border-primary pt-6 text-2xl font-bold text-foreground">
        Phase 5: Authentication
      </p>

      <PreviewSection
        id="auth-brand-panel"
        title="Auth brand panel"
        description="The left half of the sign in and sign up pages: a photo filling the panel under a dark green fade, the white logo, a frosted New order card, and the headline with lime words at the bottom. Hidden below 1024px, so widen the window to see it. Shown here 480px wide and 600px tall; the photo is the Ankara Dress until a licensed business photo is chosen (R10)."
      >
        <div className="mt-6 w-120 max-w-full overflow-hidden rounded-xl">
          <AuthBrandPanel className="h-150" />
        </div>
        <p className="mt-3 text-sm text-muted-foreground lg:hidden">
          The panel is hidden at this width.
        </p>
      </PreviewSection>

      <PreviewSection
        id="auth-form-container"
        title="Auth form container"
        description="The column that holds every authentication form: at most 420px wide and centred, with no card around it, so the form sits straight on the white page. Shown here on a white strip."
      >
        <div className={authPreviewBackdrop}>
          <AuthFormContainer className="border border-dashed border-border p-4">
            <p className="text-sm text-muted-foreground">The form goes here.</p>
          </AuthFormContainer>
        </div>
      </PreviewSection>

      <PreviewSection
        id="auth-heading"
        title="Auth heading"
        description="The page's h1: 28px on phones, 36px from 1024px, with a 14px grey line under it. Left-aligned on forms, centred on the verification panel."
      >
        <div className="mt-6 max-w-105 space-y-8">
          <AuthHeading title="Welcome back" description="Sign in to manage your business." />
          <AuthHeading
            title="Check your email"
            description="We sent a link to ama@example.com."
            align="center"
          />
        </div>
      </PreviewSection>

      <PreviewSection
        id="auth-mode-switch"
        title="Auth mode switch"
        description="Above the sign in and sign up forms: a rounded grey track with Sign in and Create account. The current page's half is white; the other half links to the other page. Shown for each page."
      >
        <div className="mt-6 max-w-105 space-y-4">
          <AuthModeSwitch current="sign-in" />
          <AuthModeSwitch current="sign-up" />
        </div>
      </PreviewSection>

      <PreviewSection
        id="email-field"
        title="Email field"
        description="The approved Input set up for an email: the email keyboard on phones, filled in by the browser, no automatic capitals. On the auth pages the box is filled soft grey and turns white while typing. Shown empty and with a mistake, on a white strip."
      >
        <div className={`${authPreviewBackdrop} max-w-117 space-y-5`}>
          <EmailField filled />
          <EmailField
            filled
            defaultValue="ama@example"
            error="Enter an email address like name@example.com."
          />
        </div>
      </PreviewSection>

      <PreviewSection
        id="password-field"
        title="Password field and toggle"
        description="48px, the password hidden as dots, and a 44px eye button inside the box at the right. Press the eye to show or hide the password. Shown with a typed password and with a mistake."
      >
        <div className={`${authPreviewBackdrop} max-w-117 space-y-5`}>
          <PasswordField filled autoComplete="current-password" defaultValue="Password123" />
          <PasswordField filled autoComplete="current-password" error="Enter your password." />
        </div>
      </PreviewSection>

      <PreviewSection
        id="password-requirements"
        title="Password requirements"
        description="13px rules under a new password box: grey with an empty circle until met, then dark green with a tick. Shown for nothing typed, for abcdefgh and for Password123."
      >
        <div className="mt-6 flex flex-wrap gap-10">
          <PasswordRequirements password="" />
          <PasswordRequirements password="abcdefgh" />
          <PasswordRequirements password="Password123" />
        </div>
      </PreviewSection>

      <PreviewSection
        id="terms-checkbox"
        title="Terms checkbox"
        description="The approved Checkbox with links to the terms and privacy policy, which open in a new tab. Shown normally and with its error."
      >
        <div className="mt-6 max-w-105 space-y-4">
          <TermsCheckbox />
          <TermsCheckbox error="Agree to the terms and privacy policy to create an account." />
        </div>
      </PreviewSection>

      <PreviewSection
        id="form-error-message"
        title="Form error message"
        description="Shown at the top of a form when the whole form is turned down: soft red, 13px dark red text (5.30:1) and a warning icon. Screen readers read it as soon as it appears."
      >
        <div className="mt-6 max-w-105">
          <FormErrorMessage>
            That email and password don&apos;t match an account. Check them and try again.
          </FormErrorMessage>
        </div>
      </PreviewSection>

      <PreviewSection
        id="auth-submit-button"
        title="Auth submit button"
        description="Full width, 48px, dark green. While sending it shows a spinner and says what is happening; it stays focusable and ignores more presses."
      >
        <div className="mt-6 max-w-105 space-y-3">
          <AuthSubmitButton>Sign in</AuthSubmitButton>
          <AuthSubmitButton isLoading loadingText="Signing in">
            Sign in
          </AuthSubmitButton>
          <AuthSubmitButton disabled>Sign in</AuthSubmitButton>
        </div>
      </PreviewSection>

      <PreviewSection
        id="login-form"
        title="Login form"
        description="Sign in with ama@example.com and Password123 to open the marketplace; any other pair shows the red message. Press Sign in with empty boxes to see the field messages. Nothing is sent anywhere."
      >
        <div className={authPreviewBackdrop}>
          <AuthFormContainer>
            <LoginForm />
          </AuthFormContainer>
        </div>
      </PreviewSection>

      <PreviewSection
        id="registration-form"
        title="Registration form"
        description="Name, email, Ghana phone number, a new password with its requirements, and the terms. taken@example.com shows the red message; any other email opens the Check your email page."
      >
        <div className={authPreviewBackdrop}>
          <AuthFormContainer>
            <RegistrationForm />
          </AuthFormContainer>
        </div>
      </PreviewSection>

      <PreviewSection
        id="verification-panel"
        title="Verification panel"
        description="After signing up: a mail icon, the heading, the address the link went to and a resend button, which waits 30 seconds after each send."
      >
        <div className={authPreviewBackdrop}>
          <AuthFormContainer>
            <VerificationPanel email="ama@example.com" />
          </AuthFormContainer>
        </div>
      </PreviewSection>

      <PreviewSection
        id="forgot-password-form"
        title="Forgot password form"
        description="One email box and Send reset link. Once sent, the form is replaced by a Check your email message that never reveals whether the account exists."
      >
        <div className={authPreviewBackdrop}>
          <AuthFormContainer>
            <ForgotPasswordForm />
          </AuthFormContainer>
        </div>
      </PreviewSection>

      <PreviewSection
        id="reset-password-form"
        title="Reset password form"
        description="The new password with its requirements, the same password again, and Change password. Once saved, it shows Password changed and a Sign in button."
      >
        <div className={authPreviewBackdrop}>
          <AuthFormContainer>
            <ResetPasswordForm />
          </AuthFormContainer>
        </div>
      </PreviewSection>

      <PreviewSection
        id="authentication-layout"
        title="Authentication layout"
        description="The photo brand panel and the form on white side by side from 1024px; below that, a white page with the green logo at the top left. It fills the whole screen, so it is shown on its own pages."
      >
        <ul className="mt-6 flex flex-wrap gap-3">
          {authPreviewPages.map((page) => (
            <li key={page.href}>
              <ButtonLink href={page.href} variant="outline">
                {page.label}
              </ButtonLink>
            </li>
          ))}
        </ul>
      </PreviewSection>
      {/* ── Phase 6: Vendor onboarding ──────────────────────── */}
      <p className="mt-16 border-t-2 border-primary pt-6 text-2xl font-bold text-foreground">
        Phase 6: Vendor onboarding
      </p>

      <PreviewSection
        id="onboarding-header"
        title="Onboarding header"
        description="White, 64px, the green logo on the left and Exit on the right, with a light line under it. No site menu. Shown here inside the preview's width."
      >
        <div className="mt-6 overflow-hidden rounded-xl border border-border">
          <OnboardingHeader />
        </div>
      </PreviewSection>

      <PreviewSection
        id="step-indicator-item"
        title="Step indicator item"
        description="A 32px numbered circle and a 14px label: done (green with a tick), current (green with a pale green ring) and still to come (white with a grey edge)."
      >
        <div className="mt-6 flex flex-wrap gap-8">
          <StepIndicatorItem number={1} label="Business" status="completed" />
          <StepIndicatorItem number={2} label="Contact" status="current" />
          <StepIndicatorItem number={3} label="Branding" status="upcoming" />
        </div>
      </PreviewSection>

      <PreviewSection
        id="step-progress"
        title="Step progress"
        description="From 640px, every step in a row joined by lines that turn green. Below 640px, Step 2 of 4, the step's name and a bar that fills up: narrow the window to see it. Shown on steps 1, 2 and 4."
      >
        <div className={onboardingPanelPreview}>
          <div className="space-y-8">
            <StepProgress labels={onboardingStepLabels} currentIndex={0} />
            <StepProgress labels={onboardingStepLabels} currentIndex={1} />
            <StepProgress labels={onboardingStepLabels} currentIndex={3} />
          </div>
        </div>
      </PreviewSection>

      <PreviewSection
        id="onboarding-text-fields"
        title="Business name, category, region and city"
        description="The approved Input and Select set up for the onboarding: business name with its guidance line, the marketplace's categories, Ghana's 16 regions, and city or town. Two are shown with a mistake."
      >
        <TextFieldsPreview />
      </PreviewSection>

      <PreviewSection
        id="business-description-field"
        title="Business description field"
        description="The approved Textarea, 140px to start, with a 300 character count and a helper line. Optional."
      >
        <DescriptionPreview />
      </PreviewSection>

      <PreviewSection
        id="business-slug-field"
        title="Business slug field"
        description="dwadie.co/ fixed at the start, the store's own part typed after it (lower case, spaces become hyphens), and a 13px line with the whole link. amasfashion is taken, to show the message."
      >
        <SlugPreview />
      </PreviewSection>

      <PreviewSection
        id="country-code-selector"
        title="Country code selector"
        description="The compact code control, GH +233 first and chosen by default. It has no edge of its own: in the onboarding it sits inside the WhatsApp number box."
      >
        <CountryCodePreview />
      </PreviewSection>

      <PreviewSection
        id="whatsapp-number-field"
        title="WhatsApp number field"
        description="The country code and the number in one 48px box, split by a light line, with one focus ring round both. A Ghana number works with or without its first 0. Shown empty and with a mistake."
      >
        <WhatsAppPreview />
      </PreviewSection>

      <PreviewSection
        id="logo-upload"
        title="Logo upload"
        description="A 120px square with a dashed edge. Click it (or Tab to it and press Enter) to choose a PNG, JPG or WebP up to 2 MB; the logo shows inside with its file name and Remove beside it. Nothing is uploaded."
      >
        <LogoUploadPreview />
      </PreviewSection>

      <PreviewSection
        id="cover-upload"
        title="Cover upload"
        description="Full width at 3:1 on pale grey. Choose a picture up to 5 MB; it fills the box, with its file name and Remove under it. Nothing is uploaded."
      >
        <CoverUploadPreview />
      </PreviewSection>

      <PreviewSection
        id="onboarding-navigation"
        title="Onboarding navigation"
        description="Continue alone (the first step), Back and Continue, the last step while creating the store (spinner, Back unavailable), and Continue turned off. On phones the buttons stack, Continue on top."
      >
        <NavigationPreview />
      </PreviewSection>

      <PreviewSection
        id="review-item"
        title="Review item"
        description="A 13px grey label, the value in 16px, and an optional Edit. An empty optional detail says Not added. The last row has no Edit."
      >
        <ReviewItemPreview />
      </PreviewSection>

      <PreviewSection
        id="business-review"
        title="Business review"
        description="A white card of review items in step order. Each Edit goes back to its step. Sample business, with no logo or cover."
      >
        <BusinessReviewPreview />
      </PreviewSection>

      <PreviewSection
        id="completion-panel"
        title="Completion panel"
        description="After Create my store: a green tick, Your store is ready, the store link and a button to the dashboard (which shows page not found until the dashboard exists)."
      >
        <div className={onboardingPanelPreview}>
          <CompletionPanel businessName="Ama's Kitchen" storeLinkText="dwadie.co/amas-kitchen" />
        </div>
      </PreviewSection>

      <PreviewSection
        id="onboarding-state"
        title="Onboarding state"
        description="The whole store setup, run by the onboarding state: try every step here. The values are kept only while this page is open, and creating the store is pretend."
      >
        <div className={onboardingPanelPreview}>
          <OnboardingFlow />
        </div>
      </PreviewSection>

      <PreviewSection
        id="onboarding-layout"
        title="Onboarding layout"
        description="The header across the top and a 680px white panel centred on the cream page. It fills the whole screen, so it is shown on its own page."
      >
        <ButtonLink href="/onboarding" variant="outline" className="mt-6">
          Open the store setup
        </ButtonLink>
      </PreviewSection>
      {/* ── Phase 7: Vendor dashboard ───────────────────────── */}
      <p className="mt-16 border-t-2 border-primary pt-6 text-2xl font-bold text-foreground">
        Phase 7: Vendor dashboard
      </p>

      <PreviewSection
        id="sidebar-brand"
        title="Sidebar brand"
        description="The green wordmark at about 120px wide, with 24px of space around it. It links to the homepage."
      >
        <div className={sidebarPreview}>
          <SidebarBrand />
        </div>
      </PreviewSection>

      <PreviewSection
        id="business-workspace"
        title="Business workspace"
        description="The business's 40px picture (initials until a logo is added), its 14px name and 12px category, in a pale box. A long name ends with dots."
      >
        <div className={sidebarPreview}>
          <div className="space-y-3 py-4">
            <BusinessWorkspace
              storeSlug="preview-store"
              name={sampleBusiness.name}
              category={sampleBusiness.category}
            />
            <BusinessWorkspace
              storeSlug="preview-store"
              name="Auntie Efua's Kitchen and Catering Services"
              category="Food & Drinks"
            />
          </div>
        </div>
      </PreviewSection>

      <PreviewSection
        id="sidebar-navigation-item"
        title="Sidebar navigation item"
        description="44px tall, a 20px icon and a 14px label, 8px corners. The current page is soft green with dark green bold text; the others are grey and turn darker on hover."
      >
        <div className={sidebarPreview}>
          <ul className="flex flex-col gap-1 p-4">
            <li>
              <SidebarNavigationItem label="Overview" href="/dashboard" icon={<House />} selected />
            </li>
            <li>
              <SidebarNavigationItem label="Products" href="/dashboard/products" icon={<Package />} />
            </li>
          </ul>
        </div>
      </PreviewSection>

      <PreviewSection
        id="sidebar-navigation-group"
        title="Sidebar navigation group"
        description="Links stacked 4px apart, with an optional small grey heading. Shown without and with a heading."
      >
        <div className={sidebarPreview}>
          <div className="flex flex-col gap-6 p-4">
            <SidebarNavigationGroup>
              <li>
                <SidebarNavigationItem label="Overview" href="/dashboard" icon={<House />} selected />
              </li>
              <li>
                <SidebarNavigationItem label="Products" href="/dashboard/products" icon={<Package />} />
              </li>
            </SidebarNavigationGroup>
            <SidebarNavigationGroup label="Store">
              <li>
                <SidebarNavigationItem label="Storefront" href="/dashboard/settings/branding" icon={<Store />} />
              </li>
            </SidebarNavigationGroup>
          </div>
        </div>
      </PreviewSection>

      <PreviewSection
        id="sidebar-footer"
        title="Sidebar footer"
        description="Help, Account and Log out under a thin grey line. Log out goes to the sign-in page until real accounts exist."
      >
        <div className={sidebarPreview}>
          <SidebarFooter />
        </div>
      </PreviewSection>

      <PreviewSection
        id="desktop-sidebar"
        title="Desktop sidebar"
        description="248px wide, white, with a grey line on its right, fixed to the left of the screen from 1024px. Shown here as a box; open the dashboard to see it in place."
      >
        <div className={sidebarPreview}>
          <SidebarContent currentPage="overview" />
        </div>
        <ButtonLink href="/dashboard" variant="outline" className="mt-4">
          Open the dashboard
        </ButtonLink>
      </PreviewSection>

      <PreviewSection
        id="mobile-sidebar-drawer"
        title="Mobile sidebar drawer"
        description="Below 1024px the menu button opens the sidebar as a 280px white drawer from the left, over a dark overlay, with a close button. Narrow the window to below 1024px to see the button here."
      >
        <div className="mt-6">
          <MobileSidebarDrawer>
            <SidebarContent currentPage="overview" />
          </MobileSidebarDrawer>
        </div>
      </PreviewSection>

      <PreviewSection
        id="dashboard-page-title"
        title="Dashboard page title"
        description="24px heading on phones and 28px from 640px, with an optional 13px grey line under it."
      >
        <div className={dashboardAreaPreview}>
          <div className="space-y-6">
            <DashboardPageTitle
              title="Overview"
              description="Here's how your business is performing."
            />
            <DashboardPageTitle title="Products" />
          </div>
        </div>
      </PreviewSection>

      <PreviewSection
        id="view-storefront-button"
        title="View storefront button"
        description="40px outlined link with an external-link icon that opens the store in a new tab. Below 640px only the icon shows."
      >
        <div className="mt-6">
          <ViewStorefrontButton href={sampleBusiness.storeUrl} />
        </div>
      </PreviewSection>

      <PreviewSection
        id="notification-button"
        title="Notification button"
        description="44px touch area with a 22px bell. A red dot shows when something is unread, and the number is in the button's name. Shown with and without unread notifications."
      >
        <div className="mt-6 flex gap-4">
          <NotificationButton unreadCount={3} />
          <NotificationButton unreadCount={0} />
        </div>
      </PreviewSection>

      <PreviewSection
        id="profile-dropdown"
        title="Profile dropdown"
        description="The vendor's picture in a round 44px button. It opens a white menu: Account settings, Subscription, Help, then Log out."
      >
        <div className="mt-6">
          <ProfileDropdown name={sampleBusiness.ownerName} />
        </div>
      </PreviewSection>

      <PreviewSection
        id="dashboard-header"
        title="Dashboard header"
        description="White, 68px, with View storefront, the bell and the profile picture on the right. Below 1024px the menu button and the logo show on the left."
      >
        <div className="mt-6 overflow-hidden rounded-xl border border-border">
          <DashboardHeader
            mobileNavigation={
              <MobileSidebarDrawer>
                <SidebarContent currentPage="overview" />
              </MobileSidebarDrawer>
            }
            storeUrl={sampleBusiness.storeUrl}
            ownerName={sampleBusiness.ownerName}
            unreadNotifications={sampleBusiness.unreadNotifications}
          />
        </div>
      </PreviewSection>

      <PreviewSection
        id="dashboard-layout"
        title="Dashboard layout"
        description="The 248px sidebar, the header and the cream content area. It fills the whole screen, so it is shown on its own page."
      >
        <ButtonLink href="/dashboard" variant="outline" className="mt-6">
          Open the dashboard
        </ButtonLink>
      </PreviewSection>

      <PreviewSection
        id="metric-icon"
        title="Metric icon"
        description="40px soft-green square with a 20px dark green outline icon."
      >
        <div className="mt-6 flex gap-4">
          <MetricIcon icon={<Package />} />
          <MetricIcon icon={<Eye />} />
          <MetricIcon icon={<MessageCircle />} />
        </div>
      </PreviewSection>

      <PreviewSection
        id="statistics-card"
        title="Statistics card"
        description="White, 12px corners, 20px padding: the icon, a 13px label, a 30px figure and an optional 12px note."
      >
        <div className={dashboardAreaPreview}>
          <dl className="grid max-w-md grid-cols-1 gap-4 min-[22rem]:grid-cols-2">
            <StatisticsCard label="Product views" value={5810} icon={<Eye />} note="Last 30 days" />
            <StatisticsCard label="Products" value={48} icon={<Package />} />
          </dl>
        </div>
      </PreviewSection>

      <PreviewSection
        id="statistics-grid"
        title="Statistics grid"
        description="Four columns from 1024px, two on phones and tablets, one below 352px."
      >
        <div className={dashboardAreaPreview}>
          <StatisticsGrid />
        </div>
      </PreviewSection>

      <PreviewSection
        id="date-range-selector"
        title="Date range selector"
        description="40px control showing the chosen period: last 7, 30 or 90 days."
      >
        <DateRangeSelectorPreview />
      </PreviewSection>

      <PreviewSection
        id="chart-legend"
        title="Chart legend"
        description="A small coloured marker beside each 12px name. The names stay in the dark text colour."
      >
        <div className="mt-6">
          <ChartLegend series={performanceSeries} />
        </div>
      </PreviewSection>

      <PreviewSection
        id="performance-chart"
        title="Performance chart"
        description="About 280px tall: a green and a blue 2px line, faint grid lines, dates and numbers. Hover for the exact figures, change the period, or switch to the table."
      >
        <div className={dashboardAreaPreview}>
          <PerformanceChart />
        </div>
      </PreviewSection>

      <PreviewSection
        id="quick-action-item"
        title="Quick action item"
        description="A 44px soft-green icon tile, a short label and an arrow. The whole row is one link."
      >
        <div className="mt-6 max-w-sm">
          <QuickActionItem label="Add a product" href="/dashboard/products/new" icon={<Plus />} />
        </div>
      </PreviewSection>

      <PreviewSection
        id="quick-actions-panel"
        title="Quick actions panel"
        description="A white card of the four most common shortcuts."
      >
        <div className={dashboardAreaPreview}>
          <div className="max-w-sm">
            <QuickActionsPanel />
          </div>
        </div>
      </PreviewSection>

      <PreviewSection
        id="usage-progress-bar"
        title="Usage progress bar"
        description="An 8px bar with the numbers above it. Green below 80% of the limit; amber with a written warning from 80%."
      >
        <div className="mt-6 max-w-sm space-y-6">
          <UsageProgressBar label="Products" used={48} limit={100} unit="products" />
          <UsageProgressBar label="Products" used={86} limit={100} unit="products" />
        </div>
      </PreviewSection>

      <PreviewSection
        id="subscription-status-card"
        title="Subscription status card"
        description="The plan's name and an Active badge, the renewal date, the product allowance and a link to manage the plan."
      >
        <div className={dashboardAreaPreview}>
          <div className="max-w-sm">
            <SubscriptionStatusCard />
          </div>
        </div>
      </PreviewSection>

      <PreviewSection
        id="activity-item"
        title="Activity item"
        description="A 32px round icon, what happened, and a 12px time."
      >
        <div className="mt-6 max-w-md">
          <ActivityItem
            icon={<MessageCircle />}
            description="A customer asked about Ankara Dress on WhatsApp"
            time="2026-12-13T10:20:00Z"
            timeLabel="2 hours ago"
          />
        </div>
      </PreviewSection>

      <PreviewSection
        id="recent-activity-panel"
        title="Recent activity panel"
        description="A white card of the latest activity, newest first, with a thin line between rows."
      >
        <div className={dashboardAreaPreview}>
          <RecentActivityPanel />
        </div>
      </PreviewSection>

      <PreviewSection
        id="dashboard-overview"
        title="Dashboard overview"
        description="The Overview page: the title, the four figures, the chart beside the quick actions, and the recent activity beside the subscription. It needs the whole screen, so it is shown on its own page."
      >
        <ButtonLink href="/dashboard" variant="outline" className="mt-6">
          Open the dashboard overview
        </ButtonLink>
      </PreviewSection>

      <ProductManagementPreviews />
      <CategoryManagementPreviews />
      <StorefrontPreviews />
      <CartPreviews />
      <SettingsPreviews />
      <SubscriptionPreviews />
      <AnalyticsPreviews />
      <AdminPreviews />
    </PageContainer>
    </main>
  );
}
