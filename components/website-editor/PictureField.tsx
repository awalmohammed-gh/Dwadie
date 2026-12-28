"use client";

import { useEffect, useRef, useState } from "react";
import { ImageUpload } from "@/components/onboarding/ImageUpload";
import { UnreadablePictureNote } from "@/components/settings/UnreadablePictureNote";
import { Input } from "@/components/ui/Input";
import type { UploadedImage } from "@/lib/onboarding";
import { websiteLimits } from "@/lib/website-editor";
import { preparePicture } from "@/lib/website-picture";

// A picture on the store's website and the words that describe it (17.10):
// the approved upload box, then "Describe the picture" once there is one.
//
// The description is read to people who cannot see the picture. A new
// picture empties it, so it never describes the old one.
//
// Client Component: it gets the chosen file ready.

type PictureFieldProps = {
  /** Used for the boxes' names: "picture" and "pictureDescription". */
  name: string;
  picture: UploadedImage | null;
  description: string;
  /** Both at once: a new picture's description starts empty. */
  onChange: (picture: UploadedImage | null, description: string) => void;
  /** The description's message. */
  error?: string;
};

const pictureMaxMegabytes = 10;

// The description 16px under the picture.
const descriptionSpacing = "mt-4";

export function PictureField({
  name,
  picture,
  description,
  onChange,
  error,
}: PictureFieldProps) {
  const [couldNotRead, setCouldNotRead] = useState(false);

  // Getting a picture ready takes a moment. The vendor may type in another box
  // meanwhile, so the picture goes to the newest onChange, which knows that.
  const newestOnChange = useRef(onChange);
  useEffect(() => {
    newestOnChange.current = onChange;
  });

  async function choosePicture(file: File) {
    const address = await preparePicture(file);
    setCouldNotRead(address === undefined);
    if (address !== undefined) {
      newestOnChange.current({ fileName: file.name, previewUrl: address }, "");
    }
  }

  function removePicture() {
    setCouldNotRead(false);
    onChange(null, "");
  }

  return (
    <div>
      <ImageUpload
        label="Picture (optional)"
        noun="picture"
        name={name}
        shape="wide"
        image={picture}
        helperText={`Your website may trim the edges to fit. PNG, JPG or WebP, up to ${pictureMaxMegabytes} MB.`}
        maxMegabytes={pictureMaxMegabytes}
        onSelect={choosePicture}
        onRemove={removePicture}
      />
      <UnreadablePictureNote show={couldNotRead} />

      {picture !== null && (
        <Input
          label="Describe the picture"
          name={`${name}Description`}
          value={description}
          onChange={(event) => onChange(picture, event.target.value)}
          maxLength={websiteLimits.pictureDescription}
          helperText="Read aloud to people who can't see it, e.g. A woman in a yellow Ankara dress."
          error={error}
          className={descriptionSpacing}
        />
      )}
    </div>
  );
}
