import Image from "next/image";
import { Check } from "lucide-react";
import { storeHeroDesigns } from "@/lib/store-heroes";
import { templateDefinitionFor } from "@/lib/store-templates";
import type { StoreHeroStyle, StoreTemplateId } from "@/lib/types";

// How a store's homepage opens (17.36): four designs, each drawn small in the
// chosen template's colours with the store's own photo, so a vendor picks by
// looking and not by reading.
//
// Store setup and the Branding settings use it. No state: each passes the
// choice and is told of each change.

type HeroStylePickerProps = {
  value: StoreHeroStyle;
  /** The designs that suit the store (recommendedHeroStyles). */
  recommended: StoreHeroStyle[];
  /** Its colours are used in the drawings. */
  templateId: StoreTemplateId;
  /** The store's cover, or a sample. */
  coverSrc: string;
  /** Three product photos for the drawings. */
  productPhotos: string[];
  /** Radio group name, so two pickers never collide. */
  name: string;
  onChange: (style: StoreHeroStyle) => void;
};

// ── Styles ───────────────────────────────────────────────────

const cardStyles =
  "group relative block cursor-pointer rounded-xl border border-border bg-surface p-2.5 " +
  "transition-colors duration-150 hover:border-input " +
  "has-checked:border-primary has-checked:bg-primary-soft/45 has-checked:ring-1 " +
  "has-checked:ring-primary " +
  "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary";

const drawingStyles = "block aspect-[16/9] overflow-hidden rounded-lg border border-border";

const tickStyles =
  "grid size-5 shrink-0 place-items-center rounded-full border border-input bg-surface " +
  "text-transparent " +
  "group-has-checked:border-primary group-has-checked:bg-primary group-has-checked:text-surface";

const recommendedStyles =
  "mt-2 inline-flex rounded-full bg-accent px-2 py-0.5 text-[11px] font-semibold text-primary";

// ── The drawings ─────────────────────────────────────────────

/** A photo that fills its box. */
function Photo({ src, className }: { src: string; className: string }) {
  return (
    <span className={`relative block overflow-hidden ${className}`}>
      <Image
        src={src}
        alt=""
        fill
        // A picture chosen on this device can't be resized by the site.
        unoptimized={!src.startsWith("/")}
        sizes="260px"
        className="object-cover object-[80%_center]"
      />
    </span>
  );
}

/** A heading, a line of words and a button, as bars. */
function Words({ colour, buttonColour }: { colour: string; buttonColour: string }) {
  return (
    <span className="flex flex-col items-start gap-1" style={{ color: colour }}>
      <span className="block h-1.5 w-10 rounded-full bg-current @min-[25rem]:w-12" />
      <span className="block h-1.5 w-7 rounded-full bg-current" />
      <span className="mt-0.5 block h-1 w-9 rounded-full @min-[25rem]:w-13 bg-current opacity-45" />
      <span className="mt-1 block h-2.5 w-6 rounded-xs @min-[25rem]:w-8" style={{ backgroundColor: buttonColour }} />
    </span>
  );
}

type DrawingProps = Pick<HeroStylePickerProps, "templateId" | "coverSrc" | "productPhotos"> & {
  style: StoreHeroStyle;
};

const white = "#FFFFFF";
const ink = "#1F2A27";

function Drawing({ style, templateId, coverSrc, productPhotos }: DrawingProps) {
  const { primary, action, band, page } = templateDefinitionFor(templateId).palette;

  if (style === "photo") {
    return (
      <span className={`${drawingStyles} relative isolate`} style={{ backgroundColor: primary }}>
        <Photo src={coverSrc} className="absolute! inset-y-0 right-0 -z-10 w-3/4" />
        <span
          className="absolute inset-0 -z-10"
          style={{
            backgroundImage: `linear-gradient(90deg, ${primary} 28%, transparent 70%)`,
          }}
        />
        <span className="flex h-full items-center pl-3">
          <Words colour={white} buttonColour={white} />
        </span>
      </span>
    );
  }

  if (style === "split") {
    return (
      <span className={`${drawingStyles} grid! grid-cols-2`} style={{ backgroundColor: band }}>
        <span className="flex items-center pl-3">
          <Words colour={ink} buttonColour={action} />
        </span>
        <Photo src={coverSrc} className="h-full" />
      </span>
    );
  }

  if (style === "banners") {
    return (
      <span
        className={`${drawingStyles} grid! grid-cols-[2fr_1fr] gap-1 p-1`}
        style={{ backgroundColor: page }}
      >
        <span
          className="relative isolate flex items-center overflow-hidden rounded-xs pl-2"
          style={{ backgroundColor: primary }}
        >
          <Photo src={coverSrc} className="absolute! inset-y-0 right-0 -z-10 w-1/2" />
          <Words colour={white} buttonColour={white} />
        </span>
        <span className="grid grid-rows-2 gap-1">
          {productPhotos.slice(0, 2).map((src) => (
            <Photo key={src} src={src} className="rounded-xs" />
          ))}
        </span>
      </span>
    );
  }

  return (
    <span
      className={`${drawingStyles} flex! flex-col justify-between p-2`}
      style={{ backgroundColor: band }}
    >
      <span className="flex items-end justify-between" style={{ color: ink }}>
        <span className="flex flex-col gap-1">
          <span className="block h-1.5 w-14 rounded-full bg-current" />
          <span className="block h-1.5 w-9 rounded-full bg-current" />
        </span>
        <span className="block h-2.5 w-8 rounded-xs" style={{ backgroundColor: action }} />
      </span>
      <span className="grid h-3/5 grid-cols-3 items-end gap-1">
        {productPhotos.slice(0, 3).map((src, index) => (
          <Photo
            key={src}
            src={src}
            className={index === 1 ? "h-4/5 rounded-xs" : "h-full rounded-xs"}
          />
        ))}
      </span>
    </span>
  );
}

// ── The picker ───────────────────────────────────────────────

export function HeroStylePicker({
  value,
  recommended,
  name,
  onChange,
  ...drawing
}: HeroStylePickerProps) {
  return (
    <fieldset className="@container">
      <legend className="sr-only">Choose how your homepage opens</legend>

      <div className="grid gap-2.5 @min-[15rem]:grid-cols-2 @min-[25rem]:gap-3">
        {storeHeroDesigns.map(({ id, label, description }) => (
          <label key={id} className={cardStyles}>
            <input
              type="radio"
              name={name}
              value={id}
              checked={id === value}
              onChange={() => onChange(id)}
              className="sr-only"
            />
            <span aria-hidden="true">
              <Drawing style={id} {...drawing} />
            </span>
            <span className="mt-2.5 flex items-start justify-between gap-2 px-0.5">
              <span className="font-heading text-sm font-bold text-foreground">{label}</span>
              <span aria-hidden="true" className={tickStyles}>
                <Check className="size-3" strokeWidth={3} />
              </span>
            </span>
            <span className="mt-0.5 block px-0.5 text-xs leading-4.5 text-muted-foreground">
              {description}
            </span>
            {recommended.includes(id) && <span className={recommendedStyles}>Recommended</span>}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
