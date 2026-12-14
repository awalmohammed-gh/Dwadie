// A short note under a logo or cover that was changed but not saved yet
// (12.6, 12.7): the picture on screen is only a preview until "Save
// changes" is pressed.
//
// Server Component: no state.

type UnsavedPictureNoteProps = {
  /** "logo" or "cover". */
  noun: string;
  /** Whether the picture was removed rather than replaced. */
  isRemoved: boolean;
  /** For layout only (outer spacing). */
  className?: string;
};

// 14px, in the warning's dark amber, so it stands out from the grey help
// text without looking like an error (7.04:1 on white).
const noteStyles = "text-sm font-medium text-warning-strong";

export function UnsavedPictureNote({ noun, isRemoved, className }: UnsavedPictureNoteProps) {
  let message = `New ${noun} not saved yet. Press "Save changes" to keep it.`;
  if (isRemoved) {
    message = `Your ${noun} will be removed when you press "Save changes".`;
  }

  return <p className={`${noteStyles} ${className ?? ""}`}>{message}</p>;
}
