import { ProductSelectBox } from "@/components/products/ProductSelectBox";

// The product list's column names (8.7, new columns in 18.1).

type ProductTableHeaderProps = {
  /** Every product shown is chosen. */
  allSelected: boolean;
  /** Some of the products shown are chosen, but not all. */
  someSelected: boolean;
  onSelectAll: (selected: boolean) => void;
};

const headingStyles =
  "h-11 px-3 text-left text-[13px] font-semibold whitespace-nowrap text-muted-foreground";

export function ProductTableHeader({
  allSelected,
  someSelected,
  onSelectAll,
}: ProductTableHeaderProps) {
  return (
    <thead className="border-b border-border bg-muted/60">
      <tr>
        <th scope="col" className="w-12 pl-2">
          <ProductSelectBox
            label="Select every product shown"
            checked={allSelected}
            isPartial={someSelected}
            onChange={onSelectAll}
          />
        </th>
        <th scope="col" className={headingStyles}>
          Product
        </th>
        <th scope="col" className={headingStyles}>
          Price
        </th>
        <th scope="col" className={headingStyles}>
          Stock
        </th>
        <th scope="col" className={headingStyles}>
          Status
        </th>
        <th scope="col" className={`${headingStyles} hidden @[50rem]:table-cell`}>
          Sold in
        </th>
        <th scope="col" className={`${headingStyles} hidden @[58rem]:table-cell`}>
          Last updated
        </th>
        <th scope="col" className="w-14 pr-2">
          <span className="sr-only">Actions</span>
        </th>
      </tr>
    </thead>
  );
}
