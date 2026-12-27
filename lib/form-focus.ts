// When a form is sent with mistakes, the keyboard moves to the first box
// that needs fixing, so nobody has to hunt for it (Phase 5, VA3).
//
// errors lists each box by its name attribute, in the order the boxes
// appear, with its message or undefined. The first box with a message gets
// the focus.
export function focusFirstFieldWithError(
  form: HTMLFormElement,
  errors: Record<string, string | undefined>,
): void {
  for (const [fieldName, message] of Object.entries(errors)) {
    if (message === undefined) {
      continue;
    }
    // Several boxes with one name, such as a list to tick, come as a list.
    const found = form.elements.namedItem(fieldName);
    const field = found instanceof RadioNodeList ? found[0] : found;
    if (field instanceof HTMLElement) {
      field.focus();
    }
    return;
  }
}
