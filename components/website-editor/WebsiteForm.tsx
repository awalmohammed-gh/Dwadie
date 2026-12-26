import type { FormEvent, ReactNode, Ref } from "react";
import { SaveSettingsActions } from "@/components/settings/SaveSettingsActions";

// The frame of each website editor tab's form (17.10): its panels one
// under another, then Cancel and Save. These forms are long, so from 640px
// Cancel and Save stay at the bottom of the screen while the panels scroll.
//
// Server Component: no state. The tab's form keeps it (useWebsiteForm).

type WebsiteFormProps = {
  /** What useWebsiteForm returned. */
  form: {
    save: (event: FormEvent<HTMLFormElement>) => void;
    cancel: () => void;
    hasChanges: boolean;
    statusMessage: string;
    saveFailed: boolean;
    statusRef: Ref<HTMLParagraphElement>;
  };
  children: ReactNode;
};

// ── Styles ───────────────────────────────────────────────────

// The panels 24px apart, no wider than 800px. A box reached with the Tab
// key stops clear of the header above and the buttons below.
const formStyles =
  "flex max-w-200 flex-col gap-6 " +
  "[&_:is(input,textarea,select,button)]:scroll-mt-24 " +
  "[&_:is(input,textarea,select,button)]:scroll-mb-28";

// On the dashboard's grey, with a line above, over the panels.
const actionsStyles =
  "sm:sticky sm:bottom-0 sm:z-10 sm:border-t sm:border-border sm:bg-[#f7f8f5] sm:py-4";

export function WebsiteForm({ form, children }: WebsiteFormProps) {
  return (
    <form noValidate onSubmit={form.save} className={formStyles}>
      {children}
      <SaveSettingsActions
        hasChanges={form.hasChanges}
        onCancel={form.cancel}
        statusMessage={form.statusMessage}
        isProblem={form.saveFailed}
        statusRef={form.statusRef}
        className={actionsStyles}
      />
    </form>
  );
}
