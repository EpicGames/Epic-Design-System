"use client";

import React from "react";
import { cx } from "classix";
import { mergeRefs } from "../internal/mergeRefs";
import { type PolymorphicProps } from "../internal/htmlProps";
import { overrideProps } from "../internal/overrideProps";
import { useLocalization } from "../internal/useLocalization";
import { DevConsole } from "../internal/devConsole";
import { VisuallyHidden } from "../base/VisuallyHidden";
import type { CounterOwnProps } from "./CounterOwnProps";
import { CounterSizeMap } from "./counterSizeMap";

const logger = new DevConsole("Counter");
import { counterOwnClasses } from "./counterConstruction";

const defaultElement = "div";
type DefaultElement = typeof defaultElement;

export type CounterProps<C extends React.ElementType = DefaultElement> =
  PolymorphicProps<
    C,
    CounterOwnProps<React.ReactElement, React.ReactNode> & {
      /** Calculate a custom position (default position is top right). */
      calculatePosition?: (children: HTMLElement) => React.CSSProperties;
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

  /* eslint-disable react-hooks/refs -- mergeRefs only composes the refs into a callback ref; neither is read during render */
  const childrenWithRef = overrideProps(children, {
    ref: mergeRefs(
      childrenRef,
      (children?.props as { ref?: React.Ref<HTMLElement> })?.ref
    ),
  });
  /* eslint-enable react-hooks/refs */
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
          insetInlineStart: `${childWidth - CounterSizeMap[size] + overflow}px`,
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
        counterOwnClasses.root({ variant, size, shadow, dot }),
        className
      )}
      style={{ ...position, ...style }}
      ref={ref}
    >
      {dot ? <VisuallyHidden>{dotLabel}</VisuallyHidden> : value}
    </Component>
  );
  return children ? (
    <div className={counterOwnClasses.rootContainer}>
      {childrenWithRef}
      {counterElem}
    </div>
  ) : (
    <>{counterElem}</>
  );
});
