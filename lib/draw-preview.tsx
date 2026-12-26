import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { cacheLife } from "next/cache";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { PreviewCard, type PreviewCardProps } from "@/components/link-preview/PreviewCard";
import { previewPictureSize } from "@/lib/link-preview";

// Draws a link preview's picture (17.20): PreviewCard, as a JPEG.
//
// A JPEG, not the PNG that ImageResponse makes: WhatsApp leaves out large
// preview pictures, and a photo is about ten times smaller this way.
//
// Runs on the server only, while the site is built.

const jpegQuality = 80;

// The site's heading font. The "ext" files add ₵, and Inter adds the letters
// Plus Jakarta Sans lacks, such as ɛ and ɔ in Twi and Ewe names. The first
// font that has a letter draws it.
const fontFiles = [
  { name: "Jakarta", weight: 600, file: "plus-jakarta-sans-latin-600-normal.woff" },
  { name: "Jakarta", weight: 800, file: "plus-jakarta-sans-latin-800-normal.woff" },
  { name: "Jakarta Ext", weight: 600, file: "plus-jakarta-sans-latin-ext-600-normal.woff" },
  { name: "Jakarta Ext", weight: 800, file: "plus-jakarta-sans-latin-ext-800-normal.woff" },
  { name: "Inter", weight: 700, file: "inter-latin-ext-700-normal.woff" },
] as const;

const fonts = await Promise.all(
  fontFiles.map(async ({ name, weight, file }) => ({
    name,
    weight,
    style: "normal" as const,
    data: await readFile(join(process.cwd(), "assets/fonts", file)),
  })),
);

/** One of the site's own photos, cut to the card's square, as an address
    ImageResponse can read. */
async function squarePhoto(src: string): Promise<string> {
  const side = previewPictureSize.height;
  const photo = await sharp(join(process.cwd(), "public", src))
    .resize(side, side, { fit: "cover" })
    .jpeg({ quality: 95 })
    .toBuffer();
  return `data:image/jpeg;base64,${photo.toString("base64")}`;
}

/** The picture's bytes. "use cache" lets Next.js draw it once, while the
    site is built, instead of each time a link is shared. */
async function drawJpeg({ photoSrc, ...card }: PreviewCardProps): Promise<Uint8Array<ArrayBuffer>> {
  "use cache";
  cacheLife("max");

  const photo = photoSrc === undefined ? undefined : await squarePhoto(photoSrc);
  const drawn = new ImageResponse(<PreviewCard {...card} photoSrc={photo} />, {
    ...previewPictureSize,
    fonts,
  });
  const jpeg = await sharp(Buffer.from(await drawn.arrayBuffer()))
    .jpeg({ quality: jpegQuality, mozjpeg: true })
    .toBuffer();
  return new Uint8Array(jpeg);
}

/** The finished picture, ready to send. */
export async function drawPreview(card: PreviewCardProps): Promise<Response> {
  return new Response(await drawJpeg(card), { headers: { "Content-Type": "image/jpeg" } });
}
