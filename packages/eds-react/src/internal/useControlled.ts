import React from "react";

export interface UseControlledProps<V = unknown, NV = unknown, E = Element> {
  /**
   * Holds the component value when it's controlled.
   */
  value?: V;
  /**
   * The default value when uncontrolled.
   */
  defaultValue?: V;
  /**
   * Change callback.
   */
  onChange?: (newValue: NV, event?: E) => void;
  /**
   * The component name displayed in warnings.
   */
  componentName: string;
  /**
   * The name of the state variable displayed in warnings.
   */
  stateVariableName: string;
}

export function useControlled<V, NV, E>({
  value: valueProp,
  defaultValue: defaultValueProp,
  onChange,
  componentName,
  stateVariableName,
}: UseControlledProps<V, NV, E>): [
  NV | V | undefined,
  (value: NV, event?: E) => void,
] {
  // isControlled is ignored in the hook dependency lists as it should never change.
  const { current: isControlled } = React.useRef(valueProp !== undefined);
  const [valueState, setValue] = React.useState<NV | V | undefined>(
    defaultValueProp
  );
  const value = isControlled ? valueProp : valueState;

  if (process.env.NODE_ENV !== "production") {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    React.useEffect(() => {
      if (defaultValueProp !== undefined && valueProp !== undefined) {
        console.error(
          `${componentName}: \`defaultValue\` prop is ignored in controlled mode.`
        );
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [defaultValueProp, valueProp]);

    // eslint-disable-next-line react-hooks/rules-of-hooks
    React.useEffect(() => {
      if (isControlled !== (valueProp !== undefined)) {
        console.error(
          [
            `${componentName}: Changed the ${
              isControlled ? "" : "un"
            }controlled ${stateVariableName} state to be ${
              isControlled ? "un" : ""
            }controlled.`,
            "Elements should not switch from uncontrolled to controlled (or vice versa).",
            `Decide between using a controlled or uncontrolled ${componentName} ` +
              "element for the lifetime of the component.",
            "The nature of the state is determined during the first render. It's considered controlled if the value is not `undefined`.",
            "More info: https://fb.me/react-controlled-components",
          ].join("\n")
        );
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [stateVariableName, valueProp]);

    // eslint-disable-next-line react-hooks/rules-of-hooks
    const { current: defaultValue } = React.useRef(defaultValueProp);

    // eslint-disable-next-line react-hooks/rules-of-hooks
    React.useEffect(() => {
      if (!isControlled && defaultValue !== defaultValueProp) {
        console.error(
          [
            `${componentName}: Changed the default ${stateVariableName} state of an uncontrolled component after being initialized. ` +
              `To suppress this warning opt to use a controlled ${componentName}.`,
          ].join("\n")
        );
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [JSON.stringify(defaultValueProp)]);
  }

  const onChangeHandler = React.useCallback(
    (newValue: NV, event?: E) => {
      if (event !== undefined) {
        onChange?.(newValue, event);
      } else {
        onChange?.(newValue);
      }
      if (!isControlled) {
        setValue(newValue);
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [onChange]
  );

  return [value, onChangeHandler];
}
