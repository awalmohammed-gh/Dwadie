import { useId } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatCount, sampleTopProducts } from "@/lib/dashboard";

export function TopPerformingProductsPanel() {
  const headingId = useId();

  return (
    <section
      aria-labelledby={headingId}
      className="rounded-xl border border-border bg-surface p-5"
    >
      <div className="flex items-center justify-between gap-3">
        <h2
          id={headingId}
          className="font-heading text-base font-bold text-foreground"
        >
          Top performing products
        </h2>

        <Link
          href="/dashboard/products"
          className="inline-flex items-center gap-1 rounded-xs text-xs font-semibold text-primary underline-offset-4 hover:underline"
        >
          View all
          <ArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      </div>

      <div className="mt-3.5 overflow-x-auto">
        <table className="w-full min-w-[460px] border-collapse text-left">
          <thead>
            <tr className="border-b border-border text-xs font-medium text-muted-foreground">
              <th scope="col" className="pb-2.5 font-medium">
                Product
              </th>
              <th scope="col" className="pb-2.5 font-medium">
                Views
              </th>
              <th scope="col" className="pb-2.5 font-medium">
                WhatsApp clicks
              </th>
              <th scope="col" className="pb-2.5 font-medium">
                Availability
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/75">
            {sampleTopProducts.map((product) => (
              <tr key={product.id} className="text-[13.5px] text-foreground">
                <td className="py-2.5 pr-4">
                  <div className="flex items-center gap-3">
                    <div className="relative h-8.5 w-11 shrink-0 overflow-hidden rounded-md bg-muted">
                      <Image
                        src={product.imageSrc}
                        alt=""
                        fill
                        sizes="44px"
                        className="object-cover"
                      />
                    </div>
                    <span className="font-medium text-foreground">
                      {product.name}
                    </span>
                  </div>
                </td>
                <td className="py-2.5 pr-4 tabular-nums">
                  {formatCount(product.views)}
                </td>
                <td className="py-2.5 pr-4 tabular-nums">
                  {formatCount(product.whatsappClicks)}
                </td>
                <td className="py-2.5">
                  <span className="inline-flex items-center rounded-full bg-[#e6f3d8] px-2.5 py-0.5 text-xs font-medium text-[#2c6619]">
                    {product.availability}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
