"use client";

import React from "react";
import { cx } from "classix";
import { getDisabledClickHandlers } from "../internal/disabledClickHandlers";
import type { Props } from "../internal/htmlProps";
import { useControlled } from "../internal/useControlled";
import { XButton, type XButtonProps } from "../XButton";
import { useLocalization } from "../internal/useLocalization";
import {
  searchInputOwnClasses,
  type Variants,
} from "./searchInputConstruction";

type DefaultElement = "div";

type SearchInputOwnProps = {
  /** ARIA label for the clear button, e.g. "clear". */
  clearLabel?: string;
  /** Label used as placeholder when input is empty. */
  label: string;
  /** Current value of the search input in controlled mode. */
  value?: string;
  /** Initial value when component is uncontrolled. */
  defaultValue?: string;
  /** Change event handler. */
  onChange?: (
    value: string,
    event?: React.ChangeEvent<HTMLInputElement>
  ) => void;
  /**
   * Clear event handler. This is called when the clear button is pressed.
   * If this prop is used, `onChange` is not called when clearing with clear button.
   **/
  onClear?: () => void;
  /** Native props for underlying `input` element. Use with caution as modifying these might break the `SearchInput` implementation. */
  inputProps?: React.ComponentPropsWithRef<"input">;
  /**
   * Props for the underlying clear button, e.g. `data-*` attributes, a `ref`, or extra event
   * handlers for focus and navigation management. Use with caution as modifying these might break
   * the `SearchInput` implementation.
   *
   * `SearchInput`'s own clear button props take precedence, so `className`, `disabled`, `variant`,
   * `size`, `aria-label`, and `onClick` cannot be overridden through this prop.
   */
  clearButtonProps?: XButtonProps & {
    // `XButtonProps` is built from React's HTML attribute types, which do not model
    // arbitrary `data-*` keys, so an explicit template-literal index signature is needed
    // for `clearButtonProps={{ "data-testid": "clear" }}` to type-check.
    [dataAttribute: `data-${string}`]: unknown;
  };
  /** Disabled state. */
  disabled?: boolean;
  /** Makes the field required. */
  required?: boolean;
  /** `name` prop passed to underlying `<input>` element for using with forms. */
  name?: React.ComponentPropsWithoutRef<"input">["name"];
  /**
   * Size.
   * @default "md"
   */
  size?: Variants["size"];
  /**
   * Variant.
   * @default "highEmphasis"
   */
  variant?: Variants["variant"];
};

export type SearchInputProps = Props<DefaultElement, SearchInputOwnProps>;

export const SearchInput = React.forwardRef<HTMLDivElement, SearchInputProps>(
  function SearchInput(props, ref) {
    const {
      className,
      clearButtonProps,
      clearLabel: _clearLabel, // Exclude from rootProps..
      defaultValue,
      disabled,
      inputProps,
      label,
      name,
      onChange: onChangeProp,
      onClear,
      required,
      size = "md",
      value: valueProp,
      variant = "highEmphasis",
      ...rootProps
    } = props;

    const { clearLabel } = useLocalization("SearchInput", props);

    const [value = "", onChange] = useControlled({
      value: valueProp,
      defaultValue,
      onChange: onChangeProp,
      componentName: "SearchInput",
      stateVariableName: "value",
    });

    return (
      <div
        {...rootProps}
        ref={ref}
        className={cx(searchInputOwnClasses.root({ size, variant }), className)}
      >
        <input
          {...inputProps}
          className={cx(searchInputOwnClasses.input, inputProps?.className)}
          disabled={disabled}
          required={required}
          name={name}
          placeholder={label}
          type="search"
          value={value}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            onChange?.(e.target.value, e)
          }
          {...getDisabledClickHandlers<HTMLInputElement>(disabled)}
        />
        <SearchIcon className={searchInputOwnClasses.searchIcon} />
        {value && (
          <XButton
            {...clearButtonProps}
            className={searchInputOwnClasses.clearButton}
            disabled={disabled}
            variant="solid"
            size="xs"
            aria-label={clearLabel}
            onClick={() => {
              if (onClear) {
                onClear();
              } else if (onChange) {
                onChange("");
              }
            }}
          />
        )}
      </div>
    );
  }
);

// eslint-disable-next-line react/no-multi-comp
const SearchIcon = (props: React.ComponentProps<"svg">) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden
    {...props}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M9 2.25C5.27208 2.25 2.25 5.27208 2.25 9C2.25 12.7279 5.27208 15.75 9 15.75C10.5938 15.75 12.0585 15.1976 13.2133 14.2739L16.4697 17.5303C16.7626 17.8232 17.2374 17.8232 17.5303 17.5303C17.8232 17.2374 17.8232 16.7626 17.5303 16.4697L14.2739 13.2133C15.1976 12.0585 15.75 10.5938 15.75 9C15.75 5.27208 12.7279 2.25 9 2.25ZM3.75 9C3.75 6.10051 6.10051 3.75 9 3.75C11.8995 3.75 14.25 6.10051 14.25 9C14.25 11.8995 11.8995 14.25 9 14.25C6.10051 14.25 3.75 11.8995 3.75 9Z"
    />
  </svg>
);
