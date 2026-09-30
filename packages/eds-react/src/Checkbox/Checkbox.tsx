"use client";

import React, { useId } from "react";
import { cx } from "classix";
import {
  Checkbox as BaseCheckbox,
  type CheckboxProps as BaseCheckboxProps,
} from "../base/Checkbox";
import { DevConsole } from "../internal/devConsole";

const logger = new DevConsole("Checkbox");
import { Stack } from "../Stack";
import { Text } from "../Text";
import { UiHeavyCheckIconMD } from "../internal/HeavyCheckIcon";
import { UiHeavyDashIconSM } from "../internal/HeavyDashIcon";
import type { Props } from "../internal/htmlProps";
import { checkboxOwnClasses, type SizeVariant } from "./checkboxConstruction";

type CheckboxOwnProps = {
  /** Label text. */
  label?: React.ReactNode;
  /** Description text displayed below the label. */
  description?: React.ReactNode;
  /** Hide checkbox from screen readers. Use discretionally. */
  "aria-hidden"?: boolean;
  /** Specify a custom label element for the checkbox. */
  "aria-labelledby"?: string;
  /** Specify aria-label for screen readers. This will override `aria-labelledby` prop. */
  "aria-label"?: string;
  /** Specify a custom description element for the checkbox. */
  "aria-describedby"?: string;
  /** Custom props for the underlying `<button>` element. */
  buttonProps?: Omit<
    React.ComponentPropsWithoutRef<"button">,
    | "aria-labelledby"
    | "aria-label"
    | "aria-describedby"
    | "disabled"
    | "value"
    | "role"
    | "type"
    | "aria-checked"
    | "data-state"
    | "data-disabled"
  >;
  /**
   * Size.
   * @default "md"
   */
  size?: SizeVariant;
} & Pick<BaseCheckboxProps, "disabled" | "name" | "value">;

export type CheckboxProps<
  CheckedState extends NonNullable<BaseCheckboxProps["checked"]> = NonNullable<
    BaseCheckboxProps["checked"]
  >,
> = Props<
  "div",
  CheckboxOwnProps & {
    /** Value in controlled mode. */
    checked?: CheckedState;
    /** Initial value in uncontrolled mode.  */
    defaultChecked?: CheckedState;
    onChange?: (checked: CheckedState) => void;
  }
>;

// @ts-ignore - forwardRef returns non-generic type
export const Checkbox: <
  CheckedState extends NonNullable<BaseCheckboxProps["checked"]> = NonNullable<
    BaseCheckboxProps["checked"]
  >,
>(
  props: CheckboxProps<CheckedState>
) => React.ReactElement | null = React.forwardRef<
  HTMLDivElement,
  CheckboxProps
>(function Checkbox(
  {
    buttonProps,
    checked,
    className,
    disabled,
    defaultChecked,
    label,
    description,
    "aria-labelledby": ariaLabelledBy,
    "aria-label": ariaLabel,
    "aria-describedby": ariaDescribedBy,
    name,
    onChange,
    value,
    size = "md",
    ...rootProps
  },
  ref
) {
  const generatedLabelId = useId();
  const generatedDescriptionId = useId();

  if (!label && !ariaLabelledBy && !ariaLabel && !rootProps["aria-hidden"]) {
    logger.error(
      "Please provide `aria-labelledby` or `aria-label` if no label is given via props."
    );
  }

  if (description && !label) {
    logger.warn(
      "Description will not be displayed without a label. Please provide a `label` prop when using `description`."
    );
  }

  const checkbox = (
    <BaseCheckbox
      {...buttonProps}
      aria-labelledby={
        !ariaLabel
          ? ariaLabelledBy || (label ? generatedLabelId : undefined)
          : undefined
      }
      aria-label={ariaLabel}
      aria-describedby={
        ariaDescribedBy || (description ? generatedDescriptionId : undefined)
      }
      checked={checked}
      defaultChecked={defaultChecked}
      disabled={disabled}
      name={name}
      onChange={onChange}
      value={value}
      className={cx(
        buttonProps?.className,
        checkboxOwnClasses.checkbox({ size })
      )}
      checkedIcon={<UiHeavyCheckIconMD className={checkboxOwnClasses.icon} />}
      minusIcon={<UiHeavyDashIconSM className={checkboxOwnClasses.icon} />}
    />
  );
  return (
    <div
      aria-disabled={disabled}
      {...rootProps}
      ref={ref}
      className={cx(
        checkboxOwnClasses.root({ size, noLabel: !label }),
        className
      )}
    >
      {label !== undefined ? (
        <Stack
          as="label"
          align="center"
          direction="row"
          gap={8}
          className={checkboxOwnClasses.labelWrapper}
        >
          <div className={checkboxOwnClasses.checkboxContainer({ size })}>
            {checkbox}
          </div>
          <Stack direction="column" gap={4}>
            <Text
              variant={size === "lg" ? "uiLG" : "uiMD"}
              id={generatedLabelId}
              className={checkboxOwnClasses.label}
            >
              {label}
            </Text>
            {description && (
              <Text
                variant={size === "lg" ? "uiMD" : "uiSM"}
                className={checkboxOwnClasses.description}
                id={generatedDescriptionId}
              >
                {description}
              </Text>
            )}
          </Stack>
        </Stack>
      ) : (
        <div className={checkboxOwnClasses.checkboxContainer({ size })}>
          {checkbox}
        </div>
      )}
    </div>
  );
});
