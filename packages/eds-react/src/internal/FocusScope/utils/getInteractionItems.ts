import type {
  Name,
  Tabbable,
  Sort,
  Cache,
  UnorderedItem,
  Item,
} from "../types";
import { documentPositionComparator } from "../utils/documentPositionComparator";

type GetInteractionItemsArgs = Cache &
  Name &
  Partial<Tabbable<"first">> &
  Partial<Sort>;

export const getInteractionItems = ({
  cache,
  name,
  tabbable,
  sort = "document",
}: GetInteractionItemsArgs): Item[] => {
  const entries = [...cache.entries()];

  const unorderedItems = entries.reduce<UnorderedItem[]>(
    (items, [, groups]) => {
      const group = groups[name];

      if (group === undefined) return items;

      const { tabbables, skip, ...rest } = group;

      if (skip) return items;

      const traversible = tabbable && tabbables.length > 0;

      if (traversible) {
        items.push(
          ...tabbables.map(node => ({
            ...rest,
            node,
            parent: rest.node,
          }))
        );
      } else {
        items.push({
          ...rest,
          parent: null,
        });
      }

      return items;
    },
    []
  );
  const sortedItems = unorderedItems.sort(
    sort === "document"
      ? documentPositionComparator
      : (a, b) => (a.index || 0) - (b.index || 0)
  );
  const items = sortedItems.map<Item>((item, index) => {
    const first =
      index === 0
        ? true
        : item.parent === null
          ? false
          : sortedItems[index - 1].parent !== item.parent;
    const last =
      index === sortedItems.length - 1
        ? true
        : item.parent === null
          ? false
          : sortedItems[index + 1].parent !== item.parent;

    return { ...item, first, last };
  });

  return items;
};
