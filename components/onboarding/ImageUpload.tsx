"use client";

import Image from "next/image";
import { ImagePlus, RefreshCw, Trash2 } from "lucide-react";
import { useId, useRef, useState, type ChangeEvent } from "react";
import { acceptedImageTypes, checkImageFile, type UploadedImage } from "@/lib/onboarding";

// The picture box shared by the logo (6.12) and cover (6.13) uploads (IU1).
// Empty: a dashed box with an icon and "Upload". Click it, or Tab to it and
// press Enter or Space, to choose a picture on the device. Chosen: the
// picture fills the box, its file name shows beside it, a "Replace" button
// picks another picture (as clicking the box does) and a "Remove" button
// clears it. "Replace" was added for the settings editors (12.6, 12.7,
// SET2), so changing a picture doesn't depend on knowing the box is
// clickable.
//
// Pictures are checked here (IU3): PNG, JPG or WebP, and not too big. A
// wrong file shows a red message and is not kept.
//
// Client Component (IU5): it keeps the message for a wrong file and moves
// the keyboard back to the box after "Remove".

export type ImageUploadShape = "square" | "wide";

type ImageUploadProps = {
  /** The label above the box, e.g. "Logo (optional)". */
  label: string;
  /** The word for the picture in the button names, e.g. "logo". */
  noun: string;
  /** The file input's name, e.g. "logo". */
  name: string;
  /** "square": 120px with the details beside it (logo).
      "wide": full width at 3:1 with the details under it (cover). */
  shape: ImageUploadShape;
  /** The chosen picture, or null. */
  image: UploadedImage | null;
  /** The grey line about what works best, e.g. "A square image works best." */
  helperText: string;
  /** The biggest file allowed, in MB. */
  maxMegabytes: number;
  /** Called with a picture that passed the checks. */
  onSelect: (file: File) => void;
  /** Called when "Remove" is pressed. */
  onRemove: () => void;
  /** For layout only. */
  className?: string;
};

// ── Styles ───────────────────────────────────────────────────

// The label above: the same as the approved Input's.
const labelStyles = "mb-2 block text-sm font-medium text-foreground";

// How the box and its details sit (IU2): beside each other for the logo,
// one under the other for the cover.
const layoutStyles: Record<ImageUploadShape, string> = {
  square: "flex items-center gap-5",
  wide: "",
};

// The box (IU1): 16px corners, its picture cropped inside, a pointer cursor.
// The keyboard ring goes round the box when its hidden file input has focus.
const boxBaseStyles =
  "relative flex shrink-0 cursor-pointer flex-col items-center justify-center gap-1.5 " +
  "overflow-hidden rounded-2xl text-muted-foreground transition-colors " +
  "has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary";

// Size and background (6.12, 6.13): 120px square on white for the logo;
// full width at 3:1 on pale grey for the cover.
const boxShapeStyles: Record<ImageUploadShape, string> = {
  square: "size-30 bg-surface",
  wide: "aspect-3/1 w-full bg-muted",
};

// Empty: a 2px dashed grey edge (3.30:1), green with a pale green fill on
// hover. Chosen: a thin solid light edge round the picture.
const boxEmptyStyles =
  "border-2 border-dashed border-input hover:border-primary hover:bg-primary-soft hover:text-primary";
const boxChosenStyles = "border border-border";

// "Upload logo" inside the empty box: 13px, medium.
const emptyTextStyles = "text-[0.8125rem] font-medium";

// The details: beside the logo box, under the cover box.
const detailsStyles: Record<ImageUploadShape, string> = {
  square: "min-w-0 flex-1",
  wide: "mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1",
};

// The file name: 14px dark, cut short with "..." if long.
const fileNameStyles = "truncate text-sm font-medium text-foreground";

// The helper and error lines: 13px.
const helperStyles = "text-[0.8125rem] text-muted-foreground";
const errorStyles = "text-[0.8125rem] text-error";

// "Remove": 14px dark red text with a bin, 44px tall, a soft red behind it
// on hover (5.30:1). Pulled 12px left so its text lines up with the lines
// above it.
const removeButtonStyles =
  "inline-flex min-h-11 items-center gap-1.5 rounded-control px-3 text-sm font-medium " +
  "text-error-hover transition-colors hover:bg-error-soft";

// "Replace": the same shape in dark green, a pale green behind it on hover.
const replaceButtonStyles =
  "inline-flex min-h-11 items-center gap-1.5 rounded-control px-3 text-sm font-medium " +
  "text-primary transition-colors hover:bg-primary-soft";

// The two buttons side by side, pulled 12px left so the first one's text
// lines up with the lines above it.
const buttonsRowStyles = "-ml-3 flex flex-wrap items-center";

// What width the picture is shown at, so the browser picks a sensible size.
const pictureSizes: Record<ImageUploadShape, string> = {
  square: "120px",
  wide: "(min-width: 680px) 600px, 100vw",
};

export function ImageUpload({
  label,
  noun,
  name,
  shape,
  image,
  helperText,
  maxMegabytes,
  onSelect,
  onRemove,
  className,
}: ImageUploadProps) {
  const inputId = useId();
  const helperId = `${inputId}-helper`;
  const errorId = `${inputId}-error`;
  const inputRef = useRef<HTMLInputElement>(null);
  // The message for a file that didn't pass the checks.
  const [fileError, setFileError] = useState<string>();

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    // Empty the input, so choosing the same file again still counts.
    event.target.value = "";
    if (!file) {
      return;
    }
    const problem = checkImageFile(file, maxMegabytes);
    setFileError(problem);
    if (problem === undefined) {
      onSelect(file);
    }
  }

  // Opens the device's picture picker, as clicking the box does.
  function handleReplace() {
    inputRef.current?.click();
  }

  function handleRemove() {
    setFileError(undefined);
    onRemove();
    // The Remove button disappears, so the keyboard goes back to the box.
    inputRef.current?.focus();
  }

  let boxStateStyles = boxEmptyStyles;
  let actionWords = `Upload ${noun}`;
  if (image) {
    boxStateStyles = boxChosenStyles;
    actionWords = `Change ${noun}`;
  }

  let describedBy = helperId;
  if (fileError) {
    describedBy = `${errorId} ${helperId}`;
  }

  return (
    <div className={className}>
      <p className={labelStyles}>{label}</p>

      <div className={layoutStyles[shape]}>
        {/* The whole box is a <label>, so a click anywhere opens the picker. */}
        <label className={`${boxBaseStyles} ${boxShapeStyles[shape]} ${boxStateStyles}`}>
          {/* The real file input: hidden from view but still reached by
              Tab, so the keyboard can use it (IU4). */}
          <input
            ref={inputRef}
            id={inputId}
            name={name}
            type="file"
            accept={acceptedImageTypes.join(",")}
            onChange={handleFileChange}
            aria-describedby={describedBy}
            aria-invalid={fileError ? true : undefined}
            className="sr-only"
          />

          {image ? (
            // A picture from this device, so there is nothing to optimise.
            // The file name is written beside the box, so alt stays empty.
            <Image
              src={image.previewUrl}
              alt=""
              fill
              unoptimized
              sizes={pictureSizes[shape]}
              className="object-cover"
            />
          ) : (
            <ImagePlus aria-hidden="true" className="size-6" />
          )}

          {/* "Upload logo" is shown in the empty box; once a picture is
              chosen, screen readers still hear "Change logo". */}
          <span className={image ? "sr-only" : emptyTextStyles}>{actionWords}</span>
        </label>

        <div className={detailsStyles[shape]}>
          <div className="min-w-0">
            {image && <p className={fileNameStyles}>{image.fileName}</p>}
            {fileError && (
              <p id={errorId} className={errorStyles}>
                {fileError}
              </p>
            )}
            <p id={helperId} className={helperStyles}>
              {helperText}
            </p>
          </div>
          {image && (
            <div className={buttonsRowStyles}>
              <button type="button" onClick={handleReplace} className={replaceButtonStyles}>
                <RefreshCw aria-hidden="true" className="size-4" />
                Replace
                <span className="sr-only"> {noun}</span>
              </button>
              <button type="button" onClick={handleRemove} className={removeButtonStyles}>
                <Trash2 aria-hidden="true" className="size-4" />
                Remove
                <span className="sr-only"> {noun}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
