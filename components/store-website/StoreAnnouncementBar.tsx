// The thin bar above a store website's header (16.7): one short message
// from the store, such as "Free delivery in Accra on orders over GH₵300".
// The store's accent colour with dark text (VS15), centred. A store with
// no message has no bar.
//
// Server Component: no state.

type StoreAnnouncementBarProps = {
  /** The message. */
  message: string;
};

// The accent colour, dark 13px medium text, 8px above and below (10px
// from 640px), centred, wrapping on small screens.
const barStyles =
  "bg-store-accent px-4 py-2 text-center text-[13px] leading-5 font-medium " +
  "text-foreground sm:py-2.5";

export function StoreAnnouncementBar({ message }: StoreAnnouncementBarProps) {
  // A plain paragraph: it is part of the page, read once in order, and
  // not announced again as it never changes.
  return <p className={barStyles}>{message}</p>;
}
