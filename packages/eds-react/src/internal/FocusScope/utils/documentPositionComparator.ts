import type { UnorderedItem } from "../types";

export const documentPositionComparator = (
  a: UnorderedItem,
  b: UnorderedItem
) => {
  const position = a.node.compareDocumentPosition(b.node);

  if (
    position & Node.DOCUMENT_POSITION_FOLLOWING ||
    position & Node.DOCUMENT_POSITION_CONTAINED_BY
  ) {
    return -1;
  }

  if (
    position & Node.DOCUMENT_POSITION_PRECEDING ||
    position & Node.DOCUMENT_POSITION_CONTAINS
  ) {
    return 1;
  }

  return 0;
};
