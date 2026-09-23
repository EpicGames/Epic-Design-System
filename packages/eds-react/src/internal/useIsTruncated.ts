import React from "react";

// found at https://dev.to/tmikeschu/testing-element-dimensions-without-the-browser-5532

const isTruncated = <T extends HTMLElement>(node: T | null) =>
  node ? node.offsetWidth < node.scrollWidth : false;

export const useIsTruncated = <T extends HTMLElement>(
  ref: React.RefObject<T | null>
): [boolean, () => void] => {
  // since the ref is null at first, we need a stateful value
  // to set after we have a ref to the node. Reading `ref.current` during the
  // first render would always yield `false` (the node is not attached yet), so
  // start from `false` and let callers `refresh()` once it is.
  const [isContentTruncated, setIsContentTruncated] = React.useState(false);
  // Stable identity so callers can list `refresh` in an effect's dependencies
  // without re-subscribing on every render.
  const refresh = React.useCallback(() => {
    setIsContentTruncated(isTruncated(ref.current));
  }, [ref]);

  return [isContentTruncated, refresh];
};
