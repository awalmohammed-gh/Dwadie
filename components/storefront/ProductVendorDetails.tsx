import type { ReactNode } from "react";
import { ArtisanProductDetails } from "@/components/store-website/artisan/ArtisanProductDetails";
import { BoutiqueProductDetails } from "@/components/store-website/boutique/BoutiqueProductDetails";
import { FreshProductDetails } from "@/components/store-website/fresh/FreshProductDetails";
import { shopperDetails, type ShopperDetails } from "@/lib/product-details";
import type { StoreTemplateId, VendorProduct } from "@/lib/types";

// The details a vendor filled in for a product (18.3), in the look of the
// store's template. A product without details shows nothing.
//
// Beauty shows them in its tabs (BeautyProductTabs), Fragrance in its scent
// panel (FragranceProfile) and Tech in its data sheet (TechProductDetails).

type ProductVendorDetailsProps = {
  product: VendorProduct;
  templateId: StoreTemplateId;
  /** For layout only (outer spacing). */
  className?: string;
};

type DetailsDesign = (props: { details: ShopperDetails }) => ReactNode;

const designs: Partial<Record<StoreTemplateId, DetailsDesign>> = {
  boutique: BoutiqueProductDetails,
  fresh: FreshProductDetails,
  artisan: ArtisanProductDetails,
};

export function ProductVendorDetails({
  product,
  templateId,
  className,
}: ProductVendorDetailsProps) {
  const details = shopperDetails(product);
  const hasDetails = details.short.length > 0 || details.long.length > 0;
  const Design = designs[templateId];
  if (!hasDetails || Design === undefined) {
    return null;
  }

  return (
    <div className={className}>
      <Design details={details} />
    </div>
  );
}
