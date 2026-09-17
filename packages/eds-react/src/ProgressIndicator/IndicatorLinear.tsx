import React from "react";
import { cx } from "classix";
import type { Props } from "../internal/htmlProps";
import { linearIndicator as styles } from "./IndicatorLinear.css";
import type { Internal_IndicatorElementProps } from "./types";

type IndicatorLinearProps = Props<"div", Internal_IndicatorElementProps>;

export const IndicatorLinear = ({
  className,
  error,
  max,
  value,
  ...props
}: IndicatorLinearProps) => (
  <div
    {...props}
    className={cx(styles.track, className)}
    aria-valuemin={value != null ? 0 : undefined}
    aria-valuemax={value != null ? max : undefined}
    aria-valuenow={value != null ? value : undefined}
  >
    <div
      className={cx(
        styles.progress({ error }),
        value == null && styles.indeterminate
      )}
      style={
        value != null
          ? { width: `${((value / max) * 100).toFixed(2)}%` }
          : undefined
      }
    />
  </div>
);
