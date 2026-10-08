import type React from "react";
import type {
  ComboBoxDivider,
  ComboBoxFreeSoloAddOption,
  ComboBoxProps,
  ComboBoxSelectAllOption,
  Option,
} from "../ComboBox.types";
import formatDisplayText from "./formatDisplayText";
import isFreeSoloDuplicate from "./isFreeSoloDuplicate";

type SelectionStatus = "single" | "some" | "all" | "none";

// Calculates some things needed for rendering based on props.
const analyzeProps: <
  Value extends IsFreeSolo extends true ? string : number | string,
  IsMulti extends boolean = false,
  IsSearchable extends boolean = true,
  IsClearable extends boolean = false,
  IsVirtualized extends boolean = false,
  IsSingleLine extends boolean = false,
  IsFreeSolo extends boolean = false,
>(
  props: ComboBoxProps<
    Value,
    IsMulti,
    IsSearchable,
    IsClearable,
    IsVirtualized,
    IsSingleLine,
    IsFreeSolo
  >,
  states: {
    inputValue: string;
  }
) => {
  selectionStatus: SelectionStatus;
  hasSelection: boolean;
  hasSelectionNotDisabled: boolean;
  displayValue?: IsSearchable extends true
    ? string
    : IsMulti extends true
      ? string | undefined
      : React.ReactNode;
  filteredOptions: (
    | Option<Value>
    | ComboBoxDivider
    | ComboBoxSelectAllOption
    | ComboBoxFreeSoloAddOption
  )[];
} = function analyzeProps<
  Value extends IsFreeSolo extends true ? string : number | string,
  IsMulti extends boolean = false,
  IsSearchable extends boolean = true,
  IsClearable extends boolean = false,
  IsVirtualized extends boolean = false,
  IsSingleLine extends boolean = false,
  IsFreeSolo extends boolean = false,
>(
  props: ComboBoxProps<
    Value,
    IsMulti,
    IsSearchable,
    IsClearable,
    IsVirtualized,
    IsSingleLine,
    IsFreeSolo
  >,
  states: {
    inputValue: string;
  }
) {
  const {
    freeSolo,
    inAsyncWrapper,
    loading,
    multiple,
    options,
    renderLabel,
    searchable,
    selectAllOption,
    singleLine,
    value,
  } = props;
  const { inputValue } = states;

  const hasSelection = Boolean(
    (!multiple && value !== null) ||
      (value && multiple && (value as Option<Value>[]).length !== 0)
  );

  const hasSelectionNotDisabled = Boolean(
    (multiple &&
      value &&
      (value as Option<Value>[]).filter(val => !val.disabled).length > 0) ||
      (!multiple && value && !(value as Option<Value>).disabled)
  );

  // Text field label / value.
  let displayValue;
  if (searchable) {
    displayValue = inputValue;
  } else if (!multiple || singleLine) {
    if (Array.isArray(value)) {
      if (renderLabel && value) {
        // @ts-ignore
        displayValue = renderLabel(value);
      } else {
        displayValue = formatDisplayText(value); // Multi-select single-line comma-separated list.
      }
    } else {
      if (renderLabel && value) {
        // @ts-ignore
        displayValue = renderLabel(value);
      } else {
        displayValue = value?.label;
      }
    }
  }

  // Search result filtering.
  let filteredOptions: (
    | Option<Value>
    | ComboBoxDivider
    | ComboBoxSelectAllOption
    | ComboBoxFreeSoloAddOption
  )[] = [];
  if (
    !inAsyncWrapper &&
    searchable &&
    inputValue !== "" &&
    // Don't filter for single-select when input value is the selected value because it's not considered being a search term at that point.
    !(!multiple && value && (value as Option<Value>).label === inputValue) &&
    // Don't filter for multi-select single-line when input value is the comma-separated display text.
    !(
      multiple &&
      singleLine &&
      Array.isArray(value) &&
      value.length > 0 &&
      inputValue === formatDisplayText(value)
    )
  ) {
    // For multi-select single-line, use only the text after the last comma as the search term.
    // This allows users to type "Apple, Ban" to search for "Ban" while keeping existing selections visible.
    const searchTerm =
      multiple && singleLine && inputValue.includes(",")
        ? (inputValue.split(",").pop()?.trim() ?? "")
        : inputValue;

    if (searchTerm === "") {
      // No active search term (e.g. input is "Apple, " with trailing comma) — show all options.
      filteredOptions = selectAllOption ? [...options] : options;
    } else {
      filteredOptions = options.filter(
        option =>
          "divider" in option ||
          option.label.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
  } else if (!loading) {
    filteredOptions = selectAllOption ? [...options] : options;
  }

  let selectionStatus: SelectionStatus = "none";
  if (value) {
    if (Array.isArray(value)) {
      if (
        filteredOptions.filter(
          v =>
            "value" in v &&
            (!v.disabled || value.find(({ value }) => value === v.value))
        ).length <= value.length
      ) {
        selectionStatus = "all";
      } else if (value.length) {
        selectionStatus = "some";
      }
    } else {
      selectionStatus = "single";
    }
  }

  if (multiple && selectAllOption && filteredOptions.length && !loading)
    filteredOptions.unshift({ selectAll: true }, { divider: true });

  const hasDividers = filteredOptions.some(option => "divider" in option);
  if (hasDividers) {
    filteredOptions = filteredOptions.reduce(
      (acc, option, index, arr) => {
        if ("divider" in option) {
          const prevIsOption = index > 0 && "value" in arr[index - 1];
          const nextIsOption =
            index < arr.length - 1 && "value" in arr[index + 1];
          if (prevIsOption && nextIsOption) {
            acc.push(option);
          }
        } else {
          acc.push(option);
        }
        return acc;
      },
      [] as typeof filteredOptions
    );
  }

  // Free-solo: Append "Add" item when input doesn't match any existing option or selection.
  if (freeSolo && searchable !== false) {
    if (!isFreeSoloDuplicate(inputValue, options, value, multiple ?? false)) {
      filteredOptions = [
        ...filteredOptions,
        { freeSoloAdd: true, label: inputValue.trim() },
      ];
    }
  }

  return {
    displayValue: displayValue as IsSearchable extends true
      ? string
      : IsMulti extends true
        ? string | undefined
        : React.ReactNode,
    filteredOptions,
    hasSelection,
    hasSelectionNotDisabled,
    selectionStatus,
  };
};

export default analyzeProps;
