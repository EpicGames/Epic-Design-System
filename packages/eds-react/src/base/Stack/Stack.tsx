"use client";

import React from "react";
import { cx } from "classix";
import type { PolymorphicProps } from "../Box";
import { baseStackConstruction } from "./baseStackConstruction";
import type { Variants } from "./1-stack.css";

const _defaultElement = "div";
type DefaultElement = typeof _defaultElement;

type StackOwnProps = {
  /** The gap CSS shorthand property sets the gaps (also called gutters) between rows and columns. */
  gap?: React.CSSProperties["gap"];
  /** The column-gap CSS property sets the size of the gap (gutter) between an element's columns */
  columnGap?: React.CSSProperties["columnGap"];
  /** The row-gap CSS property sets the size of the gap (gutter) between an element's rows. */
  rowGap?: React.CSSProperties["rowGap"];
  /**
   * The flex-direction CSS property sets how flex items are placed in the flex container defining the main axis and the direction (normal or reversed).
   * @default "column"
   */
  direction?: Variants["direction"];
  /** Sets `flex-wrap: nowrap`. [MDN docs](https://developer.mozilla.org/en-US/docs/Web/CSS/flex-wrap). */
  noWrap?: Variants["noWrap"];
  /**
   * The CSS align-items property sets the align-self value on all direct children as a group. In flexbox, it controls the alignment of items on the cross axis.
   * @default "stretch"
   */
  align?: Variants["align"];
  /**
   * The CSS justify-content property defines how the browser distributes space between and around content items along the main axis of a flex container and the inline axis of grid and multicol containers.
   * @default "start"
   */
  justify?: Variants["justify"];
};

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
