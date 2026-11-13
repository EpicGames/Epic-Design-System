"use client";

import React from "react";
import { cx } from "classix";
import type { PolymorphicProps } from "../Box";
import { DevConsole } from "../../internal/devConsole";
import type { StackOwnProps } from "./BaseStackOwnProps";
import { baseStackConstruction } from "./baseStackConstruction";

const logger = new DevConsole("Stack");

const _defaultElement = "div";
type DefaultElement = typeof _defaultElement;

export type StackProps<C extends React.ElementType = DefaultElement> =
  PolymorphicProps<C, StackOwnProps>;

// @ts-ignore Type annotation needed for polymorphic props but incompatible with forwardRef return type
export const Stack: <C extends React.ElementType = DefaultElement>(
  props: StackProps<C>
) => React.ReactElement | null = React.forwardRef(function Stack<
  C extends React.ElementType = DefaultElement,
>(
  {
    align = "stretch",
    as,
    className,
    columnGap,
    direction = "column",
    gap,
    justify = "start",
    noWrap = false,
    rowGap,
    style: styleProp,
    ...props
  }: StackProps<C>,
  ref: typeof props.ref
) {
  const Component = as || _defaultElement;
  if (justify === "baseline")
    logger.warn(
      '`justify="baseline"` is deprecated and has no effect on a flex container; use `align="baseline"` to align children on their text baseline.'
    );
  const style: React.CSSProperties = React.useMemo(() => {
    const allGapProps = {
      gap,
      rowGap,
      columnGap,
    };
    type GapProps = typeof allGapProps;
    // Workaround for a weird issue, likely a React bug.
    const definedGapProps: Partial<GapProps> = Object.fromEntries(
      ["gap", "rowGap", "columnGap"]
        .filter(key => allGapProps[key as keyof GapProps] !== undefined)
        .map(key => [key, allGapProps[key as keyof GapProps]])
    );
    return {
      ...definedGapProps,
      ...(styleProp as React.CSSProperties),
    };
  }, [columnGap, gap, rowGap, styleProp]);
  return (
    <Component
      style={style}
      {...props}
      className={cx(
        baseStackConstruction.root({ direction, align, justify, noWrap }),
        className
      )}
      ref={ref}
    />
  );
});
