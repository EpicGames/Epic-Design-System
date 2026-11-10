"use client";

import * as RadixCheckbox from "@radix-ui/react-checkbox";
import React from "react";
import { useControlled } from "@epicgames/eds-react/internal/useControlled";
import { baseCheckboxConstruction } from "./baseCheckboxConstruction";

type CheckboxOwnProps = Pick<
  RadixCheckbox.CheckboxProps,
  "checked" | "disabled" | "name" | "value" | "defaultChecked"
> & {
  /** Chang event handler. */
  onChange?: (
    checked: NonNullable<RadixCheckbox.CheckboxProps["checked"]>
  ) => void;
  /** Icon when checked. */
  checkedIcon: React.ReactNode;
  /** Icon when in indeterminate mode. */
  minusIcon: React.ReactNode;
};

export type CheckboxProps = CheckboxOwnProps &
  Omit<React.ComponentPropsWithRef<"button">, keyof CheckboxOwnProps>;

export const Checkbox = React.forwardRef<HTMLButtonElement, CheckboxProps>(
  function Checkbox(
    {
      checked: checkedProp,
      onChange: onChangeProp,
      defaultChecked,
      checkedIcon,
      minusIcon,
      disabled,
      ...props
    },
    ref
  ) {
    const [checked, onChange] = useControlled({
      value: checkedProp,
      defaultValue: defaultChecked,
      onChange: onChangeProp,
      componentName: "Checkbox",
      stateVariableName: "checked",
    });
    return (
      <RadixCheckbox.Root
        {...props}
        checked={checked}
        disabled={disabled}
        ref={ref}
        onCheckedChange={onChange}
      >
        <RadixCheckbox.Indicator
          className={baseCheckboxConstruction.iconWrapper}
        >
          {checked === "indeterminate"
            ? minusIcon
            : checked === true
              ? checkedIcon
              : null}
        </RadixCheckbox.Indicator>
      </RadixCheckbox.Root>
    );
  }
);
