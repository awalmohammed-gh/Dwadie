"use client";

import { useStorePictures } from "@/components/store-website/useStorePictures";
import { Avatar } from "@/components/ui/Avatar";
import type { AvatarSize } from "@/lib/types";

// A store's logo in the approved Avatar, or its initials without one
// (17.18). Always beside the store's printed name, so screen readers skip it.
//
// Client Component: it shows the logo the vendor saved in this browser.

type StoreAvatarProps = {
  /** The store's address part, e.g. "amasfashion". */
  storeSlug: string;
  name: string;
  /** The logo the page was built with. Leave out when there is none. */
  logoSrc?: string;
  size: AvatarSize;
};

export function StoreAvatar({ storeSlug, name, logoSrc, size }: StoreAvatarProps) {
  const pictures = useStorePictures(storeSlug, { logo: logoSrc });

  return <Avatar name={name} src={pictures.logo} size={size} decorative />;
}
