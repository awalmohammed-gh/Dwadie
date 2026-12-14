import { useRef, useState, type FormEvent } from "react";
import { hasNoErrors } from "@/lib/auth-validation";
import { focusFirstFieldWithError } from "@/lib/form-focus";
import { sameValues } from "@/lib/settings";

// What every settings tab's form does the same way (ST5, ST9):
//
// - It keeps the values on screen and the last saved values. "Save
//   changes" and "Cancel" are on only while the two differ.
// - Messages show only after the first try to save. A try with mistakes
//   moves the keyboard to the first box to fix (VA3).
// - Saving keeps the values while the page is open (nothing is sent
//   anywhere yet) and says "Changes saved."; Cancel puts back the saved
//   values and says "Changes undone.". Either moves the keyboard to that
//   message, as both buttons turn off.
//
// For Client Components only: it uses React state.

type SettingsFormOptions<Values> = {
  initialValues: Values;
  /** Each box's message or undefined, by name attribute, in page order. */
  checkValues: (values: Values) => Record<string, string | undefined>;
  /** Tidies the values as they are saved, e.g. adding "https://". */
  tidyValues?: (values: Values) => Values;
  /** Runs after Cancel, e.g. to empty a box that isn't a saved value. */
  onCancel?: () => void;
};

export function useSettingsForm<Values>({
  initialValues,
  checkValues,
  tidyValues,
  onCancel,
}: SettingsFormOptions<Values>) {
  const [values, setValues] = useState(initialValues);
  const [savedValues, setSavedValues] = useState(initialValues);
  const [hasTriedToSave, setHasTriedToSave] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const statusRef = useRef<HTMLParagraphElement>(null);

  const errors = checkValues(values);
  const hasChanges = !sameValues(values, savedValues);

  // Messages wait for the first try to save.
  let shownErrors: Record<string, string | undefined> = {};
  if (hasTriedToSave) {
    shownErrors = errors;
  }

  /** Change one value. Clears the last message, so it never describes
      something old. */
  function updateValue<Field extends keyof Values>(field: Field, value: Values[Field]) {
    setValues((previous) => ({ ...previous, [field]: value }));
    setStatusMessage("");
  }

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setHasTriedToSave(true);
    if (!hasNoErrors(errors)) {
      focusFirstFieldWithError(event.currentTarget, errors);
      return;
    }

    let newValues = values;
    if (tidyValues !== undefined) {
      newValues = tidyValues(values);
    }
    setValues(newValues);
    setSavedValues(newValues);
    setHasTriedToSave(false);
    setStatusMessage("Changes saved.");
    statusRef.current?.focus();
  }

  function cancel() {
    setValues(savedValues);
    setHasTriedToSave(false);
    setStatusMessage("Changes undone.");
    onCancel?.();
    statusRef.current?.focus();
  }

  return {
    values,
    savedValues,
    updateValue,
    shownErrors,
    hasTriedToSave,
    hasChanges,
    statusMessage,
    statusRef,
    save,
    cancel,
  };
}
