import { ImageUpload } from "@/components/onboarding/ImageUpload";
import type { UploadedImage } from "@/lib/onboarding";

// The cover upload (6.13): a full-width box at 3:1 on pale grey, the chosen
// cover shown inside it, and the details and "Remove" under it. Optional
// (CU2). Everything it does comes from the shared ImageUpload.
//
// Used inside the onboarding's Client Component (6.19, CU3), which keeps
// the chosen picture.

type CoverUploadProps = {
  /** The chosen cover, or null. */
  image: UploadedImage | null;
  /** Called with a picture that passed the checks. */
  onSelect: (file: File) => void;
  onRemove: () => void;
  /** For layout only. */
  className?: string;
};

// Covers are wide photos, so they may be bigger than logos (CU1).
const coverMaxMegabytes = 5;

export function CoverUpload({ image, onSelect, onRemove, className }: CoverUploadProps) {
  return (
    <ImageUpload
      label="Cover image (optional)"
      noun="cover image"
      name="cover"
      shape="wide"
      image={image}
      helperText={`1500 by 500 pixels works best. PNG, JPG or WebP, up to ${coverMaxMegabytes} MB.`}
      maxMegabytes={coverMaxMegabytes}
      onSelect={onSelect}
      onRemove={onRemove}
      className={className}
    />
  );
}
