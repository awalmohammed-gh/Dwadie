// Getting a chosen picture ready to save with a store's website (17.10).
//
// TEMPORARY until pictures are uploaded to a server: the browser keeps only
// about 5 MB for the whole site, so a picture is made smaller and kept as
// text (a "data:" address) inside the saved website.
//
// Browser only: it draws the picture on a canvas.

/** The longest side kept, in pixels. The widest place a store picture
    shows is about 860px, so this stays sharp enough. */
const pictureLongestSide = 1200;

/** The same for a logo (17.18), which shows at 88px or less. */
export const logoLongestSide = 256;

/** How much detail the JPEG keeps, from 0 to 1. */
const jpegQuality = 0.8;

/** The picture (a chosen file) made smaller, as a "data:" address, or undefined when the
    browser cannot read the file as a picture. */
export async function preparePicture(
  file: Blob,
  longestSide = pictureLongestSide,
): Promise<string | undefined> {
  let picture: ImageBitmap;
  try {
    // from-image: a phone photo taken sideways is turned the right way up.
    picture = await createImageBitmap(file, { imageOrientation: "from-image" });
  } catch {
    return undefined;
  }

  const scale = Math.min(1, longestSide / Math.max(picture.width, picture.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(picture.width * scale));
  canvas.height = Math.max(1, Math.round(picture.height * scale));

  const pen = canvas.getContext("2d");
  if (pen === null) {
    picture.close();
    return undefined;
  }

  // JPEG has no see-through parts: without white behind it, a see-through
  // PNG would turn black.
  pen.fillStyle = "#FFFFFF";
  pen.fillRect(0, 0, canvas.width, canvas.height);
  pen.drawImage(picture, 0, 0, canvas.width, canvas.height);
  picture.close();
  return canvas.toDataURL("image/jpeg", jpegQuality);
}
