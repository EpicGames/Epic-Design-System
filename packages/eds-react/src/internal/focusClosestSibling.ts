export const focusClosestSibling = (
  containerRef: React.RefObject<HTMLDivElement | null>,
  index: number
) => {
  if (containerRef.current) {
    const elementsAfterRemoving = Array.from(
      containerRef.current.childNodes
    ).filter((_, i) => i != index);
    if (
      elementsAfterRemoving.length &&
      elementsAfterRemoving.length - 1 < index
    ) {
      const closestElementAfterRemoving = elementsAfterRemoving[
        elementsAfterRemoving.length - 1
      ] as HTMLDivElement;
      closestElementAfterRemoving.focus();
    }
  }
};
