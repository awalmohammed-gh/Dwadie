import Link from "next/link";
import { Avatar } from "@/components/ui/Avatar";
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
  userBusinessName,
  userStatusDetails,
  type AdminUser,
} from "@/lib/admin";

// One person in the users table (15.18): their picture, name and email,
// the business they own (a link to it), their account status in the
// approved Badge, and when they joined.
//
// A table row from 768px; a small card on phones (adminTableStyles).
// Server Component: no state. Used inside UserManagementTable.

type UserTableRowProps = {
  user: AdminUser;
};

// ── Styles ───────────────────────────────────────────────────

const identityStyles = "flex min-w-0 items-center gap-3";
const textColumn = "min-w-0";
const nameStyles = "block truncate font-semibold text-foreground";

// The business: a dark green link, underlined on hover.
const businessLinkStyles =
  "font-medium text-primary underline-offset-2 hover:underline";

// No business yet: grey words.
const noBusinessStyles = "text-muted-foreground";

export function UserTableRow({ user }: UserTableRowProps) {
  const status = userStatusDetails[user.status];
  const businessName = userBusinessName(user);

  return (
    <tr role="row" className={tableRow}>
      <td role="cell" className={`${tableCell} ${tableWideCell}`}>
        <div className={identityStyles}>
          {/* Decorative: the name is printed beside it. */}
          <Avatar name={user.name} size="sm" decorative />
          <div className={textColumn}>
            <span className={nameStyles}>{user.name}</span>
            <span className={secondLine}>{user.email}</span>
          </div>
        </div>
      </td>

      <td role="cell" className={tableCell}>
        <span aria-hidden="true" className={phoneLabel}>Business</span>
        {user.businessId !== null && businessName !== undefined && (
          <Link href={`/admin/businesses/${user.businessId}`} className={businessLinkStyles}>
            {businessName}
          </Link>
        )}
        {user.businessId === null && <span className={noBusinessStyles}>No business yet</span>}
      </td>

      <td role="cell" className={tableCell}>
        <span aria-hidden="true" className={phoneLabel}>Status</span>
        <Badge variant={status.badge}>{status.label}</Badge>
      </td>

      <td role="cell" className={tableCell}>
        <span aria-hidden="true" className={phoneLabel}>Joined</span>
        <time dateTime={user.joinedOn} className="whitespace-nowrap">
          {formatShortDate(user.joinedOn)}
        </time>
      </td>
    </tr>
  );
}
