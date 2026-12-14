"use client";

import { useState } from "react";
import { ProductImagePreview } from "@/components/products/ProductImagePreview";
import { ProductImageSlot } from "@/components/products/ProductImageSlot";
import type { VendorProductImage } from "@/lib/types";

// 8.23 ProductImageGalleryEditor: Responsive grid of approved upload and preview components.

type ProductImageGalleryEditorProps = {
  images: VendorProductImage[];
  onChange: (images: VendorProductImage[]) => void;
  maxImages?: number;
};

export function ProductImageGalleryEditor({
  images,
  onChange,
  maxImages = 4,
}: ProductImageGalleryEditorProps) {
  const [uploadError, setUploadError] = useState<string>();

  function handleSelectFiles(files: File[]) {
    const availableSlots = Math.max(maxImages - images.length, 0);
    if (availableSlots === 0) return;

    const batch = files.slice(0, availableSlots);
    const hasExistingPrimary = images.some((img) => img.isPrimary);

    const added: VendorProductImage[] = batch.map((file, index) => ({
      id: `img-${Date.now()}-${index}-${Math.random().toString(36).slice(2, 7)}`,
      url: URL.createObjectURL(file),
      fileName: file.name,
      isPrimary: !hasExistingPrimary && images.length === 0 && index === 0,
    }));

    onChange([...images, ...added]);
  }

  function handleRemove(id: string) {
    const removed = images.find((img) => img.id === id);
    if (removed && removed.url.startsWith("blob:")) {
      URL.revokeObjectURL(removed.url);
    }

    const next = images.filter((img) => img.id !== id);
    if (next.length > 0 && !next.some((img) => img.isPrimary)) {
      const first = next[0];
      if (first) {
        next[0] = { ...first, isPrimary: true };
      }
    }
    onChange(next);
  }

  function handleMakePrimary(id: string) {
    const selected = images.find((img) => img.id === id);
    if (!selected) return;
    const rest = images
      .filter((img) => img.id !== id)
      .map((img) => ({ ...img, isPrimary: false }));
    onChange([{ ...selected, isPrimary: true }, ...rest]);
  }

  const remainingSlots = Math.max(maxImages - images.length, 0);

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-sm font-medium text-foreground">Product photos</p>
        <p className="text-xs text-muted-foreground tabular-nums">
          {images.length} of {maxImages} photos
        </p>
      </div>

      <p className="mt-1 text-[0.8125rem] text-muted-foreground">
        Upload up to {maxImages} square photos (JPG, PNG, or WebP, max 5 MB
        each). The primary photo shows first on your storefront.
      </p>

      <div className="mt-3 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
        {images.map((image, idx) => (
          <ProductImagePreview
            key={image.id}
            src={image.url}
            alt={image.fileName ?? `Product photo ${idx + 1}`}
            isPrimary={Boolean(image.isPrimary) || idx === 0}
            onRemove={() => handleRemove(image.id)}
            onMakePrimary={() => handleMakePrimary(image.id)}
          />
        ))}

        {remainingSlots > 0 && (
          <ProductImageSlot
            label={images.length === 0 ? "Upload cover" : "Add photo"}
            onSelectFiles={handleSelectFiles}
            onFileError={setUploadError}
          />
        )}
      </div>

      {uploadError && (
        <p role="alert" className="mt-2 text-sm text-error">
          {uploadError}
        </p>
      )}
    </div>
  );
}
