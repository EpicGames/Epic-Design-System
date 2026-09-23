import React from "react";
import type { ComboBoxProps } from "../ComboBox.types";
import { VisuallyHidden } from "../../VisuallyHidden";
import { type Props } from "../../../internal/htmlProps";

export type ComboBoxFormInputsProps<
  Value extends number | string,
  IsMulti extends boolean = false,
> = Props<
  "span",
  {
    value: ComboBoxProps<Value, IsMulti>["value"];
    name: string;
    isMulti?: IsMulti;
  }
>;

export const ComboBoxFormInputs: <
  Value extends number | string,
  IsMulti extends boolean = false,
>(
  props: ComboBoxFormInputsProps<Value, IsMulti>
) => React.ReactElement | null = function ComboBoxFormInputs<
  Value extends number | string,
  IsMulti extends boolean = false,
>(props: ComboBoxFormInputsProps<Value, IsMulti>) {
  const { value: valueProp, name, isMulti, ...rootProps } = props;
  if (isMulti) {
    const inputs = (
      valueProp as Exclude<ComboBoxProps<Value, true>["value"], undefined>
    ).map(({ value, label }, index) => (
      <React.Fragment key={value}>
        <input
          aria-hidden
          readOnly
          hidden
          type="hidden"
          name={`${name}[${index}][value]`}
          value={`${value}`}
        />
        <input
          aria-hidden
          readOnly
          hidden
          type="hidden"
          name={`${name}[${index}][label]`}
          value={label}
        />
      </React.Fragment>
    ));
    if (inputs.length) {
      return <VisuallyHidden {...rootProps}>{inputs}</VisuallyHidden>;
    } else {
      return null;
    }
  } else if (valueProp !== null) {
    const { label, value } = valueProp as NonNullable<
      ComboBoxProps<Value, false>["value"]
    >;
    return (
      <VisuallyHidden {...rootProps}>
        <input
          aria-hidden
          readOnly
          hidden
          type="hidden"
          name={`${name}[value]`}
          value={`${value}`}
        />
        <input
          aria-hidden
          readOnly
          hidden
          type="hidden"
          name={`${name}[label]`}
          value={label}
        />
      </VisuallyHidden>
    );
  } else {
    return null;
  }
};

export default ComboBoxFormInputs;
