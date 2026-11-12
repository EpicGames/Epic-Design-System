"use client";

import React from "react";
import { type Props } from "../internal/htmlProps";
import {
  type ComboBoxProps as BaseComboBoxProps,
  ComboBox as BaseComboBox,
  type ComboBoxDivider,
  type Option,
} from "../base/ComboBox";
import type { Variants as ComboBoxVariants } from "../base/ComboBox/1-ComboBox.css";
import { useLocalization } from "../internal/useLocalization";

type RequiredProps<
  Value extends number | string,
  IsVirtualized extends boolean = false,
> = {
  /**
   * Function that returns a promise, which is the set of options to be used once the promise resolves.
   *
   * In non-virtualized mode the resolved array may include `ComboBoxDivider`
   * entries (`{ divider: true }`); when virtualized it must contain only
   * `Option<Value>` entries, mirroring the base `ComboBox` `options` contract.
   * @param searchText Text the user has written in the input.
   * @param signal Signal from `AbortController` to be used to cancel `fetch` API calls. The use of this signal is required.
   */
  loadOptions: (
    searchText: string,
    signal: AbortSignal
  ) => Promise<
    IsVirtualized extends true
      ? Option<Value>[]
      : (Option<Value> | ComboBoxDivider)[]
  >;
  /** Text to display while running `loadOptions`. */
  loadingLabel?: string;
  /** Text to display when there's an error with `loadOptions` and it's not `AbortError`. */
  loadErrorLabel?: React.ReactNode;
};

export type ComboboxAsyncProps<
  Value extends IsFreeSolo extends true ? string : number | string,
  IsMulti extends boolean = false,
  IsClearable extends boolean = false,
  IsVirtualized extends boolean = false,
  IsFreeSolo extends boolean = false,
> = Props<
  "div",
  RequiredProps<Value, IsVirtualized> & {
    /** Enable multi-select mode. */
    multiple?: IsMulti;

    /** Error message for the component in error state.
     * The error message will be rendered in place of the helper text.
     * If `true`, the component is displayed in error state without a message.
     * For connection errors use `loadErrorLabel` instead. */
    error?: React.ReactNode;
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
    /** Time for API call debounce in ms.
     * @default 300
     */
    debounceTime?: number;
    /** Text to display when there's no options available. */
    noOptionsLabel?: React.ReactNode;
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
      BaseComboBoxProps<Value, IsMulti, true, IsClearable, IsVirtualized>,
      | "clearLabel"
      | "disabled"
      | "helperText"
      | "inputProps"
      | "label"
      | "menuPlacement"
      | "menuProps"
      | "menuZIndex"
      | "name"
      | "placeholder"
      | "portalContainer"
      | "readOnly"
      | "removeLabel"
      | "renderInputs"
      | "renderListItem"
      | "required"
      | "searchHighlight"
      | "selectOnFocus"
      | "startAdornment"
      | "subgrid"
      | "virtualizationConfig"
      | "virtualized"
      | "createOptionLabel"
    >
>;

// @ts-ignore - forwardRef returns non-generic type
export const ComboboxAsync: <
  Value extends IsFreeSolo extends true ? string : number | string,
  IsMulti extends boolean = false,
  IsClearable extends boolean = false,
  IsVirtualized extends boolean = false,
  IsFreeSolo extends boolean = false,
>(
  props: ComboboxAsyncProps<
    Value,
    IsMulti,
    IsClearable,
    IsVirtualized,
    IsFreeSolo
  >
) => React.ReactElement | null = React.forwardRef(function ComboboxAsyncProps<
  Value extends IsFreeSolo extends true ? string : number | string,
  IsMulti extends boolean = false,
  IsClearable extends boolean = false,
  IsVirtualized extends boolean = false,
  IsFreeSolo extends boolean = false,
>(
  props: ComboboxAsyncProps<
    Value,
    IsMulti,
    IsClearable,
    IsVirtualized,
    IsFreeSolo
  >,
  ref: ComboboxAsyncProps<
    Value,
    IsMulti,
    IsClearable,
    IsVirtualized,
    IsFreeSolo
  >["ref"]
) {
  const {
    loadOptions,
    loadErrorLabel: _loadErrorLabel, // Exclude from rootProps..
    error: errorProp,
    debounceTime = 300,
    value: valueProp,
    ...rootProps
  } = props;
  const { loadErrorLabel, ...labels } = useLocalization("ComboboxAsync", props);
  const [options, setOptions] = React.useState<
    (Option<Value> | ComboBoxDivider)[]
  >([]);
  const [error, setError] = React.useState<boolean>(false);
  const [loading, setLoading] = React.useState<boolean>();
  const [{ value: inputValue, reason: inputChangeReason }, onInputChange] =
    React.useState<{
      value: string;
      reason?:
        | "userInput"
        | "itemClick"
        | "userClear"
        | "valueClear"
        | "valueChange"
        | "inputRestore";
    }>({
      value: "",
    });
  const debounceTimeout = React.useRef<NodeJS.Timeout | undefined>(undefined);
  const controllers = React.useRef<{ [key: string]: AbortController }>({});

  // Find out currently selected options in multi-select mode because we need to have them in the `options` array
  // so `ComboBox` doesn't clear the selections because they don't exist.
  const getSelectedOptions = React.useCallback(
    (
      prevOptions: (Option<Value> | ComboBoxDivider)[],
      newOptions: (Option<Value> | ComboBoxDivider)[]
    ) => {
      if (!Array.isArray(valueProp)) {
        return newOptions;
      }

      // Find out currently selected options in multi-select mode because we need to have them in the `options` array
      // so `ComboBox` doesn't clear the selections because they don't exist.
      // Dividers are not selectable, so they are excluded from the carry-over set;
      // divider placement stays controlled by the latest server response.
      const isOption = (
        opt: Option<Value> | ComboBoxDivider
      ): opt is Option<Value> => "value" in opt;

      const selections = prevOptions
        .filter(isOption)
        .filter(
          ({ value }) => valueProp.findIndex(v => v.value === value) !== -1
        )
        // Remove selected options which are already in newOptions to avoid duplicates
        .filter(
          ({ value }) =>
            newOptions.findIndex(v => isOption(v) && v.value === value) === -1
        );

      return [...newOptions, ...selections];
    },
    [valueProp]
  );

  React.useEffect(() => {
    /**
     * A clean-up function which is ran every time before this effect.
     * It will cancel currently running API calls because this effect will be ran only when we are going to make a new API call.
     */
    const cleanUp = () => {
      clearTimeout(debounceTimeout.current);
      Object.entries(controllers.current).forEach(([key, controller]) => {
        controller.abort();
        delete controllers.current[key];
      });
      setLoading(false);
    };

    if (
      inputChangeReason !== "itemClick" &&
      inputChangeReason !== "inputRestore"
    ) {
      debounceTimeout.current = setTimeout(() => {
        setLoading(true);
        controllers.current[inputValue] = new AbortController();

        loadOptions(inputValue, controllers.current[inputValue].signal)
          .then(newOptions => {
            setOptions(prevOptions =>
              getSelectedOptions(prevOptions, newOptions)
            );
            setError(false);
            setLoading(false);
            return newOptions;
          })
          .catch(e => {
            // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
            if (!e || (e && (!e.name || e.name !== "AbortError"))) {
              // Ignore AbortError because we are causing it ourselves
              setError(true);
              setLoading(false);
            }
          });
      }, debounceTime);
    }

    return cleanUp;
  }, [
    debounceTime,
    inputChangeReason,
    inputValue,
    loadOptions,
    getSelectedOptions,
  ]);
  return (
    <BaseComboBox
      {...rootProps}
      {...labels}
      value={valueProp}
      error={error && loadErrorLabel ? loadErrorLabel : errorProp}
      onInputChange={(
        value: string,
        reason:
          | "userInput"
          | "itemClick"
          | "userClear"
          | "valueClear"
          | "valueChange"
          | "inputRestore"
      ) => onInputChange({ value, reason })}
      // `options` holds the non-virtualized union (`Option | ComboBoxDivider`),
      // which is the runtime-correct value. Base `ComboBox` types `options`
      // conditionally on `IsVirtualized` and filters dividers itself (it does
      // the same internal cast), so narrow at this single boundary.
      options={options as Option<Value>[]}
      loading={loading}
      inAsyncWrapper
      ref={ref}
      componentName="ComboboxAsync"
    />
  );
});
