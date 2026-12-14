import Image from "next/image";
import { Folder } from "lucide-react";

// 9.6 CategoryThumbnail: 48px image preview, rounded corners.

type CategoryThumbnailProps = {
  src?: string;
  alt?: string;
  className?: string;
};

export function CategoryThumbnail({
  src,
  alt = "",
  className,
}: CategoryThumbnailProps) {
  const isLocalDataUrl =
    src !== undefined && (src.startsWith("blob:") || src.startsWith("data:"));

  return (
    <div
      className={[
        "relative flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border/80 bg-muted text-muted-foreground",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="48px"
          unoptimized={isLocalDataUrl}
          className="object-cover"
        />
      ) : (
        <Folder aria-hidden="true" className="size-5" />
      )}
    </div>
  );
}
