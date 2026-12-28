// The numbers beside the wishlist and the cart in a store website's header
// (16.9): a small circle, hidden at 0. The circle itself is silent, so the
// link's name says the number.

const largestShownCount = 99;

/** "Wishlist, empty", "Wishlist, 1 product", "Wishlist, 4 products". */
export function countLabel(name: string, count: number, singular: string, plural: string): string {
  if (count < 1) {
    return `${name}, empty`;
  }
  if (count === 1) {
    return `${name}, 1 ${singular}`;
  }
  return `${name}, ${count} ${plural}`;
}

/** The number in the circle: the count, or "99+". */
export function countText(count: number): string {
  if (count > largestShownCount) {
    return `${largestShownCount}+`;
  }
  return String(count);
}
