"use client"; // useId and BaseRadioGroup use React client code

import React, { useId } from "react";
import { cx } from "classix";
import { RadioGroup as BaseRadioGroup } from "../base/RadioGroup";
import { DevConsole } from "../internal/devConsole";

const logger = new DevConsole("Radio");
import { Text } from "../Text";
import type { Props } from "../internal/htmlProps";
import { Stack } from "../Stack";
import { radioOwnClasses } from "./radioConstruction";
import type { RadioOwnProps } from "./RadioOwnProps";

export type RadioProps = Props<
  "div",
  RadioOwnProps<React.ReactNode, React.ComponentPropsWithoutRef<"button">>
>;

export const Radio = React.forwardRef<HTMLDivElement, RadioProps>(
  function Radio(
    {
      buttonProps,
      className,
      label,
      description,
      "aria-labelledby": ariaLabelledBy,
      "aria-label": ariaLabel,
      "aria-describedby": ariaDescribedBy,
      disabled = false,
      value,
      size = "md",
      ...rootProps
    },
    ref
  ) {
    const generatedLabelId = useId();
    const generatedDescriptionId = useId();
    if (!label && !ariaLabelledBy && !ariaLabel) {
      logger.error(
        "Please provide `aria-labelledby` or `aria-label` if no label is given via props."
      );
    }

    if (description && !label) {
      logger.warn(
        "Description will not be displayed without a label. Please provide a `label` prop when using `description`."
      );
    }

    const radio = (
      <BaseRadioGroup.Item
        {...buttonProps}
        value={value}
        disabled={disabled}
        aria-labelledby={
          ariaLabelledBy || (label ? generatedLabelId : undefined)
        }
        aria-label={ariaLabel}
        aria-describedby={
          ariaDescribedBy || (description ? generatedDescriptionId : undefined)
        }
        className={cx(
          radioOwnClasses.control({ size, hasLabel: !!label }),
          buttonProps?.className
        )}
      >
        <BaseRadioGroup.Indicator
          data-disabled={disabled}
          className={radioOwnClasses.indicator}
        />
      </BaseRadioGroup.Item>
    );

    return (
      <div
        {...rootProps}
        ref={ref}
        className={cx(radioOwnClasses.root({ size }), className)}
      >
        {label !== undefined ? (
          <Stack
            as="label"
            align="center"
            direction="row"
            gap={8}
            className={radioOwnClasses.labelWrapper}
            aria-disabled={disabled}
          >
            <div className={radioOwnClasses.container}>{radio}</div>
            <Stack direction="column" gap={4}>
              <Text
                id={generatedLabelId}
                variant={size === "lg" ? "uiLG" : "uiMD"}
                className={cx(
                  radioOwnClasses.label,
                  disabled && radioOwnClasses.disabled
                )}
              >
                {label}
              </Text>
              {description && (
                <Text
                  variant={size === "lg" ? "uiMD" : "uiSM"}
                  className={cx(
                    radioOwnClasses.description,
                    disabled && radioOwnClasses.disabled
                  )}
                  id={generatedDescriptionId}
                >
                  {description}
                </Text>
              )}
            </Stack>
          </Stack>
        ) : (
          radio
        )}
      </div>
    );
  }
);
