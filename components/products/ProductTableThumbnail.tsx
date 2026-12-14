import Image from "next/image";
import { Package } from "lucide-react";

// 8.9 ProductTableThumbnail: 44 × 44px image, 8px radius and fallback.

type ProductTableThumbnailProps = {
  src?: string;
  alt?: string;
};

export function ProductTableThumbnail({
  src,
  alt = "",
}: ProductTableThumbnailProps) {
  const isLocalDataUrl =
    src !== undefined && (src.startsWith("blob:") || src.startsWith("data:"));

  return (
    <div className="relative flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border/80 bg-muted text-muted-foreground">
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="44px"
          unoptimized={isLocalDataUrl}
          className="object-cover"
        />
      ) : (
        <Package aria-hidden="true" className="size-5" />
      )}
    </div>
  );
}
