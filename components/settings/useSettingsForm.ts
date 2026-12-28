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
// - A form that really saves somewhere (the website editor, 17.10) gives
//   saveValues. When that fails, its message shows and nothing is lost:
//   the changes stay on screen, still unsaved.
//
// For Client Components only: it uses React state.

type SettingsFormOptions<Values> = {
  initialValues: Values;
  /** Each box's message or undefined, by name attribute, in page order. */
  checkValues: (values: Values) => Record<string, string | undefined>;
  /** Tidies the values as they are saved, e.g. adding "https://". */
  tidyValues?: (values: Values) => Values;
  /** Saves the tidied values. Returns a message when it could not. */
  saveValues?: (values: Values) => string | undefined;
  /** Runs after Cancel, e.g. to empty a box that isn't a saved value. */
  onCancel?: () => void;
};

export function useSettingsForm<Values>({
  initialValues,
  checkValues,
  tidyValues,
  saveValues,
  onCancel,
}: SettingsFormOptions<Values>) {
  const [values, setValues] = useState(initialValues);
  const [savedValues, setSavedValues] = useState(initialValues);
  const [hasTriedToSave, setHasTriedToSave] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [saveFailed, setSaveFailed] = useState(false);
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
    const problem = saveValues?.(newValues);
    if (problem !== undefined) {
      setSaveFailed(true);
      setStatusMessage(problem);
      statusRef.current?.focus();
      return;
    }
    setSaveFailed(false);
    setValues(newValues);
    setSavedValues(newValues);
    setHasTriedToSave(false);
    setStatusMessage("Changes saved.");
    statusRef.current?.focus();
  }

  function cancel() {
    setValues(savedValues);
    setSaveFailed(false);
    setHasTriedToSave(false);
    setStatusMessage("Changes undone.");
    onCancel?.();
    statusRef.current?.focus();
  }

  /** Starts again from other values, e.g. ones saved somewhere else. Leaves
      the last message, so "Changes saved." isn't lost. */
  function startFrom(newValues: Values) {
    setValues(newValues);
    setSavedValues(newValues);
  }

  return {
    values,
    savedValues,
    updateValue,
    shownErrors,
    hasTriedToSave,
    hasChanges,
    statusMessage,
    saveFailed,
    statusRef,
    save,
    cancel,
    startFrom,
  };
}
