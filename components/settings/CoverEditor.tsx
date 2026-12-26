import Image from "next/image";
import { CoverUpload } from "@/components/onboarding/CoverUpload";
import { SettingsSection } from "@/components/settings/SettingsSection";
import { UnreadablePictureNote } from "@/components/settings/UnreadablePictureNote";
import { UnsavedPictureNote } from "@/components/settings/UnsavedPictureNote";
import type { UploadedImage } from "@/lib/onboarding";

// The store's cover (12.7): the approved wide cover box (6.13), showing the
// cover on screen now, with "Replace" and "Remove" under it (SET2).
//
// After choosing a new cover, the new one shows in the box as a preview,
// and the saved one shows small above it as "Current cover", so the two
// can be compared before saving.
//
// Server Component: no state. The branding form keeps the pictures.

type CoverEditorProps = {
  /** The cover on screen now, or null. */
  image: UploadedImage | null;
  /** The last saved cover, or null. */
  savedImage: UploadedImage | null;
  /** Whether the last chosen file could not be opened (17.18). */
  couldNotRead?: boolean;
  onSelect: (file: File) => void;
  onRemove: () => void;
};

// ── Styles ───────────────────────────────────────────────────

// "Current cover" and its small picture, 16px above the box.
const currentStyles = "mb-4";
const currentLabelStyles = "mb-2 text-sm font-medium text-muted-foreground";

// The small saved cover: 160px wide, the cover box's 3 to 1 shape.
const currentPictureStyles =
  "relative aspect-3/1 w-40 overflow-hidden rounded-lg border border-border bg-muted";

export function CoverEditor({
  image,
  savedImage,
  couldNotRead = false,
  onSelect,
  onRemove,
}: CoverEditorProps) {
  const isChanged = image !== savedImage;
  const isRemoved = image === null && savedImage !== null;
  const isReplacing = image !== null && savedImage !== null && isChanged;

  return (
    <SettingsSection
      title="Cover image"
      description="Shown on your shop's card in the marketplace and beside Our story on your website. The picture at the top of your homepage is chosen in Storefront."
    >
      {isReplacing && (
        <div className={currentStyles}>
          <p className={currentLabelStyles}>Current cover</p>
          <div className={currentPictureStyles}>
            {/* unoptimized: the picture may be a preview on this device only. */}
            <Image src={savedImage.previewUrl} alt="" fill unoptimized sizes="160px" className="object-cover" />
          </div>
        </div>
      )}

      <CoverUpload image={image} onSelect={onSelect} onRemove={onRemove} />
      <UnreadablePictureNote show={couldNotRead} />
      {isChanged && <UnsavedPictureNote noun="cover" isRemoved={isRemoved} className="mt-3" />}
    </SettingsSection>
  );
}
