import type { Metadata } from "next";
import type { ReactElement, ReactNode } from "react";
import { notFound } from "next/navigation";
import {
  Copy,
  Ellipsis,
  Inbox,
  Menu,
  Search,
  SearchX,
  ShoppingBag,
  X,
} from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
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
import { DropdownPreview } from "./DropdownPreview";
import { ModalPreview } from "./ModalPreview";
import type {
  AvatarSize,
  BadgeVariant,
  ButtonLinkVariant,
  ButtonVariant,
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
  { value: "standard", label: "Standard", description: "3–5 working days" },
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

  return (
    <PageContainer className="py-12">
      <h1 className="text-3xl font-bold text-foreground">Component preview</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Development only. This page returns 404 in production. Press Tab to
        see keyboard focus on each component.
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
              <option value="today-afternoon">Afternoon (12:00–17:00)</option>
              <option value="today-evening">Evening (17:00–21:00)</option>
            </optgroup>
            <optgroup label="Tomorrow">
              <option value="tomorrow-morning">Morning (08:00–12:00)</option>
              <option value="tomorrow-afternoon">
                Afternoon (12:00–17:00)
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
    </PageContainer>
  );
}
