"use client";

import React from "react";
import {
  ComboBox as BaseComboBox,
  type ComboBoxProps as BaseComboBoxProps,
  type Option,
} from "../base/ComboBox";
import type { Props } from "../internal/htmlProps";
import type { Variants as ComboBoxVariants } from "../base/ComboBox/1-ComboBox.css";
import { type ComboBoxDivider } from "../base/ComboBox/ComboBox.types";

export type SelectProps<
  Value extends number | string,
  IsMulti extends boolean = false,
  IsClearable extends boolean = false,
  IsVirtualized extends boolean = false,
  IsSingleLine extends boolean = false,
> = Props<
  "div",
  {
    /** List of available options. */
    options: IsVirtualized extends true
      ? Option<Value>[]
      : (Option<Value> | ComboBoxDivider)[];
    /** Enable multi-select mode. */
    multiple?: IsMulti;
    /** The currently selected option(s). */
    value?: NoInfer<
      IsMulti extends true ? Option<Value>[] : Option<Value> | null
    >;
    /** Custom props for the underlying input element with "combobox" role (`<div>`). */
    inputProps?: BaseComboBoxProps<
      Value,
      IsMulti,
      IsClearable,
      IsVirtualized
    >["inputProps"];
    /** Prevents the multi-select variant from expanding vertically. Also changes the selection to be displayed as a comma-separated list instead of Tags, so that more items fit inside the field. */
    singleLine?: IsSingleLine;
    /** Overrides `endAdornment` with a clear button. */
    clearable?: IsClearable;
    /** Called with the new option(s) when selection changes. */
    onChange?: NoInfer<
      (
        value: IsMulti extends true
          ? Option<Value>[]
          : IsClearable extends true
            ? Option<Value> | null
            : Option<Value>
      ) => void
    >;
    /**
     * Container element in which the overlay portal will be placed.
     * @default document.body
     */
    portalContainer?: Element;
    /** Initially selected option(s) for uncontrolled mode. */
    defaultValue?: NoInfer<
      IsMulti extends true ? Option<Value>[] : Option<Value> | null
    >;
    /** Use virtualization (for very long lists). */
    virtualized?: IsVirtualized;
    /** Makes the menu width auto-adjust to the widest list item, and syncs the input width to match. */
    autoWidth?: boolean;
  } & ComboBoxVariants &
    Pick<
      BaseComboBoxProps<
        Value,
        IsMulti,
        false,
        IsClearable,
        IsVirtualized,
        IsSingleLine
      >,
      | "clearLabel"
      | "disabled"
      | "endAdornment"
      | "error"
      | "helperText"
      | "label"
      | "menuPlacement"
      | "menuZIndex"
      | "menuProps"
      | "name"
      | "placeholder"
      | "portalContainer"
      | "readOnly"
      | "removeLabel"
      | "renderLabel"
      | "renderListItem"
      | "renderInputs"
      | "required"
      | "selectAllLabel"
      | "selectAllOption"
      | "startAdornment"
      | "subgrid"
      | "virtualizationConfig"
    >
>;

// @ts-ignore - forwardRef returns non-generic type
export const Select: <
  Value extends number | string,
  IsMulti extends boolean = false,
  IsClearable extends boolean = false,
  IsVirtualized extends boolean = false,
  IsSingleLine extends boolean = false,
>(
  props: SelectProps<Value, IsMulti, IsClearable, IsVirtualized, IsSingleLine>
) => React.ReactElement | null = React.forwardRef(function Select<
  Value extends number | string,
  IsMulti extends boolean = false,
  IsClearable extends boolean = false,
  IsVirtualized extends boolean = false,
  IsSingleLine extends boolean = false,
>(
  props: SelectProps<Value, IsMulti, IsClearable, IsVirtualized, IsSingleLine>,
  ref: SelectProps<
    Value,
    IsMulti,
    IsClearable,
    IsVirtualized,
    IsSingleLine
  >["ref"]
) {
  return (
    <BaseComboBox<
      Value,
      IsMulti,
      false,
      IsClearable,
      IsVirtualized,
      IsSingleLine
    >
      {...props}
      noOptionsLabel={undefined}
      searchable={false}
      ref={ref}
      componentName="Select"
    />
  );
});
