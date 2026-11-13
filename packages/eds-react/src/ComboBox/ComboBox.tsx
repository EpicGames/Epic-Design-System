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
import { useLocalization } from "../internal/useLocalization";

export type ComboBoxProps<
  Value extends (IsFreeSolo extends true ? string : number | string),
  IsMulti extends boolean = false,
  IsClearable extends boolean = false,
  IsVirtualized extends boolean = false,
  IsFreeSolo extends boolean = false,
  IsSingleLine extends boolean = false,
> = Props<
  "div",
  {
    /** Available options. */
    options: IsVirtualized extends true
      ? Option<Value>[]
      : (Option<Value> | ComboBoxDivider)[];
    /** Enable multi-select mode. */
    multiple?: IsMulti;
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
    /** The currently selected option(s). */
    value?: NoInfer<
      IsMulti extends true ? Option<Value>[] : Option<Value> | null
    >;
    /** Overrides `endAdornment` with a clear button. */
    clearable?: IsClearable;
    /** Initially selected option(s) for uncontrolled mode. */
    defaultValue?: NoInfer<
      IsMulti extends true ? Option<Value>[] : Option<Value> | null
    >;
    /** Use virtualization (for very long lists). */
    virtualized?: IsVirtualized;
    /**
     * Allows users to type and commit custom values not in the predefined options list.
     * When enabled, an "Add" menu item appears for unmatched input text.
     * @default false
     */
    freeSolo?: IsFreeSolo;
    /**
     * Called to create an `Option` from the user's custom input text.
     * If not provided, defaults to `{ value: inputValue, label: inputValue }`.
     * Only used when `freeSolo` is `true`.
     */
    onCreateOption?: (inputValue: string) => Option<Value>;
  } & ComboBoxVariants &
    Pick<
      BaseComboBoxProps<
        Value,
        IsMulti,
        true,
        IsClearable,
        IsVirtualized,
        IsSingleLine
      >,
      | "clearLabel"
      | "disabled"
      | "endAdornment"
      | "error"
      | "helperText"
      | "inputProps"
      | "label"
      | "menuPlacement"
      | "menuZIndex"
      | "menuProps"
      | "name"
      | "onInputChange"
      | "placeholder"
      | "portalContainer"
      | "readOnly"
      | "removeLabel"
      | "renderListItem"
      | "renderInputs"
      | "required"
      | "searchHighlight"
      | "selectOnFocus"
      | "singleLine"
      | "startAdornment"
      | "subgrid"
      | "virtualizationConfig"
      | "createOptionLabel"
    >
>;

// @ts-ignore - forwardRef returns non-generic type
export const ComboBox: <
  Value extends (IsFreeSolo extends true ? string : number | string),
  IsMulti extends boolean = false,
  IsClearable extends boolean = false,
  IsVirtualized extends boolean = false,
  IsFreeSolo extends boolean = false,
  IsSingleLine extends boolean = false,
>(
  props: ComboBoxProps<
    Value,
    IsMulti,
    IsClearable,
    IsVirtualized,
    IsFreeSolo,
    IsSingleLine
  >
) => React.ReactElement | null = React.forwardRef(function ComboBox<
  Value extends (IsFreeSolo extends true ? string : number | string),
  IsMulti extends boolean = false,
  IsClearable extends boolean = false,
  IsVirtualized extends boolean = false,
  IsFreeSolo extends boolean = false,
  IsSingleLine extends boolean = false,
>(
  props: ComboBoxProps<
    Value,
    IsMulti,
    IsClearable,
    IsVirtualized,
    IsFreeSolo,
    IsSingleLine
  >,
  ref: ComboBoxProps<
    Value,
    IsMulti,
    IsClearable,
    IsVirtualized,
    IsFreeSolo,
    IsSingleLine
  >["ref"]
) {
  const labels = useLocalization("ComboBox", props);
  return (
    <BaseComboBox {...props} {...labels} ref={ref} componentName="ComboBox" />
  );
});
