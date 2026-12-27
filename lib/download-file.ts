/** Gives the visitor a text file made in the browser. */
export function downloadTextFile(fileName: string, text: string, type: string): void {
  // The first character tells Excel the file is UTF-8, so names keep their
  // accents.
  const address = URL.createObjectURL(new Blob(["\uFEFF", text], { type }));
  const link = document.createElement("a");
  link.href = address;
  link.download = fileName;
  link.click();
  // Freed a little later: some browsers start the download after the click.
  window.setTimeout(() => URL.revokeObjectURL(address), 10_000);
}
