import React from "react";
import { cx } from "classix";
import type { Props } from "../internal/htmlProps";
import { circularIndicator as styles } from "./IndicatorCircular.css";
import type { Internal_IndicatorElementProps } from "./types";

type IndicatorCircularProps = Props<"svg", Internal_IndicatorElementProps>;

export const IndicatorCircular = ({
  max,
  value,
  className,
  ...props
}: IndicatorCircularProps) => {
  const radius = 11; // TODO: calculate this value based on tokens?
  const dashArray = 2 * Math.PI * radius;
  const dashOffset = dashArray * ((max - (value ?? 25)) / max);

  return (
    <svg
      {...props}
      viewBox="0 0 24 24"
      className={cx(styles.root, className)}
      aria-valuemin={value != null ? 0 : undefined}
      aria-valuemax={value != null ? max : undefined}
      aria-valuenow={value != null ? value : undefined}
    >
      <circle className={styles.track} cx="50%" cy="50%" r={radius} />
      <circle
        className={cx(styles.progress, value == null && styles.indeterminate)}
        cx="50%"
        cy="50%"
        r={radius}
        strokeDasharray={dashArray}
        strokeDashoffset={dashOffset}
      />
    </svg>
  );
};
