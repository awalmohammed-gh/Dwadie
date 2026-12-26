import { LogoUpload } from "@/components/onboarding/LogoUpload";
import { SettingsSection } from "@/components/settings/SettingsSection";
import { UnreadablePictureNote } from "@/components/settings/UnreadablePictureNote";
import { UnsavedPictureNote } from "@/components/settings/UnsavedPictureNote";
import type { UploadedImage } from "@/lib/onboarding";

// The store's logo (12.6): the current logo in the approved 120px square
// box (6.12), with "Replace" and "Remove" beside it once there is one
// (SET2). With no logo, the box itself chooses one.
//
// A changed logo shows a note until it is saved, as the picture is only a
// preview until then.
//
// Server Component: no state. The branding form keeps the pictures.

type LogoEditorProps = {
  /** The logo on screen now, or null. */
  image: UploadedImage | null;
  /** The last saved logo, or null. */
  savedImage: UploadedImage | null;
  /** Whether the last chosen file could not be opened (17.18). */
  couldNotRead?: boolean;
  onSelect: (file: File) => void;
  onRemove: () => void;
};

export function LogoEditor({
  image,
  savedImage,
  couldNotRead = false,
  onSelect,
  onRemove,
}: LogoEditorProps) {
  const isChanged = image !== savedImage;
  const isRemoved = image === null && savedImage !== null;

  return (
    <SettingsSection
      title="Logo"
      description="Shown beside your store's name on your website, in the marketplace and in carts."
    >
      <LogoUpload image={image} onSelect={onSelect} onRemove={onRemove} />
      <UnreadablePictureNote show={couldNotRead} />
      {isChanged && <UnsavedPictureNote noun="logo" isRemoved={isRemoved} className="mt-3" />}
    </SettingsSection>
  );
}
