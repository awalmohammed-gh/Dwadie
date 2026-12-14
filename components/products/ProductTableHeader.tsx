// 8.7 ProductTableHeader: Muted background, 12px semibold column names, 48px height.

const columnHeaderBase =
  "h-12 px-4 text-xs font-semibold tracking-wide text-muted-foreground";

export function ProductTableHeader() {
  return (
    <thead className="border-b border-border bg-muted/75">
      <tr>
        <th scope="col" className={`${columnHeaderBase} text-left`}>
          Product
        </th>
        <th scope="col" className={`${columnHeaderBase} text-left`}>
          Category
        </th>
        <th scope="col" className={`${columnHeaderBase} text-left`}>
          Price
        </th>
        <th scope="col" className={`${columnHeaderBase} text-left`}>
          Status
        </th>
        <th scope="col" className={`${columnHeaderBase} text-left`}>
          Availability
        </th>
        <th scope="col" className={`${columnHeaderBase} text-right`}>
          <span className="sr-only">Actions</span>
        </th>
      </tr>
    </thead>
  );
}
