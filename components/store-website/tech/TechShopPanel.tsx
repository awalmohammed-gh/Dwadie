import type { ReactNode } from "react";
import Image from "next/image";
import type { StoreCategoryLink } from "@/lib/types";

// The top of a Tech store's shop (17.58): the page's name in a panel of the
// store's main colour, like the homepage's deals, with the category's own photo
// on the right. The filters hang under it, in the same frame.
//
// No state: a plain part of TechShop.

type TechShopPanelProps = {
  title: string;
  description?: string;
  /** Its photo stands on the right. Left out on the whole shop. */
  category?: StoreCategoryLink;
  /** The strip of filters. Left out in a small shop. */
  children?: ReactNode;
};

// ── Styles ───────────────────────────────────────────────────

const frameStyles = "overflow-hidden rounded-xl border border-store-primary";
const panelStyles =
  "relative isolate flex flex-col justify-center bg-store-primary px-5 py-6 text-surface " +
  "sm:px-7 sm:py-7 lg:px-9 lg:py-8";
const withPhoto = "min-h-32 sm:min-h-44 lg:min-h-52";

// The photo fades into the panel, so the words never lie on it.
const photoAreaStyles = "absolute inset-y-0 right-0 -z-10 w-1/2 max-sm:w-2/5";
const photoFadeStyles =
  "absolute inset-0 bg-linear-to-r from-store-primary via-store-primary/45 via-35% to-transparent";

const titleStyles =
  "font-heading text-[1.75rem] leading-tight font-extrabold tracking-[-0.025em] wrap-break-word " +
  "sm:text-4xl lg:text-[2.75rem]";
const descriptionStyles = "mt-2 max-w-xl text-[15px] leading-6 text-surface/90 lg:text-base";
const besidePhoto = "max-w-[58%] sm:max-w-[48%]";

export function TechShopPanel({ title, description, category, children }: TechShopPanelProps) {
  const photo = category?.imageSrc;
  return (
    <div className={frameStyles}>
      <div className={photo === undefined ? panelStyles : `${panelStyles} ${withPhoto}`}>
        {photo !== undefined && (
          <div aria-hidden="true" className={photoAreaStyles}>
            <Image
              src={photo}
              alt=""
              fill
              priority
              sizes="(min-width: 1320px) 612px, 50vw"
              className="object-cover object-[75%_center]"
            />
            <div className={photoFadeStyles} />
          </div>
        )}
        <div className={photo === undefined ? undefined : besidePhoto}>
          <h1 className={titleStyles}>{title}</h1>
          {description !== undefined && description !== "" && (
            <p className={descriptionStyles}>{description}</p>
          )}
        </div>
      </div>
      {children}
    </div>
  );
}
