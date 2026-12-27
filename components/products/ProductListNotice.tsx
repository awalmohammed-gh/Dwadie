import Link from "next/link";
import { AlertCircle, CheckCircle2, X } from "lucide-react";

// What just happened in the product list, e.g. "3 products are published"
// (18.1). It takes the selection bar's place at the bottom of the screen.

export type ProductNotice = {
  text: string;
  /** Something the vendor still has to do, instead of good news. */
  isWarning?: boolean;
  link?: { label: string; href: string };
};

type ProductListNoticeProps = {
  notice: ProductNotice;
  onClose: () => void;
};

const boxStyles =
  "flex items-start gap-3 rounded-xl border border-border bg-surface py-2 pr-2 pl-4 text-sm " +
  "text-foreground shadow-[0_12px_32px_rgb(23_34_30/0.18)]";
const closeStyles =
  "grid size-11 shrink-0 place-items-center rounded-lg text-muted-foreground " +
  "transition-colors duration-150 hover:bg-muted hover:text-foreground";

export function ProductListNotice({ notice, onClose }: ProductListNoticeProps) {
  return (
    <div className={boxStyles}>
      {notice.isWarning ? (
        <AlertCircle aria-hidden="true" className="mt-3 size-5 shrink-0 text-warning" />
      ) : (
        <CheckCircle2 aria-hidden="true" className="mt-3 size-5 shrink-0 text-success" />
      )}
      <p className="min-w-0 flex-1 py-3 leading-5 wrap-break-word">
        {notice.text}
        {notice.link !== undefined && (
          <>
            {" "}
            <Link
              href={notice.link.href}
              className="font-semibold text-primary underline underline-offset-4"
            >
              {notice.link.label}
            </Link>
          </>
        )}
      </p>
      <button type="button" onClick={onClose} aria-label="Close message" className={closeStyles}>
        <X aria-hidden="true" className="size-5" />
      </button>
    </div>
  );
}
