import { mergeRefs as reactAriaMergeRefs } from "@react-aria/utils";
import type { Ref } from "react";

/**
 * Wrapper around @react-aria/utils mergeRefs that handles React 18/19 type compatibility.
 * The type assertion is needed because React 18's LegacyRef type doesn't accept
 * RefObject<T | null> which is what React 19's useRef returns.
 */

export function mergeRefs<T>(
  ...refs: Array<Ref<T> | undefined | null>
): Ref<T> {
  // @ts-ignore React 18/19 ref type incompatibility
  return reactAriaMergeRefs(...refs);
}
