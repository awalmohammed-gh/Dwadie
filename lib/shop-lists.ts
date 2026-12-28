// A list each shop has while its dashboard is open, such as its products or
// its categories (18.1, 18.5, 18.9).
//
// One list per shop, outside React, so a shop's pages always agree and a
// change in one shop never reaches another. Nothing is saved: a refresh
// brings the sample data back.
//
// TEMPORARY until the backend, which will keep the lists and give them to the
// shop's website and the marketplace too.

export type ShopLists<Item> = {
  /** A shop's list now. `startingItems` are the ones its page came with. */
  read: (storeSlug: string, startingItems: Item[]) => Item[];
  /** Starts telling a part about changes, and returns how to stop. */
  subscribe: (listener: () => void) => () => void;
  /** Puts a shop's new list in place and tells every part. */
  set: (storeSlug: string, items: Item[]) => void;
};

export function createShopLists<Item>(): ShopLists<Item> {
  /** The shops' lists by store link, from the first time each is read. */
  const itemsByShop = new Map<string, Item[]>();

  /** The parts showing the lists, told after every change. */
  const listeners = new Set<() => void>();

  return {
    read(storeSlug, startingItems) {
      const items = itemsByShop.get(storeSlug);
      if (items === undefined) {
        itemsByShop.set(storeSlug, startingItems);
        return startingItems;
      }
      return items;
    },

    subscribe(listener) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },

    set(storeSlug, items) {
      itemsByShop.set(storeSlug, items);
      for (const listener of listeners) {
        listener();
      }
    },
  };
}
