import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import {
  phoneLabel,
  secondLine,
  tableCell,
  tableRow,
  tableWideCell,
} from "@/components/admin/adminTableStyles";
import {
  formatShortDate,
  periodLabel,
  planName,
  subscriptionStatusDetails,
  type AdminSubscriptionRowData,
} from "@/lib/admin";

// One subscription in the admin table (15.28): the business (a link to
// it), the plan, when it started, when it runs out, and its status in the
// approved Badge.
//
// A table row from 768px; a small card on phones (adminTableStyles).
// Server Component: no state. Used inside AdminSubscriptionTable.

type AdminSubscriptionRowProps = {
  subscription: AdminSubscriptionRowData;
};

const businessLinkStyles =
  "block truncate font-semibold text-primary underline-offset-2 hover:underline";

export function AdminSubscriptionRow({ subscription }: AdminSubscriptionRowProps) {
  const status = subscriptionStatusDetails[subscription.status];

  let periodText = periodLabel(subscription.period);
  if (subscription.expiresOn === null) {
    periodText = "Free";
  }

  return (
    <tr role="row" className={tableRow}>
      <td role="cell" className={`${tableCell} ${tableWideCell}`}>
        <span aria-hidden="true" className={phoneLabel}>Business</span>
        <Link href={`/admin/businesses/${subscription.businessId}`} className={businessLinkStyles}>
          {subscription.businessName}
        </Link>
      </td>

      <td role="cell" className={tableCell}>
        <span aria-hidden="true" className={phoneLabel}>Plan</span>
        <span className="block">{planName(subscription.planId)}</span>
        <span className={secondLine}>{periodText}</span>
      </td>

      <td role="cell" className={tableCell}>
        <span aria-hidden="true" className={phoneLabel}>Started</span>
        <time dateTime={subscription.startedOn} className="whitespace-nowrap">
          {formatShortDate(subscription.startedOn)}
        </time>
      </td>

      <td role="cell" className={tableCell}>
        <span aria-hidden="true" className={phoneLabel}>Expiry</span>
        {subscription.expiresOn !== null && (
          <time dateTime={subscription.expiresOn} className="whitespace-nowrap">
            {formatShortDate(subscription.expiresOn)}
          </time>
        )}
        {subscription.expiresOn === null && (
          <span className="text-muted-foreground">No end date</span>
        )}
      </td>

      <td role="cell" className={tableCell}>
        <span aria-hidden="true" className={phoneLabel}>Status</span>
        <Badge variant={status.badge}>{status.label}</Badge>
      </td>
    </tr>
  );
}
