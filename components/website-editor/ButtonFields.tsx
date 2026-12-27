import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { scentInPage, websiteLimits, type WebsiteChoice } from "@/lib/website-editor";

// A button on the store's website (17.11): its words, and the page it
// opens, chosen from the store's own pages, collections and products, so a
// button can never lead to a broken address.
//
// Server Component: no state. The tab's form keeps it.

type ButtonFieldsProps = {
  /** e.g. "Main button". */
  title: string;
  /** Used for the boxes' names: "buttonLabel" and "buttonPage". */
  name: string;
  label: string;
  /** The page as text (see lib/website-editor.ts). */
  page: string;
  onLabelChange: (label: string) => void;
  onPageChange: (page: string) => void;
  /** A grey line under the words' box. */
  helperText?: string;
  error?: string;
  categories: WebsiteChoice[];
  products: WebsiteChoice[];
};

// Side by side from 640px, lined up at the top.
const fieldsStyles = "grid items-start gap-4 sm:grid-cols-2";

export function ButtonFields({
  title,
  name,
  label,
  page,
  onLabelChange,
  onPageChange,
  helperText,
  error,
  categories,
  products,
}: ButtonFieldsProps) {
  // Listed only when the button opens one already, so saving keeps it.
  const scent = scentInPage(page);

  return (
    <div className={fieldsStyles}>
      <Input
        label={title}
        name={`${name}Label`}
        value={label}
        onChange={(event) => onLabelChange(event.target.value)}
        maxLength={websiteLimits.buttonLabel}
        placeholder="Shop now"
        helperText={helperText}
        error={error}
      />
      <Select
        label={`${title} opens`}
        name={`${name}Page`}
        value={page}
        onChange={(event) => onPageChange(event.target.value)}
      >
        <option value="shop">All products</option>
        {scent !== undefined && <option value={page}>{scent} scents</option>}
        <option value="about">Our story</option>
        <option value="contact">Contact</option>
        <option value="faq">Questions and answers</option>
        {categories.length > 0 && (
          <optgroup label="Collections">
            {categories.map((category) => (
              <option key={category.slug} value={`collection:${category.slug}`}>
                {category.name}
              </option>
            ))}
          </optgroup>
        )}
        {products.length > 0 && (
          <optgroup label="Products">
            {products.map((product) => (
              <option key={product.slug} value={`product:${product.slug}`}>
                {product.name}
              </option>
            ))}
          </optgroup>
        )}
      </Select>
    </div>
  );
}
