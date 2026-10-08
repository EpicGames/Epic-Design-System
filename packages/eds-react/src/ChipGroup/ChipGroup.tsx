"use client"; // Uses React hooks (`useRef`) and DOM event handlers

import React from "react";
import { cx } from "classix";
import { mergeRefs } from "../internal/mergeRefs";
import { focusClosestEnabledControl } from "../internal/focusClosestEnabledControl";
import type { Props } from "../internal/htmlProps";
import { Chip, type ChipProps } from "../Chip";
import { isChip } from "../internal/isChip";
import { DevConsole } from "../internal/devConsole";
import { getInvalidChildErrorMessage } from "../internal/getInvalidChildErrorMessage";
import { Stack, type StackProps } from "../Stack";
import * as styles from "./ChipGroup.css";

const logger = new DevConsole("ChipGroup");

type ChipGroupOwnProps<Value extends string> = {
  /**
   * Chip components.
   *
   * **Important:** Only `Chip` components should be direct children of `ChipGroup`.
   * Passing other component types will cause runtime errors.
   *
   * @example
   * ```tsx
   * <ChipGroup>
   *   <Chip value="tag1">Tag 1</Chip>
   *   <Chip value="tag2">Tag 2</Chip>
   * </ChipGroup>
   * ```
   */
  children: React.ReactElement<React.ComponentProps<typeof Chip>>[];
  /** Called with the values of the chips left after a chip is removed. `value` prop is needed for each `Chip`. */
  onRemove?: (newValues: Value[]) => void;
  /** Size for the `Chip` components.*/
  size?: ChipProps["size"];
  /** Emhphasis for the `Chip` components. */
  emphasis?: ChipProps["emphasis"];
  /** When `true`, prevents the user from interacting with the chip items. */
  disabled?: boolean;
};

export type ChipGroupProps<Value extends string = string> = Props<
  "div",
  ChipGroupOwnProps<Value> &
    Omit<StackProps, keyof ChipGroupOwnProps<Value> | "as">
>;

// @ts-ignore - forwardRef returns non-generic type
export const ChipGroup = React.forwardRef(function ChipGroup<
  Value extends string,
>(
  {
    children,
    className,
    disabled,
    emphasis,
    onRemove: onRemoveProp,
    size,
    style,
    ...rootProps
  }: ChipGroupProps<Value>,
  ref: ChipGroupProps<Value>["ref"]
) {
  // Runtime validation in development
  if (process.env.NODE_ENV !== "production") {
    React.Children.forEach(children, child => {
      if (!isChip(child)) {
        logger.error(getInvalidChildErrorMessage(child, "Chip", "ChipGroup"));
      }
    });
  }

  const onRemove = (removedValue: Value | undefined, index: number) => {
    const newValues = React.Children.map(children, child =>
      React.isValidElement<ChipProps<Value>>(child) && child.type === Chip
        ? child.props.value
        : undefined
    ).filter(v => v !== undefined && v !== removedValue);
    onRemoveProp?.(newValues);

    focusClosestEnabledControl(containerRef, index);
  };

  const containerRef = React.useRef<HTMLDivElement>(null);

  return (
    <Stack
      gap={8}
      direction="row"
      ref={mergeRefs(containerRef, ref)}
      {...rootProps}
      className={cx(className, styles.root)}
      style={{
        alignContent: "flex-start",
        ...style,
      }}
    >
      {/* eslint-disable-next-line react-hooks/refs -- containerRef is only dereferenced inside the onRemove event handler, never during render */}
      {React.Children.map(children, (child, index) =>
        React.isValidElement<ChipProps<Value>>(child) && child.type === Chip
          ? React.cloneElement(child, {
              disabled:
                disabled !== undefined ? disabled : child.props.disabled,
              size,
              emphasis,
              onRemove: e => {
                if (child.props.onRemove) child.props.onRemove(e);
                onRemove(child.props.value, index);
              },
            })
          : child
      )}
    </Stack>
  );
});
