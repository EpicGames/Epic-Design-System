import type { Ref, RefCallback } from "react";

/**
 * Merges refs into one. Object refs are assigned, callback refs are called.
 * A lone ref is returned as is. Supports React 19 callback-ref
 * cleanup functions: when any callback returns one, the merged ref returns a
 * cleanup that runs them (and resets the other refs to `null`).
 */
export function mergeRefs<T>(
  ...refs: Array<Ref<T> | undefined | null>
): Ref<T> {
  if (refs.length === 1 && refs[0]) return refs[0];
  const defined = refs.filter((ref): ref is NonNullable<Ref<T>> => ref != null);

  const merged: RefCallback<T> = value => {
    let hasCleanup = false;
    const cleanups = defined.map(ref => {
      const cleanup = setRef(ref, value);
      hasCleanup ||= typeof cleanup === "function";
      return cleanup;
    });

    if (hasCleanup) {
      return () => {
        cleanups.forEach((cleanup, i) => {
          if (typeof cleanup === "function") cleanup();
          else setRef(defined[i], null);
        });
      };
    }
  };
  return merged;
}

function setRef<T>(
  ref: NonNullable<Ref<T>>,
  value: T | null
): void | (() => void) {
  if (typeof ref === "function") {
    return ref(value);
  }
  ref.current = value;
}
