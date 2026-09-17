"use client";

import React from "react";
import { cx } from "classix";
import { mergeRefs } from "../internal/mergeRefs";
import { type PolymorphicProps } from "../internal/htmlProps";
import { overrideProps } from "../internal/overrideProps";
import { useLocalization } from "../internal/useLocalization";
import { DevConsole } from "../internal/devConsole";

const logger = new DevConsole("Counter");
import { VisuallyHidden } from "../base/VisuallyHidden";
import type { Variants } from "./Counter.css";
import * as styles from "./Counter.css";

const defaultElement = "div";
type DefaultElement = typeof defaultElement;

const sizeMap: Record<NonNullable<Variants["size"]>, number> = {
  lg: 24,
  md: 20,
  sm: 16,
};

export type CounterProps<C extends React.ElementType = DefaultElement> =
  PolymorphicProps<
    C,
    {
      /** The value. */
      value: number | string;
      /** The Counter will be rendered relative to this node. */
      children?: React.ReactElement;
      /** Calculate a custom position (default position is top right). */
      calculatePosition?: (children: HTMLElement) => React.CSSProperties;
      /** Hidden label to be displayed for screen readers when using the dot variant. */
      dotLabel?: React.ReactNode;
      /**
       * Size
       * @default "md"
       */
      size?: Variants["size"];
      /** Display a box-shadow. */
      shadow?: boolean;
      /** Display only a dot without visible value. */
      dot?: boolean;
      /**
       * Variant.
       * @default "primary"
       **/
      variant?: Variants["variant"];
    }
  >;

// @ts-ignore Type annotation needed for polymorphic props but incompatible with forwardRef return type
export const Counter: <C extends React.ElementType = DefaultElement>(
  props: CounterProps<C>
  // @ts-expect-error Argument type mismatch in forwardRef
) => React.ReactElement | null = React.forwardRef(function Counter<
  C extends React.ElementType,
>(props: CounterProps<C>, ref: typeof props.ref) {
  const {
    as,
    calculatePosition,
    children,
    className,
    dot = false,
    dotLabel: _dotLabel, // Exclude from rootProps..
    shadow,
    size = "md",
    style,
    value,
    variant = "primary",
    ...rootProps
  } = props;
  const Component = as || defaultElement;

  const { dotLabel } = useLocalization("Counter", props);

  if (dot && !dotLabel) {
    logger.error(
      "Please provide `dotLabel` for accessibility when `dot = true`."
    );
  }

  const childrenRef = React.useRef<HTMLElement>(null);

  const childrenWithRef = overrideProps(children, {
    ref: mergeRefs(
      childrenRef,
      (children?.props as { ref?: React.Ref<HTMLElement> })?.ref
    ),
  });
  const [position, setPosition] = React.useState<React.CSSProperties>({});

  // Using layout effect to avoid rendering the counter at wrong position.
  React.useLayoutEffect(() => {
    if (childrenRef.current) {
      const getPosition = () => {
        const childWidth = childrenRef.current
          ? childrenRef.current.getBoundingClientRect().width
          : 0;

        // 4px overflow in both directions according to design
        const overflow = 4;
        return {
          insetBlockStart: `-${overflow}px`,
          insetInlineStart: `${childWidth - sizeMap[size] + overflow}px`,
        };
      };
      setPosition(
        calculatePosition
          ? calculatePosition(childrenRef.current)
          : getPosition()
      );
    }
  }, [childrenRef, calculatePosition, size]);

  const counterElem = (
    <Component
      {...rootProps}
      className={cx(
        styles.counterClasses({ variant, size, shadow, dot }),
        className
      )}
      style={{ ...position, ...style }}
      ref={ref}
    >
      {dot ? <VisuallyHidden>{dotLabel}</VisuallyHidden> : value}
    </Component>
  );
  return children ? (
    <div className={styles.rootContainer}>
      {childrenWithRef}
      {counterElem}
    </div>
  ) : (
    <>{counterElem}</>
  );
});
