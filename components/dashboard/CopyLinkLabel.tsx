import { Check, CircleAlert, Copy } from "lucide-react";
import type { CopyState } from "@/components/dashboard/useCopyStoreLink";

// The words and icon on a "Copy link" button, which say for a moment whether
// copying worked.
//
// Server Component: no state.

export function CopyLinkLabel({ copyState }: { copyState: CopyState }) {
  if (copyState === "copied") {
    return (
      <>
        <Check aria-hidden="true" className="size-3.5 text-primary" />
        Copied
      </>
    );
  }
  if (copyState === "failed") {
    return (
      <>
        <CircleAlert aria-hidden="true" className="size-3.5 text-error-hover" />
        Couldn&apos;t copy
      </>
    );
  }
  return (
    <>
      <Copy aria-hidden="true" className="size-3.5 text-muted-foreground" />
      Copy link
    </>
  );
}
