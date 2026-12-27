import { ExternalLink } from "lucide-react";
import { CopyLinkLabel } from "@/components/dashboard/CopyLinkLabel";
import type { CopyState } from "@/components/dashboard/useCopyStoreLink";

// The new store's link (17.37): that it is opening soon, its address, and
// buttons to see and copy it.
//
// Server Component: no state.

type NewStoreLinkCardProps = {
  /** The link as shown, e.g. "dwadie.co/efuascorner". */
  linkText: string;
  /** Where "See website" leads. */
  websiteHref: string;
  copyState: CopyState;
  onCopyLink: () => void;
};

// ── Styles ───────────────────────────────────────────────────

const cardStyles = "rounded-xl border border-border bg-surface p-5";
const titleStyles = "font-heading text-base font-bold text-foreground";
const linkTextStyles = "mt-1 break-words text-[13.5px] text-foreground/80";
const statusStyles = "mt-3 text-[13.5px] leading-6 text-muted-foreground";

// Two equal buttons, 44px tall so they are easy to tap.
const buttonRowStyles = "mt-4 grid grid-cols-2 gap-2";
const buttonStyles =
  "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-lg border border-border " +
  "bg-surface px-3 text-[13px] font-semibold text-foreground transition-colors hover:bg-muted";

export function NewStoreLinkCard({
  linkText,
  websiteHref,
  copyState,
  onCopyLink,
}: NewStoreLinkCardProps) {
  return (
    <section aria-labelledby="store-link-heading" className={cardStyles}>
      <h2 id="store-link-heading" className={titleStyles}>
        Your store link
      </h2>
      <p className={linkTextStyles}>{linkText}</p>
      <p className={statusStyles}>
        It says you are opening soon, with a button to message you on WhatsApp.
      </p>
      <div className={buttonRowStyles}>
        <a href={websiteHref} target="_blank" rel="noopener noreferrer" className={buttonStyles}>
          <ExternalLink aria-hidden="true" className="size-3.5 text-muted-foreground" />
          See website
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        <button type="button" onClick={onCopyLink} className={buttonStyles}>
          <CopyLinkLabel copyState={copyState} />
        </button>
      </div>
    </section>
  );
}
