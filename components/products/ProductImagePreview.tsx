import Image from "next/image";
import { Star, Trash2 } from "lucide-react";

// 8.22 ProductImagePreview: Square cropped image, primary indicator and remove action.

type ProductImagePreviewProps = {
  src: string;
  alt?: string;
  isPrimary?: boolean;
  onRemove: () => void;
  onMakePrimary?: () => void;
};

export function ProductImagePreview({
  src,
  alt = "Product image",
  isPrimary = false,
  onRemove,
  onMakePrimary,
}: ProductImagePreviewProps) {
  const isLocalUrl = src.startsWith("blob:") || src.startsWith("data:");

  return (
    <div className="group relative aspect-square w-full overflow-hidden rounded-xl border border-border bg-muted">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 640px) 160px, 45vw"
        unoptimized={isLocalUrl}
        className="object-cover"
      />

      {/* Primary indicator or Set primary button */}
      <div className="absolute top-2 left-2 z-10">
        {isPrimary ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-primary px-2.5 py-0.5 text-[11px] font-semibold text-surface shadow-xs">
            <Star aria-hidden="true" className="size-3 fill-accent text-accent" />
            Primary
          </span>
        ) : (
          onMakePrimary && (
            <button
              type="button"
              onClick={onMakePrimary}
              className="inline-flex items-center rounded-full bg-surface/90 px-2.5 py-0.5 text-[11px] font-semibold text-foreground shadow-xs backdrop-blur-xs transition-colors hover:bg-surface"
            >
              Set primary
            </button>
          )
        )}
      </div>

      {/* Remove action */}
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove ${isPrimary ? "primary " : ""}product photo`}
        className="absolute top-2 right-2 z-10 inline-flex size-8 items-center justify-center rounded-lg bg-surface/92 text-error-hover shadow-xs backdrop-blur-xs transition-colors hover:bg-error-soft"
      >
        <Trash2 aria-hidden="true" className="size-4" />
      </button>
    </div>
  );
}
