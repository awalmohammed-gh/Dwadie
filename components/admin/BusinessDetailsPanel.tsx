import { useId } from "react";
import {
  factList,
  factName,
  factValue,
  groupHeading,
  panelStyles,
  panelTitle,
} from "@/components/admin/adminPanelStyles";
import { formatCount } from "@/lib/dashboard";
import { formatLongDate } from "@/lib/subscription";
import type { AdminBusiness } from "@/lib/admin";

// A business's profile on its admin page (15.14): the business's facts
// and its owner's, in two groups, as name and value pairs.
// Server Component: no state.

type BusinessDetailsPanelProps = {
  business: AdminBusiness;
  className?: string;
};

// 24px between the two groups, with a light line between them.
const ownerGroup = "mt-6 border-t border-border pt-6";

export function BusinessDetailsPanel({ business, className }: BusinessDetailsPanelProps) {
  const headingId = useId();
  const classes = [panelStyles, className].filter(Boolean).join(" ");

  return (
    <section aria-labelledby={headingId} className={classes}>
      <h2 id={headingId} className={panelTitle}>
        Business profile
      </h2>

      <div className="mt-5">
        <h3 className={groupHeading}>Business</h3>
        <dl className={factList}>
          <div>
            <dt className={factName}>Name</dt>
            <dd className={factValue}>{business.name}</dd>
          </div>
          <div>
            <dt className={factName}>Category</dt>
            <dd className={factValue}>{business.category}</dd>
          </div>
          <div>
            <dt className={factName}>Location</dt>
            <dd className={factValue}>{business.location}</dd>
          </div>
          <div>
            <dt className={factName}>Products</dt>
            <dd className={factValue}>{formatCount(business.productCount)}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className={factName}>Description</dt>
            <dd className={factValue}>{business.description}</dd>
          </div>
          <div>
            <dt className={factName}>Joined</dt>
            <dd className={factValue}>
              <time dateTime={business.joinedOn}>{formatLongDate(business.joinedOn)}</time>
            </dd>
          </div>
        </dl>
      </div>

      <div className={ownerGroup}>
        <h3 className={groupHeading}>Owner</h3>
        <dl className={factList}>
          <div>
            <dt className={factName}>Name</dt>
            <dd className={factValue}>{business.ownerName}</dd>
          </div>
          <div>
            <dt className={factName}>Email</dt>
            <dd className={factValue}>{business.ownerEmail}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
