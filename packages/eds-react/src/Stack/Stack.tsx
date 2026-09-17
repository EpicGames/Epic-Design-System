"use client";

import React from "react";
import { cx } from "classix";
// eslint-disable-next-line @typescript-eslint/no-restricted-imports
import { assignInlineVars } from "@vanilla-extract/dynamic";
import {
  Stack as BaseStack,
  type StackProps as BaseStackProps,
} from "../base/Stack";
import { themeVars, type DimensionTokens } from "../theme/themeVars.css";
import { stackConstruction, stackOwnClasses } from "./stackConstruction";

const _defaultElement = "div";
type DefaultElement = typeof _defaultElement;

export type StackProps<C extends React.ElementType = DefaultElement> =
  BaseStackProps<C> & {
    /**
     * The gap CSS shorthand property sets the gaps (also called gutters) between rows and columns.
     * @default 16
     */
    gap?: DimensionTokens | 0;
    /** The row-gap CSS property sets the size of the gap (gutter) between an element's rows. */
    rowGap?: DimensionTokens | 0;
    /** The column-gap CSS property sets the size of the gap (gutter) between an element's columns */
    columnGap?: DimensionTokens | 0;
    /** @internal **/
    _gapVar?: string;
    /** @internal **/
    _rowGapVar?: string;
    /** @internal **/
    _columnGapVar?: string;
  };

// @ts-ignore Type annotation needed for polymorphic props but incompatible with forwardRef return type
export const Stack: <C extends React.ElementType = DefaultElement>(
  props: StackProps<C>
) => React.ReactElement | null = React.forwardRef(function Stack<
  C extends React.ElementType = DefaultElement,
>(
  {
    className,
    columnGap,
    gap = 16,
    rowGap,
    style: styleProp,
    _columnGapVar,
    _gapVar,
    _rowGapVar,
    ...props
  }: StackProps<C>,
  ref: typeof props.ref
) {
  const style: React.CSSProperties = React.useMemo(
    () => ({
      ...assignInlineVars({
        ...(_gapVar
          ? {
              [stackConstruction.vars.gap]: _gapVar,
            }
          : gap
            ? {
                [stackConstruction.vars.gap]: themeVars.size.dimension[gap],
              }
            : {}),
        ...(_rowGapVar
          ? {
              [stackConstruction.vars.rowGap]: _rowGapVar,
            }
          : rowGap
            ? {
                [stackConstruction.vars.rowGap]:
                  themeVars.size.dimension[rowGap],
              }
            : {}),
        ...(_columnGapVar
          ? {
              [stackConstruction.vars.columnGap]: _columnGapVar,
            }
          : columnGap
            ? {
                [stackConstruction.vars.columnGap]:
                  themeVars.size.dimension[columnGap],
              }
            : {}),
      }),
      ...(styleProp as React.CSSProperties),
    }),
    [_columnGapVar, _gapVar, _rowGapVar, columnGap, gap, rowGap, styleProp]
  );
  return (
    <BaseStack
      {...(props as BaseStackProps<C>)}
      className={cx(
        stackOwnClasses.root({
          gap: !!gap,
          rowGap: !!rowGap,
          columnGap: !!columnGap,
        }),
        className
      )}
      style={style}
      ref={ref}
    />
  );
});
