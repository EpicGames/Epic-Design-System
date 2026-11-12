"use client";

import React from "react";
import { cx } from "classix";
import * as BaseToggleGroup from "@radix-ui/react-toggle-group";
import { mergeRefs } from "../internal/mergeRefs";
import { useDirection } from "../internal/useDirection";
import { DevConsole } from "../internal/devConsole";

const logger = new DevConsole("ToggleGroup");
import { type ToggleProps, type Toggle } from "../Toggle";
import type { Props } from "../internal/htmlProps";
import { useControlled } from "../internal/useControlled";
import { useLocalization } from "../internal/useLocalization";
import { isToggle } from "../internal/isToggle";
import { Stack, type StackProps } from "../Stack";
import { focusClosestSibling } from "../internal/focusClosestSibling";
import * as styles from "./ToggleGroup.css";

export type ToggleGroupProps = Props<
  "div",
  {
    /** Label for screen readers. */
    "aria-label"?: string;
    /** Label element for screen readers. */
    "aria-labelledby"?: string;
    /**
     * Toggle button components.
     *
     * **Important:** Only `Toggle` components should be direct children of `ToggleGroup`.
     * Passing other component types will cause runtime errors.
     *
     * @example
     * ```tsx
     * <ToggleGroup aria-label="View options">
     *   <Toggle value="list">List</Toggle>
     *   <Toggle value="grid">Grid</Toggle>
     * </ToggleGroup>
     * ```
     */
    children: React.ReactElement<React.ComponentProps<typeof Toggle>>[];
    /** Disabled whole group. */
    disabled?: boolean;
    /** Change event handler about selected items. */
    onChange?: (value: string[]) => void;
    /** Remove event handler. */
    onRemove?: (
      value: string,
      event:
        | React.MouseEvent<HTMLDivElement>
        | React.KeyboardEvent<HTMLButtonElement>
    ) => void;
    /** Make all underlying items removable. */
    removable?: boolean;
    /**
     * Toggle size.
     * @default "md"
     */
    size?: ToggleProps["size"];
    /** Toggle shape variant. */
    shape?: ToggleProps["shape"];
    /** Selected items value when component is controlled. */
    value?: string[];
    /** Initial value for selected items when component is uncontrolled. */
    defaultValue?: string[];
    /** Accessibility label for the remove actions. Should be something like `Remove with backspace or delete key`. */
    removeLabel?: string;
    /**
     * Gap between the items.
     * @default 8
     */
    gap?: StackProps["gap"];
    /**
     * Layout.
     * @default "icon-and-label"
     */
    layout?: "icon-and-label" | "icon-only" | "label-only";
  }
>;

export const ToggleGroup = React.forwardRef(function ToggleGroup(
  props: ToggleGroupProps,
  ref: ToggleGroupProps["ref"]
) {
  const {
    children,
    className,
    disabled,
    defaultValue,
    gap = 8,
    onChange: onChangeProp,
    onRemove: onRemoveProp,
    removable,
    removeLabel: _removeLabel, // We don't want it in rootProps.
    size = "md",
    shape,
    layout = "icon-and-label",
    value: valueProp,
    ...rootProps
  } = props;

  const { removeLabel } = useLocalization("ToggleGroup", props);

  const [value = [], onChange] = useControlled({
    value: valueProp,
    defaultValue,
    onChange: onChangeProp,
    componentName: "ToggleGroup",
    stateVariableName: "value",
  });

  const dir = useDirection();
  if (!rootProps["aria-label"] && !rootProps["aria-labelledby"]) {
    logger.error(
      "Please provide `aria-label` or `aria-labelledby` for accessibility."
    );
  }

  // Runtime validation in development
  if (process.env.NODE_ENV !== "production") {
    React.Children.forEach(children, child => {
      if (React.isValidElement(child) && !isToggle(child)) {
        const childType = child.type as
          | string
          | (React.ComponentType & { displayName?: string });
        const displayName =
          typeof childType === "string"
            ? childType
            : childType.displayName || childType.name;
        logger.error(
          `ToggleGroup only accepts Toggle as children. Received: ${displayName || String(child.type)}`
        );
      }
    });
  }

  const containerRef = React.useRef<HTMLDivElement>(null);

  const onRemove = (
    removedValue: string,
    index: number,
    e:
      | React.KeyboardEvent<HTMLButtonElement>
      | React.MouseEvent<HTMLDivElement, MouseEvent>
  ) => {
    onRemoveProp?.(removedValue, e);

    if (value?.includes(removedValue)) {
      // onChange call needed because if the item is removed, it can't be selected anymore.
      onChange(value.filter(v => v !== removedValue));
    }

    // If we remove the last item, focus the closest one so we don't lose focus completely (for keyboard users).
    focusClosestSibling(containerRef, index);
  };

  return (
    <BaseToggleGroup.Root
      // @ts-ignore - HTML `dir` attribute is typed as `string` instead of `"ltr" | "rtl" | "auto"`.
      dir={dir} // For some reason Radix doesn't inherit correct `dir` from DirectionProvider, so we pass it explicitly here.
      // Deliberately overrides Radix's post-1.1.13 `role="toolbar"` default for
      // `type="multiple"`. The children are multi-select toggle buttons
      // (`role="button"` with `aria-pressed`), not toolbar controls, and
      // `toolbar` carries WAI-ARIA toolbar expectations that would change the
      // announced container for every existing consumer with no benefit.
      // Declared before the spread so a consumer can still override it.
      role="group"
      className={cx(styles.group, className)}
      type={"multiple"}
      onValueChange={onChange}
      value={value}
      ref={mergeRefs(containerRef, ref)}
      {...rootProps}
      asChild
    >
      <Stack gap={gap} direction="row">
        {/* eslint-disable react-hooks/refs -- `c` is a React element from Children.map,
            not a ref; cloneElement only reads its `.props`, never `.current`. */}
        {React.Children.map(children, (c, index) =>
          React.cloneElement(c, {
            size: c.props.size || size,
            disabled: c.props.disabled || disabled,
            shape: c.props.shape || shape,
            onRemove: onRemoveProp
              ? e => {
                  if (c.props.onRemove) c.props.onRemove(e);
                  onRemove(c.props.value || "", index, e);
                }
              : c.props.onRemove,
            removeLabel: c.props.removeLabel || removeLabel,
            removable:
              c.props.removable !== undefined ? c.props.removable : removable,
            _inGroup: true,
            layout: c.props.layout !== undefined ? c.props.layout : layout,
            selected: Array.isArray(value)
              ? value.includes(c.props.value || "")
              : (c.props.value || "") === value,
          })
        )}
        {/* eslint-enable react-hooks/refs */}
      </Stack>
    </BaseToggleGroup.Root>
  );
});
