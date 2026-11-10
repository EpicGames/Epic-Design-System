"use client";

import React, { useId } from "react";
import { cx } from "classix";
import MinusIcon from "@epicgames/eds-react/icons/MinusIcon";
import PlusIcon from "@epicgames/eds-react/icons/PlusIcon";
import { type Props } from "../internal/htmlProps";
import { IconButton } from "../IconButton";
import { Stack } from "../Stack";
import { useLocalization } from "../internal/useLocalization";
import { useControlled } from "../internal/useControlled";
import { stringToNumberOrNull } from "../internal/stringToNumberOrNull";
import { DevConsole } from "../internal/devConsole";

const logger = new DevConsole("NumberStepper");
import { modifyNumber } from "../internal/modifyNumber";
import { themeVars } from "../theme/themeVars.css";
import { NumberStepperInput } from "./NumberStepperInput";
import * as styles from "./NumberStepper.css";

export type NumberStepperProps = Omit<
  Props<
    "div",
    {
      /** Value in controlled mode. */
      value?: number | null;
      /** Default value for uncontrolled mode. */
      defaultValue?: number | null;
      /** Name to be used in forms. */
      name?: string;
      /** Error state. */
      error?: boolean;
      /** Disabled component. */
      disabled?: boolean;
      /** Read-only state. */
      readOnly?: boolean;
      /** Max. number to get with plus button or up arrow. */
      max?: number;
      /** Min. number to get with min button or down arrow. */
      min?: number;
      /** Change event for value changes. */
      onChange?: (
        value: number | null,
        event?: React.ChangeEvent<HTMLInputElement>
      ) => void;
      /** Custom props for the underlying `<input>` element. */
      inputProps?: Omit<
        Partial<React.ComponentPropsWithoutRef<"input">>,
        | "min"
        | "max"
        | "onChange"
        | "aria-label"
        | "aria-describedby"
        | "aria-labelledby"
        | "readOnly"
        | "name"
        | "defaultValue"
        | "value"
      >;
      /** Accessibility label for minus button. */
      decrementLabel?: string;
      /** Accessibility label for plus button. */
      incrementLabel?: string;
      /**
       * Size variant.
       * @default "md"
       */
      size?: styles.Variants["size"];
    }
  >,
  "children"
>;

export const NumberStepper = React.forwardRef<
  HTMLDivElement,
  NumberStepperProps
>(function NumberStepper(props: NumberStepperProps, ref: typeof props.ref) {
  const {
    error,
    className,
    disabled,
    inputProps: inputPropsProp,
    max,
    min,
    name,
    onChange: onChangeProp,
    readOnly,
    value: valueProp,
    defaultValue,
    size = "md",
    // We don't want these in rootProps.
    decrementLabel: _decrementLabel,
    incrementLabel: _incrementLabel,
    "aria-label": ariaLabel,
    "aria-describedby": ariaDescribedBy,
    "aria-labelledby": ariaLabelledBy,
    ...rootProps
  } = props;
  if (!ariaLabel && !ariaLabelledBy) {
    logger.error(
      "Please provide `aria-label` or `aria-labelledby` for accessibility."
    );
  }
  if (error && !ariaDescribedBy) {
    logger.error(
      "Please provide `aria-describedby` at least in error state for accessibility."
    );
  }
  const { decrementLabel, incrementLabel } = useLocalization(
    "NumberStepper",
    props
  );
  const [value = null, onChange] = useControlled({
    value: valueProp,
    defaultValue,
    onChange: onChangeProp,
    componentName: "NumberStepper",
    stateVariableName: "value",
  });
  if (value && value > Number.MAX_VALUE) {
    logger.error("Values larger than `Number.MAX_VALUE` are not supported.");
  }
  const generatedId = useId();
  const inputId = inputPropsProp?.id || generatedId;
  const maxLimitReached = max !== undefined && value !== null && value >= max;
  const minLimitReached = min !== undefined && value !== null && value <= min;
  const stringValue = value === null ? "" : `${value}`;
  const inputProps: Partial<React.ComponentPropsWithRef<"input">> = {
    "aria-invalid": error || undefined,
    ...inputPropsProp,
    min,
    max,
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
      const numberValue = stringToNumberOrNull(e.target.value);
      if (numberValue !== value) onChange?.(numberValue, e);
    },
    value: stringValue,
    disabled,
    "aria-label": ariaLabel,
    "aria-describedby": ariaDescribedBy,
    "aria-labelledby": ariaLabelledBy,
    readOnly,
    name,
    id: inputId,
  };
  return (
    <Stack
      _gapVar={
        {
          lg: themeVars.input.gap.horizontal.standard.lg,
          md: themeVars.input.gap.horizontal.standard.md,
          sm: themeVars.input.gap.horizontal.standard.sm,
        }[size]
      }
      align="center"
      justify="center"
      direction="row"
      noWrap
      className={cx(styles.root({ size, disabled }), className)}
      ref={ref}
      {...rootProps}
    >
      <IconButton
        round
        icon={<MinusIcon />}
        disabled={disabled || readOnly || minLimitReached}
        aria-label={decrementLabel}
        aria-controls={inputId}
        size={size === "sm" ? "sm" : "md"}
        onClick={() =>
          modifyNumber({
            stringValue,
            direction: "minus",
            inputProps,
            valueAsNumber: true,
            onChange,
          })
        }
      />
      <NumberStepperInput {...{ size, inputProps }} />
      <IconButton
        round
        icon={<PlusIcon />}
        disabled={disabled || readOnly || maxLimitReached}
        aria-label={incrementLabel}
        aria-controls={inputId}
        size={size === "sm" ? "sm" : "md"}
        onClick={() =>
          modifyNumber({
            stringValue,
            direction: "plus",
            inputProps,
            valueAsNumber: true,
            onChange,
          })
        }
      />
    </Stack>
  );
});
