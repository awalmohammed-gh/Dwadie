import type { ReactNode } from "react";
import Link from "next/link";
import { ChevronLeft, ExternalLink } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { businessStatusDetails, type AdminBusinessStatus } from "@/lib/admin";

// The top of a business's admin page (15.13): a link back to the list,
// the business's picture, name and status, and its public storefront
// address. The actions (15.16) sit on the right from 1024px, under it on
// smaller screens. Server Component: no state.

type BusinessDetailsHeaderProps = {
  name: string;
  category: string;
  location: string;
  status: AdminBusinessStatus;
  /** The storefront's address as written, e.g. "dwadie.co/kente-corner". */
  storefrontAddress: string;
  /** Where the storefront opens, or undefined when there's no page to
      open yet (only the sample shop has one). */
  storefrontHref?: string;
  /** The buttons on the right (AdminBusinessActions). */
  actions?: ReactNode;
};

// ── Styles ───────────────────────────────────────────────────

// "All businesses": 14px dark green with a chevron, 44px tall to tap.
const backLinkStyles =
  "inline-flex min-h-11 items-center gap-1 rounded-sm text-sm font-medium text-primary " +
  "hover:underline [&_svg]:size-4";

// Identity on the left, actions on the right from 1024px; stacked before.
const rowStyles =
  "mt-2 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between";

// The picture beside the words, 16px apart.
const identityStyles = "flex min-w-0 items-center gap-4";

// The name: the page's heading, 24px, 28px from 640px.
const nameStyles =
  "font-heading text-2xl font-bold text-foreground sm:text-[1.75rem] sm:leading-tight";

// Category and town, and the status badge, on one line that may wrap.
const metaRow = "mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-muted-foreground";

// The storefront address: a dark green link with an "opens in a new tab"
// icon, or plain grey text when there's no page yet.
const storefrontLinkStyles =
  "mt-1.5 inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-primary " +
  "underline-offset-2 hover:underline [&_svg]:size-3.5";
const storefrontTextStyles = "mt-1.5 text-sm text-muted-foreground";

export function BusinessDetailsHeader({
  name,
  category,
  location,
  status,
  storefrontAddress,
  storefrontHref,
  actions,
}: BusinessDetailsHeaderProps) {
  const statusDetails = businessStatusDetails[status];

  return (
    <header>
      <Link href="/admin/businesses" className={backLinkStyles}>
        <ChevronLeft aria-hidden="true" />
        All businesses
      </Link>

      <div className={rowStyles}>
        <div className={identityStyles}>
          {/* Decorative: the name is the heading beside it. */}
          <Avatar name={name} size="xl" decorative />
          <div className="min-w-0">
            <h1 className={nameStyles}>{name}</h1>
            <div className={metaRow}>
              <span>
                {category}, {location}
              </span>
              <Badge variant={statusDetails.badge}>{statusDetails.label}</Badge>
            </div>

            {storefrontHref !== undefined && (
              <a
                href={storefrontHref}
                target="_blank"
                rel="noopener noreferrer"
                className={storefrontLinkStyles}
              >
                {storefrontAddress}
                <ExternalLink aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            )}
            {storefrontHref === undefined && (
              <p className={storefrontTextStyles}>
                {storefrontAddress} (sample shop, no storefront page yet)
              </p>
            )}
          </div>
        </div>

        {actions}
      </div>
    </header>
  );
}
