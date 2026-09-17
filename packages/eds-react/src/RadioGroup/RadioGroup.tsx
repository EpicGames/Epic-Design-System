"use client";

import React from "react";
import { cx } from "classix";
import { useControlled } from "../internal/useControlled";
import { useDirection } from "../internal/useDirection";
import { RadioGroup as BaseRadioGroup } from "../base/RadioGroup";
import { DevConsole } from "../internal/devConsole";

const logger = new DevConsole("RadioGroup");
import { Stack, type StackProps } from "../Stack";
import type { RadioProps } from "../Radio";
import type { Props } from "../internal/htmlProps";
import { isRadio } from "../internal/isRadio";
import { type RestrictedChildren } from "../internal/restrictedChildren";
import { Text } from "../Text";
import * as styles from "./RadioGroup.css";
import { type SizeVariant } from "./RadioGroup.css";

type RadioGroupOwnProps = {
  /** Label for the radio group. Optionally, you can pass your own label element via `aria-labelledby`, or `aria-label` if no visible label is needed. */
  label?: React.ReactNode;
  /**
   * `Text` variant used for the label.
   * @default "headingMD"
   */
  labelVariant?:
    | "heading4XL"
    | "heading3XL"
    | "heading2XL"
    | "headingXL"
    | "headingLG"
    | "headingMD"
    | "headingSM";
  /** The value of the currently selected radio button in controlled mode, or `null` when no radio button has been selected yet. */
  value?: string;
  /** Initially selected value in uncontrolled mode. */
  defaultValue?: string;
  /** Event handler called when the value changes. */
  onChange?: (value: string) => void;
  /** When `true`, prevents the user from interacting with the radio items. */
  disabled?: boolean;
  /**
   * Radio button components.
   *
   * **Important:** Only `Radio` components should be direct children of `RadioGroup`.
   * Passing other component types will cause runtime errors.
   *
   * @example
   * ```tsx
   * <RadioGroup label="Options" name="options">
   *   <Radio value="option1">Option 1</Radio>
   *   <Radio value="option2">Option 2</Radio>
   * </RadioGroup>
   * ```
   */
  children?: RestrictedChildren<RadioProps>;
  /** The name of the group. Required for `FormData`. */
  name?: string;
  /**
   * Size.
   * @default "md"
   */
  size?: SizeVariant;
};

export type RadioGroupProps = Props<
  "div",
  RadioGroupOwnProps &
    Omit<StackProps, keyof RadioGroupOwnProps | "defaultChecked">
>;

export const RadioGroup = React.forwardRef<HTMLDivElement, RadioGroupProps>(
  function RadioGroup(
    {
      label,
      children,
      labelVariant = "headingMD",
      className,
      size = "md",
      value: valueProp,
      onChange: onChangeProp,
      defaultValue,
      ...props
    },
    ref
  ) {
    const dir = useDirection();
    if (!label && !props["aria-labelledby"] && !props["aria-label"]) {
      logger.error(
        "A label must be provided via `label`, `aria-labelledby`, or `aria-label`."
      );
    }

    // Runtime validation in development
    if (process.env.NODE_ENV !== "production") {
      React.Children.forEach(children, child => {
        if (React.isValidElement(child) && !isRadio(child)) {
          const childType = child.type as
            | string
            | (React.ComponentType & { displayName?: string });
          const displayName =
            typeof childType === "string"
              ? childType
              : childType.displayName || childType.name;
          logger.error(
            `RadioGroup only accepts Radio as children. Received: ${displayName || String(child.type)}`
          );
        }
      });
    }

    const [value, onChange] = useControlled({
      value: valueProp,
      defaultValue,
      onChange: onChangeProp,
      componentName: "RadioGroup",
      stateVariableName: "checked",
    });
    const sizedChildren = React.Children.map(children, child =>
      React.isValidElement(child)
        ? React.cloneElement(child, { size: size, disabled: props.disabled })
        : child
    );
    return (
      <BaseRadioGroup
        // @ts-ignore - HTML `dir` attribute is typed as `string` instead of `"ltr" | "rtl" | "auto"`.
        dir={dir} // For some reason Radix doesn't inherit correct `dir` from DirectionProvider, so we pass it explicitly here.
        className={cx(styles.radioGroup({ size }), className)}
        asChild
        {...props}
        value={value}
        onChange={onChange}
      >
        <Stack gap={props.gap ?? 20} ref={ref}>
          {label && <Text variant={labelVariant}>{label}</Text>}
          {sizedChildren}
        </Stack>
      </BaseRadioGroup>
    );
  }
);
