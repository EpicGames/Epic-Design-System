"use client";

import React from "react";
import { cx } from "classix";
import * as BaseToggleGroup from "@radix-ui/react-toggle-group";
import { mergeRefs } from "../internal/mergeRefs";
import { type Direction, useDirection } from "../internal/useDirection";
import { DevConsole } from "../internal/devConsole";
import { isSegment } from "../internal/isSegment";

const logger = new DevConsole("SegmentedControl");
import type { Props } from "../internal/htmlProps";
import type { RestrictedChildren } from "../internal/restrictedChildren";
import { useAnimateSelected } from "../internal/useAnimateSelected";
import { useControlled } from "../internal/useControlled";
import { type SegmentLayout, type Segment, type SegmentProps } from "./Segment";
import * as styles from "./SegmentedControl.css";

type SupportedValue = string;

type SegmentChild = React.ReactElement<React.ComponentProps<typeof Segment>> & {
  ref?: SegmentProps["ref"];
};

type SegmentedControlOwnProps<T extends SupportedValue> = {
  /**
   * The value for the selected segment, if controlled.
   */
  value?: T;
  /**
   * The value of the selected segment, if uncontrolled.
   */
  defaultValue?: T;
  /**
   * The segments to display in the segmented control.
   */
  children: RestrictedChildren<
    React.ComponentProps<typeof Segment> & { ref?: SegmentProps["ref"] }
  >;
  /**
   * Specify aria-label for screen readers. This will override `aria-labelledby` prop.
   */
  "aria-label"?: string;
  /**
   * Specify a custom label element for the segmented control.
   */
  "aria-labelledby"?: string;
  /**
   * The change event handler when a segment is clicked.
   */
  onChange?: (value: T) => void;
  /**
   * Disable the segmented control.
   */
  disabled?: boolean;
  /**
   * The layout of the segmented control.
   * @default "label-only"
   */
  layout?: SegmentLayout;
  /**
   * The size of the segmented control.
   * @default "md"
   */
  size?: "md" | "sm";
  /**
   * Controls how the segmented control is sized.
   *
   * When `true` (default), the control fills 100% of its parent and every
   * segment is equal width; long labels truncate (with a tooltip) when there is
   * not enough room.
   *
   * When `false`, the control sizes to its content (`fit-content`, capped to the
   * parent width) and segments size to their labels, shrinking and truncating
   * only when the parent is too narrow.
   *
   * No-op for the `icon-only` layout, which is always content-sized.
   *
   * TODO(v4): flip the default to `false` so the control is content-sized by
   * default.
   * @default true
   */
  fullWidth?: boolean;
};

export type SegmentedControlProps<T extends SupportedValue> = Props<
  "div",
  SegmentedControlOwnProps<T>
>;

// @ts-ignore - forwardRef strips generic arguments
export const SegmentedControl: <T extends SupportedValue>(
  props: SegmentedControlProps<T>
) => React.ReactElement | null = React.forwardRef(function SegmentedControl<
  T extends SupportedValue,
>(
  {
    children,
    onChange: onChangeProp = () => {},
    layout = "label-only",
    size = "md",
    fullWidth = true,
    value: valueProp,
    defaultValue,
    className,
    ...rootProps
  }: SegmentedControlProps<T>,
  ref: typeof rootProps.ref
) {
  const dir = useDirection();
  const [value, onChange] = useControlled({
    value: valueProp,
    onChange: onChangeProp,
    defaultValue,
    componentName: "SegmentedControl",
    stateVariableName: "value",
  });

  const calculateStyles = React.useCallback(
    (
      container: HTMLDivElement,
      activeElement: HTMLButtonElement,
      direction: Direction
    ) => {
      const translateValue =
        direction === "rtl"
          ? -(
              container.offsetWidth -
              activeElement.offsetLeft -
              activeElement.offsetWidth
            )
          : activeElement.offsetLeft;

      return {
        insetBlockStart: activeElement.offsetTop,
        height: `${activeElement.clientHeight}px`,
        width: `${activeElement.clientWidth}px`,
        transform: `translateX(${translateValue}px)`,
      };
    },
    []
  );

  const {
    containerRef,
    activeElementRef,
    elementStyle,
    isAnimating,
    animatedElementRef,
  } = useAnimateSelected<HTMLDivElement, HTMLButtonElement>({
    calculateStyles,
    dir,
  });

  if (!rootProps["aria-label"] && !rootProps["aria-labelledby"]) {
    logger.error(
      "Please provide `aria-label` or `aria-labelledby` for accessibility."
    );
  }

  // Runtime validation in development
  if (process.env.NODE_ENV !== "production") {
    React.Children.forEach(children, child => {
      if (React.isValidElement(child) && !isSegment(child)) {
        const childType = child.type as
          | string
          | (React.ComponentType & {
              displayName?: string;
              render?: { name?: string };
            });
        const displayName =
          typeof childType === "string"
            ? childType
            : childType.displayName || childType.name || childType.render?.name;
        logger.error(
          `SegmentedControl only accepts Segment as children. Received: ${displayName || String(child.type)}`
        );
      }
    });
  }

  return (
    <BaseToggleGroup.Root
      // @ts-ignore - HTML `dir` attribute is typed as `string` instead of `"ltr" | "rtl" | "auto"`.
      dir={dir} // For some reason Radix doesn't inherit correct `dir` from DirectionProvider, so we pass it explicitly here.
      // Pins the role shipped at v3.8.0: Radix switched its default from
      // `group` to `radiogroup` at 1.1.13, so without this a bump would move a
      // published ARIA contract on its own. The `role="radio"` segments do want
      // a `radiogroup` owner, but that correction changes what consumers query
      // by, so it is deferred to v4, see
      // `openspec/specs/toggle-group-a11y-contract`. Declared before the spread
      // so a consumer can still override it.
      role="group"
      {...rootProps}
      className={cx(
        styles.group({ size, layout, fullWidth }),
        styles.animated({ animating: isAnimating }),
        className
      )}
      type="single"
      onValueChange={value => {
        if (value) {
          onChange(value as T);
        }
      }}
      value={value}
      ref={mergeRefs(ref, containerRef)}
    >
      {React.Children.map(children, child => {
        if (!React.isValidElement(child) || !isSegment(child)) return child;
        const c = child as SegmentChild;
        return React.cloneElement(c, {
          size: size || c.props.size,
          _groupLayout: layout,
          _groupFullWidth: fullWidth,
          _groupDisabled: rootProps.disabled,
          // internal prop needed for setting data-state-eds due to radix-ui bug https://github.com/radix-ui/primitives/issues/602
          _selected: (c.props.value || "") === value,
          // set mergeRefs only if the segment is selected otherwise use the ref from the original element
          ref:
            c.props.value === value
              ? mergeRefs(activeElementRef, c.ref)
              : c.ref,
        });
      })}
      <div
        ref={animatedElementRef}
        className={styles.animatedIndicator}
        style={elementStyle}
        aria-hidden={true}
      />
    </BaseToggleGroup.Root>
  );
});
