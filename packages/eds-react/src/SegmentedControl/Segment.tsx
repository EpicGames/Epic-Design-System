"use client";

import React from "react";
import * as BaseToggleGroup from "@radix-ui/react-toggle-group";
import { cx } from "classix";
import { DevConsole } from "../internal/devConsole";

const logger = new DevConsole("Segment");
import { Tooltip, type TooltipProps } from "../Tooltip";
import { overrideProps } from "../internal/overrideProps";
import { useIsTruncated } from "../internal/useIsTruncated";
import type { Props } from "../internal/htmlProps";
import { Stack } from "../Stack";
import { type IconProps } from "../Icon";
import { themeVars } from "../theme/themeVars.css";
import * as styles from "./Segment.css";

export type SegmentLayout = "icon-and-label" | "icon-only" | "label-only";

type SegmentOwnProps = {
  /** The value used to identify the segment within the group. Should be unique within the group. */
  value: string;
  /** Label text. */
  label: React.ReactNode;
  /** Icon. */
  icon?: React.ReactNode;
  /** Disabled state. */
  disabled?: boolean;
  /** Props passed to the default tooltip used for icon-only segments. */
  tooltipProps?: Partial<TooltipProps>;
  /** Size. */
  size?: "md" | "sm";
  /** @internal */
  _groupLayout?: SegmentLayout;
  /** @internal */
  _groupFullWidth?: boolean;
  /** @internal */
  _groupDisabled?: boolean;
  /** @internal internal prop for setting data-state-eds due to radix-ui bug https://github.com/radix-ui/primitives/issues/602 */
  _selected?: boolean;
};

export type SegmentProps = Props<"button", SegmentOwnProps>;

export const Segment = React.forwardRef(function Segment(
  {
    className,
    value,
    label,
    icon,
    size = "md",
    tooltipProps,
    _groupLayout = "label-only",
    _groupFullWidth = true,
    _groupDisabled,
    _selected,
    ...rootProps
  }: SegmentProps,
  ref: SegmentProps["ref"]
) {
  const layout = _groupLayout;
  const iconWithSize = overrideProps<IconProps>(icon, {
    _sizeVar: {
      md: themeVars.selection.icon.internal.xl,
      sm: themeVars.selection.icon.internal.lg,
    }[size],
  });

  if (layout !== "label-only" && !icon) {
    logger.error("Please provide icon when using this layout:", layout);
  }
  const labelRef = React.useRef<HTMLDivElement>(null);
  const [isTruncated, refresh] = useIsTruncated(labelRef);
  const segment = (
    <BaseToggleGroup.Item
      className={cx(
        className,
        styles.item({ layout, size, fullWidth: _groupFullWidth })
      )}
      ref={ref}
      value={value}
      data-state-eds={_selected ? "on" : "off"}
      {...rootProps}
    >
      {layout !== "label-only" && <Stack align="center">{iconWithSize}</Stack>}
      {layout !== "icon-only" && (
        <div className={styles.truncate} ref={labelRef} onMouseEnter={refresh}>
          {label}
        </div>
      )}
    </BaseToggleGroup.Item>
  );
  return layout === "icon-only" || isTruncated ? (
    <Tooltip
      label={label}
      {...tooltipProps}
      disabled={rootProps.disabled || _groupDisabled}
    >
      {segment}
    </Tooltip>
  ) : (
    segment
  );
});
