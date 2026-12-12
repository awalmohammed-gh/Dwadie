import type { Metadata } from "next";
import type { ReactElement, ReactNode } from "react";
import { notFound } from "next/navigation";
import { Copy, Ellipsis, Menu, Search, X } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { Button } from "@/components/ui/Button";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Checkbox } from "@/components/ui/Checkbox";
import { IconButton } from "@/components/ui/IconButton";
import { Input } from "@/components/ui/Input";
import { RadioGroup } from "@/components/ui/RadioGroup";
import { Select } from "@/components/ui/Select";
import { Switch } from "@/components/ui/Switch";
import { Textarea } from "@/components/ui/Textarea";
import type { ButtonLinkVariant, ButtonVariant } from "@/lib/types";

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
    </PageContainer>
  );
}
