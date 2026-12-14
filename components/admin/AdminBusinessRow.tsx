import Link from "next/link";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import {
  businessStatusDetails,
  formatShortDate,
  periodLabel,
  planName,
  type AdminBusiness,
} from "@/lib/admin";
import {
  phoneLabel,
  secondLine,
  tableCell,
  tableRow,
  tableWideCell,
} from "@/components/admin/adminTableStyles";

// One business in the admin table (15.11): its picture and name (a link
// to its details), the owner, the subscription, the status in the
// approved Badge and the date it joined.
//
// A table row from 768px; a small card on phones (adminTableStyles).
// Server Component: no state. Used inside AdminBusinessTable.

type AdminBusinessRowProps = {
  business: AdminBusiness;
};

// ── Styles ───────────────────────────────────────────────────

// The picture beside the name and category, 12px apart.
const identityStyles = "flex min-w-0 items-center gap-3";

// The name: a dark green link, underlined on hover. The whole name is
// the link's text, so screen readers hear "Kente Corner, link".
const nameLinkStyles =
  "block truncate font-semibold text-primary underline-offset-2 hover:underline";

const textColumn = "min-w-0";

export function AdminBusinessRow({ business }: AdminBusinessRowProps) {
  const status = businessStatusDetails[business.status];
  const subscription = business.subscription;

  // "Growth" with "Monthly" under it; the free plan has no period.
  let periodText = periodLabel(subscription.period);
  if (subscription.expiresOn === null) {
    periodText = "Free";
  }

  return (
    <tr role="row" className={tableRow}>
      <td role="cell" className={`${tableCell} ${tableWideCell}`}>
        <div className={identityStyles}>
          {/* Decorative: the name is printed beside it. */}
          <Avatar name={business.name} size="sm" decorative />
          <div className={textColumn}>
            <Link href={`/admin/businesses/${business.id}`} className={nameLinkStyles}>
              {business.name}
            </Link>
            <span className={secondLine}>{business.category}</span>
          </div>
        </div>
      </td>

      <td role="cell" className={tableCell}>
        <span aria-hidden="true" className={phoneLabel}>Owner</span>
        <span className="block truncate">{business.ownerName}</span>
        <span className={secondLine}>{business.ownerEmail}</span>
      </td>

      <td role="cell" className={tableCell}>
        <span aria-hidden="true" className={phoneLabel}>Subscription</span>
        <span className="block">{planName(subscription.planId)}</span>
        <span className={secondLine}>{periodText}</span>
      </td>

      <td role="cell" className={tableCell}>
        <span aria-hidden="true" className={phoneLabel}>Status</span>
        <Badge variant={status.badge}>{status.label}</Badge>
      </td>

      <td role="cell" className={tableCell}>
        <span aria-hidden="true" className={phoneLabel}>Joined</span>
        <time dateTime={business.joinedOn} className="whitespace-nowrap">
          {formatShortDate(business.joinedOn)}
        </time>
      </td>
    </tr>
  );
}
