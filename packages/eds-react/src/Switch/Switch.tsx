"use client";

import React, { useId } from "react";
import { cx } from "classix";
import { Switch as BaseSwitch } from "../base/Switch";
import { Text } from "../Text";
import { getDisabledClickHandlers } from "../internal/disabledClickHandlers";
import type { Props } from "../internal/htmlProps";
import { DevConsole } from "../internal/devConsole";

const logger = new DevConsole("Switch");
import { Stack } from "../Stack";
import {
  UiCheckIconMD,
  UiCheckIconSM,
  UiCheckIconXS,
} from "../internal/CheckIcon";
import { UiXIconSM, UiXIconXS, UiXIcon2XS } from "../internal/XIcon";
import { useControlled } from "../internal/useControlled";
import { switchOwnClasses } from "./switchConstruction";
import type { SwitchOwnProps } from "./SwitchOwnProps";

export type SwitchProps = Props<
  "div",
  SwitchOwnProps<React.ReactNode, React.ComponentPropsWithoutRef<"button">>
>;

export const Switch = React.forwardRef<HTMLDivElement, SwitchProps>(
  function Switch(
    {
      "aria-label": ariaLabel,
      "aria-labelledby": ariaLabelledBy,
      buttonProps,
      checked: checkedProp,
      className,
      defaultChecked,
      disabled,
      label,
      name,
      onChange: onChangeProp,
      required,
      size = "md",
      value,
      withIcon = false,
      ...rootProps
    },
    ref
  ) {
    const [checked = false, onChange] = useControlled({
      value: checkedProp,
      defaultValue: defaultChecked,
      onChange: onChangeProp,
      componentName: "Switch",
      stateVariableName: "checked",
    });

    const generatedId = useId();
    // `size={false}` opts out of the built-in size styles for responsive use.
    const sizeVariant = size === false ? undefined : size;
    // The check and cross glyphs are artwork rather than geometry, so an
    // opted-out switch still renders one, at the default size, sized by the
    // consumer's own CSS.
    const iconSize = sizeVariant ?? "md";
    const showCheckIcon = checked && withIcon;
    const showXIcon = !checked && withIcon;

    if (!label && !ariaLabelledBy && !ariaLabel) {
      logger.error(
        "Please provide `aria-labelledby` or `aria-label` if no label is given via props."
      );
    }

    const switchElem = (
      <BaseSwitch
        {...buttonProps}
        aria-labelledby={
          !ariaLabel
            ? ariaLabelledBy || (label ? generatedId : undefined)
            : undefined
        }
        aria-label={ariaLabel}
        checked={checked}
        className={cx(switchOwnClasses.track({ size }), buttonProps?.className)}
        disabled={disabled}
        name={name}
        onChange={onChange}
        required={required}
        value={value}
        {...getDisabledClickHandlers(disabled)}
      >
        <BaseSwitch.Thumb className={switchOwnClasses.thumb} />
        {showCheckIcon && iconSize === "lg" && (
          <UiCheckIconMD className={switchOwnClasses.checkIcon} />
        )}
        {showCheckIcon && iconSize === "md" && (
          <UiCheckIconSM className={switchOwnClasses.checkIcon} />
        )}
        {showCheckIcon && iconSize === "sm" && (
          <UiCheckIconXS className={switchOwnClasses.checkIcon} />
        )}
        {showXIcon && iconSize === "lg" && (
          <UiXIconSM className={switchOwnClasses.xIcon} />
        )}
        {showXIcon && iconSize === "md" && (
          <UiXIconXS className={switchOwnClasses.xIcon} />
        )}
        {showXIcon && iconSize === "sm" && (
          <UiXIcon2XS className={switchOwnClasses.xIcon} />
        )}
      </BaseSwitch>
    );

    return (
      <div
        aria-disabled={disabled}
        {...rootProps}
        ref={ref}
        className={cx(
          switchOwnClasses.root({ size, noLabel: !label && label !== 0 }),
          className
        )}
      >
        {label !== undefined ? (
          <Stack
            as="label"
            align="center"
            direction="row"
            gap={16}
            className={switchOwnClasses.labelWrapper}
          >
            <div className={switchOwnClasses.container}>{switchElem}</div>
            <Text
              id={generatedId}
              variant={
                size === false ? "inherit" : size === "lg" ? "uiLG" : "uiMD"
              }
              className={switchOwnClasses.label}
            >
              {label}
            </Text>
          </Stack>
        ) : (
          <div className={switchOwnClasses.container}>{switchElem}</div>
        )}
      </div>
    );
  }
);
