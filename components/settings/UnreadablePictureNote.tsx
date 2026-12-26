// Says that a chosen file could not be opened as a picture (17.18). The
// space for it is always on the page, so screen readers read it when it
// appears.
//
// Server Component: no state.

type UnreadablePictureNoteProps = {
  show: boolean;
};

const problemStyles = "mt-2 text-sm text-error";

export function UnreadablePictureNote({ show }: UnreadablePictureNoteProps) {
  return (
    <div role="status">
      {show && (
        <p className={problemStyles}>
          This picture couldn&apos;t be opened. Choose another one.
        </p>
      )}
    </div>
  );
}
