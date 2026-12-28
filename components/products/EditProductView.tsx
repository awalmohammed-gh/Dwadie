"use client";

import { useState } from "react";
import { PackageX } from "lucide-react";
import { useDashboardHref } from "@/components/dashboard/VendorDashboardProvider";
import { ProductForm } from "@/components/products/ProductForm";
import { useVendorProducts } from "@/components/products/useVendorProducts";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { EmptyState } from "@/components/ui/EmptyState";
import { productFromForm } from "@/lib/product-form";
import type { ProductFormValues } from "@/lib/types";

// The dashboard's "Edit product" page (18.1): finds the product in the
// vendor's list, which may have copies and new products the server doesn't
// know, and puts the changes back in it.
//
// Client Component: the list lives in the browser until the backend exists.

export function EditProductView({ productId }: { productId: string }) {
  const dashboardHref = useDashboardHref();
  const { products, setProducts } = useVendorProducts();
  const current = products.find(({ id }) => id === productId);

  // The product as this form last knew it. Another page can change it while
  // Next.js keeps this one, e.g. "Unpublish" in the list: the form then starts
  // again from the changed product.
  const [known, setKnown] = useState(current);
  const [formNumber, setFormNumber] = useState(1);
  const [isDeletedHere, setIsDeletedHere] = useState(false);
  if (current !== undefined && current !== known) {
    setKnown(current);
    setFormNumber(formNumber + 1);
  }

  function save(values: ProductFormValues) {
    const changed = productFromForm(values, productId, new Date().toISOString());
    setKnown(changed);
    setProducts(products.map((product) => (product.id === productId ? changed : product)));
  }

  function deleteProduct() {
    setIsDeletedHere(true);
    setProducts(products.filter(({ id }) => id !== productId));
  }

  if (known === undefined || (current === undefined && !isDeletedHere)) {
    return (
      <div className="rounded-xl border border-border bg-surface">
        <EmptyState
          icon={<PackageX />}
          title="This product isn't here"
          description="It may have been deleted, or the link may be wrong."
          action={<ButtonLink href={dashboardHref("/products")}>See your products</ButtonLink>}
          className="px-4 py-14"
        />
      </div>
    );
  }

  return (
    <ProductForm
      key={formNumber}
      product={known}
      otherProducts={() => products.filter(({ id }) => id !== productId)}
      onSave={save}
      onDelete={deleteProduct}
    />
  );
}
