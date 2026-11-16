"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export interface UseControlledProps<
  Value = unknown,
  NextValue = unknown,
  Event = Element,
> {
  /** Value owned by the parent. Anything but `undefined` on the first render makes the state controlled. */
  value?: Value;
  /** Starting value of an uncontrolled state. Only the first render's value is used. */
  defaultValue?: Value;
  /** Receives every requested change, with the event when the request came with one. */
  onChange?: (newValue: NextValue, event?: Event) => void;
  /** Component named in development warnings. */
  componentName: string;
  /** State named in development warnings. */
  stateVariableName: string;
}

type WarningProps = Pick<
  UseControlledProps,
  "value" | "defaultValue" | "componentName" | "stateVariableName"
>;

function isSameDefault(a: unknown, b: unknown) {
  if (Object.is(a, b)) return true;
  try {
    return JSON.stringify(a) === JSON.stringify(b);
  } catch {
    // Not serialisable (circular, BigInt), so not comparable: stay silent.
    return true;
  }
}

function useDevWarnings(
  { value, defaultValue, componentName, stateVariableName }: WarningProps,
  isControlled: boolean
) {
  const lastDefault = useRef(defaultValue);

  useEffect(() => {
    if (value !== undefined && defaultValue !== undefined) {
      console.error(
        `${componentName}: a controlled component ignores \`defaultValue\`. Pass either the controlled value or the default, not both.`
      );
    }
  }, [componentName, defaultValue, value]);

  useEffect(() => {
    if (isControlled !== (value !== undefined)) {
      const [before, after] = isControlled
        ? ["controlled", "uncontrolled"]
        : ["uncontrolled", "controlled"];
      console.error(
        `${componentName}: the ${stateVariableName} state was ${before} on the first render and is ${after} now. The mode is fixed at the first render, where \`undefined\` means uncontrolled, so pass a value on every render or on none.`
      );
    }
  }, [componentName, isControlled, stateVariableName, value]);

  useEffect(() => {
    const changed = !isSameDefault(lastDefault.current, defaultValue);
    lastDefault.current = defaultValue;
    if (changed && !isControlled) {
      console.error(
        `${componentName}: the default ${stateVariableName} changed after the first render. An uncontrolled component reads its default once, so the new one has no effect. Make ${componentName} controlled to change its ${stateVariableName} from outside.`
      );
    }
  }, [componentName, defaultValue, isControlled, stateVariableName]);
}

// `NODE_ENV` is fixed per build, so either branch keeps the hook order stable.
const useWarnings: typeof useDevWarnings =
  process.env.NODE_ENV === "production" ? () => {} : useDevWarnings;

/**
 * State that is either owned by the parent (controlled) or kept here (uncontrolled).
 * The first render decides which, for the lifetime of the component.
 *
 * The setter calls `onChange` first and stores an uncontrolled value after it returns,
 * so an `onChange` that throws leaves the state untouched. A controlled state only
 * changes when the parent passes a new `value`.
 */
export function useControlled<Value, NextValue, Event>(
  props: UseControlledProps<Value, NextValue, Event>
): [NextValue | Value | undefined, (value: NextValue, event?: Event) => void] {
  const { value, defaultValue, onChange } = props;
  const [isControlled] = useState(value !== undefined);
  const [state, setState] = useState<NextValue | Value | undefined>(
    defaultValue
  );
  useWarnings(props, isControlled);

  const setValue = useCallback(
    (next: NextValue, event?: Event) => {
      // An absent event is left out of the call, as `onChange` may count its arguments.
      const args: [NextValue, Event?] =
        event === undefined ? [next] : [next, event];
      onChange?.(...args);
      if (!isControlled) setState(next);
    },
    [isControlled, onChange]
  );

  return [isControlled ? value : state, setValue];
}
