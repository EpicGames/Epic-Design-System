"use client";

import { cx } from "classix";
import React from "react";
// eslint-disable-next-line @typescript-eslint/no-restricted-imports
import { assignInlineVars } from "@vanilla-extract/dynamic";
import type { Props } from "../internal/htmlProps";
import { Stack } from "../Stack";
import { type DimensionTokens, themeVars } from "../theme/themeVars.css";
import type { SkeletonVariant } from "./Skeleton.css";
import {
  skeletonClasses,
  skeletonHeightVar,
  skeletonWidthVar,
  textLineClass,
} from "./Skeleton.css";

export type SkeletonProps = Props<
  "div",
  {
    /**
     * The visual variant of the skeleton.
     * - `rectangle`: Default rectangular shape with rounded corners
     * - `circle`: Circular shape with 1:1 aspect ratio
     * - `square`: Square shape with 1:1 aspect ratio and rounded corners
     * - `text`: Multiple lines simulating text content
     * @default "rectangle"
     */
    variant?: SkeletonVariant;
    /**
     * Number of lines to display when variant is "text".
     * When 2 or more lines, the last line is 50% width for a natural appearance.
     * @default 3
     */
    lines?: number;
    /**
     * Size of the skeleton using dimension tokens.
     * For `circle` and `square` variants, this sets both width and height.
     * For `rectangle` variant, this sets the height.
     */
    size?: DimensionTokens;
    /**
     * Custom CSS value for the size. Use this when you need to set a size
     * that isn't a dimension token, such as a CSS variable or custom value.
     * When provided, this overrides the `size` prop.
     * @example
     * ```tsx
     * <Skeleton sizeVar="var(--custom-size)" />
     * <Skeleton sizeVar="200px" />
     * ```
     */
    sizeVar?: string;
  }
>;

/**
 * Skeleton is a placeholder component used to indicate loading content.
 * It displays a subtle background with a shimmer animation.
 */
export const Skeleton: React.FC<SkeletonProps> = React.forwardRef<
  HTMLDivElement,
  SkeletonProps
>(function Skeleton(
  {
    variant = "rectangle",
    lines = 3,
    size,
    className,
    style: styleProp,
    sizeVar = size !== undefined ? themeVars.size.dimension[size] : undefined,
    ...rootProps
  },
  ref
) {
  const style = React.useMemo((): React.CSSProperties | undefined => {
    if (sizeVar === undefined) return styleProp;

    return {
      ...assignInlineVars({
        [skeletonHeightVar]: sizeVar,
        [skeletonWidthVar]: sizeVar,
      }),
      ...styleProp,
    };
  }, [sizeVar, styleProp]);
  const isShort = (index: number) => {
    if (lines <= 1) return false;
    // 2+ lines: last line is short
    return index === lines - 1;
  };

  // Handle text variant separately
  if (variant === "text") {
    return (
      <Stack ref={ref} gap={8} className={className} {...rootProps}>
        {Array.from({ length: lines }, (_, index) => (
          <div
            key={index}
            className={textLineClass({
              isShort: isShort(index),
            })}
            style={style}
          />
        ))}
      </Stack>
    );
  }

  return (
    <div
      ref={ref}
      className={cx(skeletonClasses({ variant }), className)}
      style={style}
      {...rootProps}
    />
  );
});

export type { SkeletonVariant } from "./Skeleton.css";
