"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { ProductForm } from "@/components/products/ProductForm";
import { useVendorProducts } from "@/components/products/useVendorProducts";
import { productFromForm } from "@/lib/product-form";
import { freeName } from "@/lib/product-list";
import type { ProductFormValues } from "@/lib/types";

// The dashboard's "Add product" page (18.1): the form, and putting what it
// saves in the vendor's list.
//
// Client Component: the list lives in the browser until the backend exists.

export function NewProductView() {
  const { readProducts, setProducts } = useVendorProducts();
  /** The product this form has already added, if any. */
  const savedId = useRef<string>(undefined);
  const [formNumber, setFormNumber] = useState(1);

  // Next.js keeps this page while the vendor is on another one. After a
  // product is saved, "Add product" should open an empty form again; one that
  // isn't saved yet is kept as it was.
  useLayoutEffect(() => {
    return () => {
      if (savedId.current !== undefined) {
        savedId.current = undefined;
        setFormNumber((number) => number + 1);
      }
    };
  }, []);

  function save(values: ProductFormValues) {
    const products = readProducts();
    const updatedAt = new Date().toISOString();
    const previous = products.find(({ id }) => id === savedId.current);

    // Saved before, then changed and saved again: the same product.
    if (previous !== undefined) {
      const changed = productFromForm(values, previous.id, updatedAt);
      setProducts(products.map((product) => (product.id === previous.id ? changed : product)));
      return;
    }

    const id = freeName(
      `prod-${values.slug}`,
      products.map((product) => product.id),
    );
    savedId.current = id;
    setProducts([productFromForm(values, id, updatedAt), ...products]);
  }

  return (
    <ProductForm
      key={formNumber}
      otherProducts={() => readProducts().filter(({ id }) => id !== savedId.current)}
      onSave={save}
    />
  );
}
