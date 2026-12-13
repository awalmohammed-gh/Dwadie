import { ImageUpload } from "@/components/onboarding/ImageUpload";
import type { UploadedImage } from "@/lib/onboarding";

// The logo upload (6.12): a 120px square box with a dashed edge, the chosen
// logo shown inside it, and a "Remove" button beside it. Optional (LU2).
// Everything it does comes from the shared ImageUpload.
//
// Used inside the onboarding's Client Component (6.19, LU3), which keeps
// the chosen picture.

type LogoUploadProps = {
  /** The chosen logo, or null. */
  image: UploadedImage | null;
  /** Called with a picture that passed the checks. */
  onSelect: (file: File) => void;
  onRemove: () => void;
  /** For layout only. */
  className?: string;
};

// Logos are small pictures (LU1).
const logoMaxMegabytes = 2;

export function LogoUpload({ image, onSelect, onRemove, className }: LogoUploadProps) {
  return (
    <ImageUpload
      label="Logo (optional)"
      noun="logo"
      name="logo"
      shape="square"
      image={image}
      helperText={`A square image works best. PNG, JPG or WebP, up to ${logoMaxMegabytes} MB.`}
      maxMegabytes={logoMaxMegabytes}
      onSelect={onSelect}
      onRemove={onRemove}
      className={className}
    />
  );
}
