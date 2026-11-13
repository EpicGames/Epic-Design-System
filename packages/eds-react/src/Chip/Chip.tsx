"use client";

import React from "react";
import { cx } from "classix";
import type { Props } from "../internal/htmlProps";
import { overrideProps } from "../internal/overrideProps";
import { Text } from "../Text";
import { XButton } from "../XButton";
import { getDisabledClickHandlers } from "../internal/disabledClickHandlers";
import { Stack } from "../Stack";
import { type IconProps } from "../Icon";
import { themeVars } from "../theme/themeVars.css";
import * as styles from "./Chip.css";
import type { Variants } from "./Chip.css";

type ChipOwnProps<Value extends string> = {
  /** Label text. */
  label: React.ReactNode;
  /** Icon. */
  icon?: React.ReactNode;
  /**
   * Component size.
   * @default "md"
   */
  size?: Variants["size"];
  /**
   * Emphasis (affects the color).
   * @default "low"
   */
  emphasis?: Variants["emphasis"];
  /** Handler for clicking or pressing the `XButton`. */
  onRemove?: (
    e:
      | React.MouseEvent<HTMLButtonElement>
      | React.KeyboardEvent<HTMLDivElement>
      | React.KeyboardEvent<HTMLButtonElement>
  ) => void;
  /** Accessibility label for the remove action, should be something like `Remove ${label}`. */
  removeLabel: string;
  /** Disable component. */
  disabled?: boolean;
  /** Value used to uniquely identify the `Chip` within a `ChipGroup`. */
  value?: Value;
};

export type ChipProps<Value extends string = string> = Props<
  "div",
  ChipOwnProps<Value>
>;

const iconSize = {
  lg: "md",
  md: "xs",
  sm: "xxs",
} as const;

export const Chip = React.forwardRef(function Chip<
  Value extends string = string,
>(
  {
    className,
    disabled,
    emphasis = "low",
    icon: iconProp,
    label,
    onRemove,
    removeLabel,
    size = "md",
    ...rootProps
  }: ChipProps<Value>,
  ref: typeof rootProps.ref
) {
  return (
    <Stack
      noWrap
      align="center"
      direction="row"
      gap={4}
      onKeyDown={
        onRemove
          ? (e: React.KeyboardEvent<HTMLDivElement>) => {
              if (e.key === "Backspace" || e.key === "Delete") {
                onRemove(e);
              }
            }
          : undefined
      }
      {...rootProps}
      {...getDisabledClickHandlers(disabled)}
      className={cx(styles.root({ size, emphasis, disabled }), className)}
      ref={ref}
    >
      <Stack
        direction="row"
        className={styles.iconAndLabel}
        align="center"
        _gapVar={
          {
            lg: themeVars.selection.gap.internal.lg,
            md: themeVars.selection.gap.internal.md,
            sm: themeVars.selection.gap.internal.sm,
          }[size]
        }
      >
        {iconProp &&
          overrideProps<IconProps>(iconProp, {
            _sizeVar: {
              lg: themeVars.selection.icon.external.lg,
              md: themeVars.selection.icon.external.md,
              sm: themeVars.selection.icon.external.sm,
            }[size],
          })}
        <Text
          variant={size === "sm" ? "uiSM" : "uiMD"}
          className={styles.label}
        >
          {label}
        </Text>
      </Stack>
      <XButton
        disabled={disabled}
        aria-label={removeLabel}
        inverse={emphasis === "high"}
        size={iconSize[size]}
        onClick={onRemove}
        noDisabledOpacity
      />
    </Stack>
  );
});
