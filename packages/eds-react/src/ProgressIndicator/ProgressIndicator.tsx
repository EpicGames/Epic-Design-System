"use client"; // `useId` uses React client code

import React, { useId } from "react";
import { cx } from "classix";
import { DevConsole } from "../internal/devConsole";

const logger = new DevConsole("ProgressIndicator");
import type { Props } from "../internal/htmlProps";
import { Label } from "../internal/Label";
import { HelperText } from "../HelperText";
import { baseFieldConstruction } from "../internal/BaseField/baseFieldConstruction";
import { useLocale } from "../EDSProvider";
import {
  progressIndicatorOwnClasses,
  type Variants,
} from "./progressIndicatorConstruction";
import { IndicatorCircular } from "./IndicatorCircular";
import { IndicatorLinear } from "./IndicatorLinear";
import type { ProgressIndicatorOwnProps } from "./ProgressIndicatorOwnProps";

export type ProgressIndicatorProps<
  Variant extends Variants["variant"] = "linear",
> = Props<"div", ProgressIndicatorOwnProps<React.ReactNode, Variant>>;

// @ts-ignore Type annotation needed for polymorphic props but incompatible with forwardRef return type
export const ProgressIndicator: <
  Variant extends Variants["variant"] = "linear",
>(
  props: ProgressIndicatorProps<Variant>
) => React.ReactElement | null = React.forwardRef(function ProgressIndicator<
  Variant extends Variants["variant"] = "linear",
>(props: ProgressIndicatorProps<Variant>, ref: typeof props.ref) {
  const locale = useLocale();
  const {
    "aria-label": ariaLabel,
    "aria-labelledby": ariaLabelledby,
    "aria-valuetext": ariaValueText,
    "aria-describedby": ariaDescribedBy,
    className,
    error,
    label,
    max = 100,
    role = "progressbar",
    labelPosition = "end",
    value,
    variant = "linear",
    valueFormatter = (value: number) =>
      (value / max).toLocaleString(locale, {
        style: "percent",
      }),
    ...rootProps
  } = props;

  const errorTextId = useId();
  const labelId = useId();
  const indicatorProps = {
    "aria-valuetext": ariaValueText,
    "aria-labelledby": !ariaLabel ? ariaLabelledby || labelId : undefined,
    "aria-label": ariaLabel,
    "aria-describedby": [error && errorTextId, ariaDescribedBy]
      .filter(Boolean)
      .join(" "),
    max,
    value,
    role,
  };

  if (!label && !ariaLabel && !ariaLabelledby && !rootProps["aria-hidden"]) {
    logger.error(
      "A label must be provided via `label`, `aria-labelledby`, or `aria-label`, or the element should be hidden from accessibility APIs with `aria-hidden`."
    );
  }

  if (labelPosition === "start" && variant !== "circular")
    logger.error(
      '`labelPosition` prop is supported only with `variant="circular"`'
    );

  const progressIndicator =
    variant === "circular" ? (
      <IndicatorCircular {...indicatorProps} />
    ) : (
      <IndicatorLinear {...indicatorProps} error={Boolean(error)} />
    );

  return (
    <div
      {...rootProps}
      className={cx(progressIndicatorOwnClasses.root({ variant }), className)}
      ref={ref}
    >
      {labelPosition === "start" && progressIndicator}
      {label && (
        <Label
          variant="uiMD"
          className={progressIndicatorOwnClasses.label}
          id={labelId}
        >
          <span>{label}</span>
          {value != null && variant === "linear" && (
            <span
              className={progressIndicatorOwnClasses.valueLabel({
                error: Boolean(error),
              })}
            >
              {valueFormatter(value)}
            </span>
          )}
        </Label>
      )}
      {labelPosition === "end" && progressIndicator}
      {error && (
        <HelperText
          error
          className={baseFieldConstruction.descriptionRow}
          id={errorTextId}
        >
          {error}
        </HelperText>
      )}
    </div>
  );
});
