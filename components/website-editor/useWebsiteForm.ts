import { useSettingsForm } from "@/components/settings/useSettingsForm";
import { useUnsavedChangesWarning } from "@/components/website-editor/useUnsavedChangesWarning";
import type { StoreWebsite } from "@/lib/types";
import { saveWebsiteChanges, type WebsiteChanges } from "@/lib/website-store";

// What each website editor tab's form does the same way (17.10): the
// settings forms' saving, cancelling and messages (useSettingsForm), saved
// to the store's website, with a question before unsaved changes are lost.
//
// For Client Components only.

/** Shown when the browser refuses to save. Pictures take the most room. */
export const websiteNotSavedMessage =
  "Your changes couldn't be saved. The browser's storage may be full: try removing a picture.";

type WebsiteFormOptions<Values> = {
  website: StoreWebsite;
  valuesFrom: (website: StoreWebsite) => Values;
  checkValues: (values: Values) => Record<string, string | undefined>;
  /** The parts of the website this tab saves. */
  changesFrom: (values: Values, website: StoreWebsite) => WebsiteChanges;
};

export function useWebsiteForm<Values>({
  website,
  valuesFrom,
  checkValues,
  changesFrom,
}: WebsiteFormOptions<Values>) {
  const form = useSettingsForm({
    initialValues: valuesFrom(website),
    checkValues,
    saveValues: (values) => {
      if (saveWebsiteChanges(website, changesFrom(values, website))) {
        return undefined;
      }
      return websiteNotSavedMessage;
    },
  });
  useUnsavedChangesWarning(form.hasChanges);
  return form;
}
