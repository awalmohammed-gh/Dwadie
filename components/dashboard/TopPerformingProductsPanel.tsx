import { useId } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatCount, sampleTopProducts } from "@/lib/dashboard";

// "Top performing products" on the overview: a small table of the most
// viewed products, with their views, WhatsApp clicks and availability, and a
// "View all" link to the products page.
// Server Component: no state.

// ── Styles ───────────────────────────────────────────────────

// The same white card as the others.
const cardStyles = "rounded-xl border border-border bg-surface p-5";

// Heading on the left, "View all" on the right.
const headerRow = "flex items-center justify-between gap-3";

const titleStyles = "font-heading text-base font-bold text-foreground";

// 12px dark green text link with an arrow, underlined on hover.
const viewAllLinkStyles =
  "inline-flex items-center gap-1 rounded-xs text-xs font-semibold text-primary " +
  "underline-offset-4 hover:underline";

// The table scrolls sideways on screens narrower than 460px, so its columns
// are never squashed.
const scrollBox = "mt-3.5 overflow-x-auto";
const tableStyles = "w-full min-w-[460px] border-collapse text-left";

// Header row: 12px grey column names over a grey line.
const headerRowStyles = "border-b border-border text-xs font-medium text-muted-foreground";
const headerCellStyles = "pb-2.5 font-medium";

// A thin light grey line between product rows.
const bodyStyles = "divide-y divide-border/75";

// 13.5px text in each row; 10px above and below each cell, 16px to the
// right of every column but the last.
const productRowStyles = "text-[13.5px] text-foreground";
const cellStyles = "py-2.5 pr-4";
const numberCellStyles = "py-2.5 pr-4 tabular-nums";
const lastCellStyles = "py-2.5";

// Product cell: a 44 by 34px photo, then the name.
const productCellContent = "flex items-center gap-3";
const thumbnailStyles = "relative h-8.5 w-11 shrink-0 overflow-hidden rounded-md bg-muted";
const productNameStyles = "font-medium text-foreground";

// Availability: a light green pill (#E6F3D8) with dark green text (#2C6619).
const availabilityPillStyles =
  "inline-flex items-center rounded-full bg-[#e6f3d8] px-2.5 py-0.5 " +
  "text-xs font-medium text-[#2c6619]";

export function TopPerformingProductsPanel() {
  // A unique id, so the heading can name the section.
  const headingId = useId();

  return (
    <section aria-labelledby={headingId} className={cardStyles}>
      <div className={headerRow}>
        <h2 id={headingId} className={titleStyles}>
          Top performing products
        </h2>

        <Link href="/dashboard/products" className={viewAllLinkStyles}>
          View all
          <ArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      </div>

      <div className={scrollBox}>
        <table className={tableStyles}>
          <thead>
            <tr className={headerRowStyles}>
              <th scope="col" className={headerCellStyles}>
                Product
              </th>
              <th scope="col" className={headerCellStyles}>
                Views
              </th>
              <th scope="col" className={headerCellStyles}>
                WhatsApp clicks
              </th>
              <th scope="col" className={headerCellStyles}>
                Availability
              </th>
            </tr>
          </thead>
          <tbody className={bodyStyles}>
            {sampleTopProducts.map((product) => (
              <tr key={product.id} className={productRowStyles}>
                <td className={cellStyles}>
                  <div className={productCellContent}>
                    {/* alt="": the name is printed right next to the photo. */}
                    <div className={thumbnailStyles}>
                      <Image
                        src={product.imageSrc}
                        alt=""
                        fill
                        sizes="44px"
                        className="object-cover"
                      />
                    </div>
                    <span className={productNameStyles}>{product.name}</span>
                  </div>
                </td>
                <td className={numberCellStyles}>{formatCount(product.views)}</td>
                <td className={numberCellStyles}>
                  {formatCount(product.whatsappClicks)}
                </td>
                <td className={lastCellStyles}>
                  <span className={availabilityPillStyles}>{product.availability}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
