const ELEMENT_NODE = 1;

/** The remove control inside a chip. `:enabled` skips a disabled chip's button,
 *  which cannot take focus. */
const ENABLED_CONTROL = "button:enabled";

const queryEnabledControl = (candidate: ChildNode) =>
  candidate.nodeType === ELEMENT_NODE
    ? (candidate as Element).querySelector<HTMLButtonElement>(ENABLED_CONTROL)
    : null;

/**
 * Focus the container itself, borrowing focusability for the duration of the
 * move. A permanent `tabindex="-1"` would make the container click-focusable in
 * Safari and Firefox, which would steal clicks meant for the field wrapping it.
 */
const focusContainerOnce = (container: HTMLElement) => {
  if (!container.isConnected) return;

  if (container.hasAttribute("tabindex")) {
    container.focus();
    return;
  }

  container.setAttribute("tabindex", "-1");
  container.addEventListener(
    "blur",
    () => container.removeAttribute("tabindex"),
    { once: true }
  );
  container.focus();
};

/**
 * Move focus after the child at `removedIndex` is removed, to the nearest
 * remaining child that holds an enabled control.
 *
 * Candidates are tried from the position the removed child vacated, forwards to
 * the end of the row and then backwards to its start; a child with no enabled
 * control is skipped rather than ending the search. When none has one, focus
 * falls back to the container so the user keeps their place in the document.
 *
 * Runs against the pre-removal DOM — it is called from the removal handler,
 * before React re-renders — hence the index rather than a node.
 */
export const focusClosestEnabledControl = (
  containerRef: React.RefObject<HTMLElement | null>,
  removedIndex: number
) => {
  const container = containerRef.current;
  if (!container) return;

  const survivors = Array.from(container.childNodes).filter(
    (_, i) => i !== removedIndex
  );
  const start = Math.max(0, Math.min(removedIndex, survivors.length - 1));

  const candidates = [
    ...survivors.slice(start),
    ...survivors.slice(0, start).reverse(),
  ];

  for (const candidate of candidates) {
    const control = queryEnabledControl(candidate);
    if (control) {
      control.focus();
      return;
    }
  }

  focusContainerOnce(container);
};
