"use client";

import React from "react";
import {
  ComboBox as BaseComboBox,
  type ComboBoxProps as BaseComboBoxProps,
  type Option,
} from "../base/ComboBox";
import type { Props } from "../internal/htmlProps";
import type { Variants as ComboBoxVariants } from "../base/ComboBox/1-ComboBox.css";
import { useLocalization } from "../internal/useLocalization";

export type InlineSelectProps<
  Value extends number | string,
  IsMulti extends boolean = false,
> = Props<
  "div",
  {
    /** List of available options. */
    options: Option<Value>[];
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
      false,
      false,
      true
    >["inputProps"];
    /** Called with the new option(s) when selection changes. */
    onChange?: NoInfer<
      (value: IsMulti extends true ? Option<Value>[] : Option<Value>) => void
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
    /**
     * Punctuation to display after the label (for localization).
     * @default ":"
     */
    punctuationMark?: string;
  } & Omit<ComboBoxVariants, "size"> &
    Pick<
      BaseComboBoxProps<Value, IsMulti, false, false, false, true>,
      | "disabled"
      | "label"
      | "menuPlacement"
      | "menuProps"
      | "menuZIndex"
      | "name"
      | "placeholder"
      | "portalContainer"
      | "removeLabel"
      | "renderInputs"
      | "renderLabel"
      | "renderListItem"
      | "subgrid"
    >
>;

// @ts-ignore - forwardRef returns non-generic type
export const InlineSelect: <
  Value extends number | string,
  IsMulti extends boolean = false,
>(
  props: InlineSelectProps<Value, IsMulti>
) => React.ReactElement | null = React.forwardRef(function InlineSelect<
  Value extends number | string,
  IsMulti extends boolean = false,
>(
  props: InlineSelectProps<Value, IsMulti>,
  ref: InlineSelectProps<Value, IsMulti>["ref"]
) {
  const { punctuationMark: _punctuationMark, ...rootProps } = props;

  const { punctuationMark } = useLocalization("InlineSelect", props);

  return (
    // @ts-ignore
    <BaseComboBox<Value, IsMulti, false, false, IsVirtualized, true>
      {...rootProps}
      searchable={false}
      ref={ref}
      componentName="InlineSelect"
      singleLine
      size="sm"
      inline
      inlinePunctuationMark={punctuationMark}
    />
  );
});
