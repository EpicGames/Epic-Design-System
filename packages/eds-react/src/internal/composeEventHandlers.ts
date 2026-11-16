/**
 * Composes a consumer's event handler with an internal one. The consumer's
 * handler runs first; the internal handler is skipped when the consumer called
 * `event.preventDefault()`, so a consumer can always cancel the built-in
 * behaviour (the same contract Radix's helper of the same name offers).
 */
export function composeEventHandlers<E extends { defaultPrevented: boolean }>(
  ownHandler: ((event: E) => void) | undefined,
  internalHandler: (event: E) => void
): (event: E) => void {
  return event => {
    ownHandler?.(event);
    if (!event.defaultPrevented) internalHandler(event);
  };
}
