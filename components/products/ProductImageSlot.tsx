"use client";

import { useId, type ChangeEvent } from "react";
import { Upload } from "lucide-react";
import { acceptedImageTypes, checkImageFile } from "@/lib/onboarding";

// 8.21 ProductImageSlot: Square dashed upload area with 24px upload icon.

type ProductImageSlotProps = {
  label?: string;
  maxMegabytes?: number;
  onSelectFile?: (file: File) => void;
  onSelectFiles?: (files: File[]) => void;
  onFileError?: (message: string | undefined) => void;
  className?: string;
};

export function ProductImageSlot({
  label = "Add photo",
  maxMegabytes = 5,
  onSelectFile,
  onSelectFiles,
  onFileError,
  className,
}: ProductImageSlotProps) {
  const inputId = useId();

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const selected = Array.from(event.target.files ?? []);
    event.target.value = "";
    if (selected.length === 0) return;

    const validFiles: File[] = [];
    for (const file of selected) {
      const error = checkImageFile(file, maxMegabytes);
      if (error !== undefined) {
        onFileError?.(error);
        return;
      }
      validFiles.push(file);
    }

    onFileError?.(undefined);
    if (onSelectFiles) {
      onSelectFiles(validFiles);
    } else if (onSelectFile) {
      for (const file of validFiles) {
        onSelectFile(file);
      }
    }
  }

  return (
    <label
      htmlFor={inputId}
      className={[
        "flex aspect-square w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-input bg-surface p-3 text-center text-muted-foreground transition-colors duration-150 hover:border-primary hover:bg-primary-soft/60 hover:text-primary has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-primary",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <input
        id={inputId}
        type="file"
        multiple={Boolean(onSelectFiles)}
        accept={acceptedImageTypes.join(",")}
        onChange={handleChange}
        className="sr-only"
      />
      <Upload aria-hidden="true" className="size-6 shrink-0" />
      <span className="text-xs font-semibold">{label}</span>
    </label>
  );
}
