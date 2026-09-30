"use client"; // useId and BaseRadioGroup use React client code

import React, { useId } from "react";
import { cx } from "classix";
import { RadioGroup as BaseRadioGroup } from "../base/RadioGroup";
import { DevConsole } from "../internal/devConsole";

const logger = new DevConsole("Radio");
import { Text } from "../Text";
import type { Props } from "../internal/htmlProps";
import { Stack } from "../Stack";
import { radioOwnClasses, type SizeVariant } from "./radioConstruction";

type RadioOwnProps = {
  /** Label text. */
  label?: React.ReactNode;
  /** Description text displayed below the label. */
  description?: React.ReactNode;
  /** Disabled state. */
  disabled?: boolean;
  /** The value used to identify the radio button within a radio group. Should be unique within the group. */
  value: string;
  /** Specify a custom label element for the radio button. */
  "aria-labelledby"?: string;
  /** Specify a label element for screen readers. */
  "aria-label"?: string;
  /** Specify a custom description element for the radio button. */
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
};

export type RadioProps = Props<"div", RadioOwnProps>;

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
